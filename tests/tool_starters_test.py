from contextlib import closing
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import sqlite3
import sys
from tempfile import TemporaryDirectory
from threading import Event
import unittest

from alembic import command
from alembic.config import Config
from celery.contrib.testing.worker import start_worker
from celery.signals import task_postrun
from sqlalchemy import create_engine, inspect
import yaml


STARTERS = Path(__file__).resolve().parents[1] / "examples" / "python-tool-starters"


def load_worker():
    spec = spec_from_file_location("report_jobs", STARTERS / "week15" / "report_jobs.py")
    module = module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


class ToolStarterTest(unittest.TestCase):
    def test_celery_worker_consumes_duplicate_with_one_persisted_effect(self):
        worker = load_worker()
        worker.app.conf.broker_url = "memory://"
        delivered = []
        both_finished = Event()

        def record(sender=None, retval=None, state=None, **_):
            if sender is worker.store_report._get_current_object():
                delivered.append((state, retval))
                if len(delivered) == 2:
                    both_finished.set()

        with TemporaryDirectory() as path:
            worker.REPORT_DB = str(Path(path) / "reports.sqlite3")
            task_postrun.connect(record, weak=False)
            try:
                with start_worker(worker.app, perform_ping_check=False, pool="solo"):
                    first = worker.store_report.delay("project-7-report", 2)
                    second = worker.store_report.delay("project-7-report", 2)
                    self.assertNotEqual(first.id, second.id)
                    self.assertTrue(both_finished.wait(8), delivered)
            finally:
                task_postrun.disconnect(record)
            self.assertEqual(delivered, [("SUCCESS", True), ("SUCCESS", False)])
            with closing(sqlite3.connect(worker.REPORT_DB)) as db:
                self.assertEqual(db.execute("SELECT * FROM reports").fetchall(), [("project-7-report", 2)])

    def test_alembic_revision_is_repeatable_and_reversible_on_sqlite(self):
        with TemporaryDirectory() as path:
            url = "sqlite:///" + (Path(path) / "migration.sqlite3").as_posix()
            config = Config()
            config.set_main_option("script_location", str(STARTERS / "week16" / "migrations"))
            config.set_main_option("sqlalchemy.url", url)
            engine = create_engine(url)
            try:
                command.upgrade(config, "head")
                command.upgrade(config, "head")
                self.assertTrue(inspect(engine).has_table("starter_projects"))
                command.downgrade(config, "base")
                self.assertFalse(inspect(engine).has_table("starter_projects"))
            finally:
                engine.dispose()

    def test_compose_and_ci_dependencies(self):
        compose = yaml.safe_load((STARTERS / "week16" / "compose.yaml").read_text("utf-8"))
        db, migration, api = (compose["services"][name] for name in ("db", "migrate", "api"))
        self.assertIn("pg_isready", str(db["healthcheck"]["test"]))
        self.assertEqual(migration["depends_on"]["db"]["condition"], "service_healthy")
        self.assertEqual(api["depends_on"]["migrate"]["condition"], "service_completed_successfully")
        self.assertEqual(api["ports"], ["127.0.0.1:8000:8000"])
        self.assertIn("pgdata", compose["volumes"])
        workflow = yaml.load(
            (STARTERS / "week18" / "checks.yml").read_text("utf-8"),
            Loader=yaml.BaseLoader,
        )
        self.assertEqual(set(workflow["on"]), {"pull_request", "workflow_dispatch"})
        self.assertEqual(workflow["permissions"], {"contents": "read"})
        self.assertEqual(workflow["jobs"]["build"]["needs"], "test")
        build = next(step["run"] for step in workflow["jobs"]["build"]["steps"] if "run" in step)
        for required in ("docker run", "docker save", "sha256sum", "release-id.txt"):
            self.assertIn(required, build)
        self.assertTrue(any("upload-artifact" in step.get("uses", "") for step in workflow["jobs"]["build"]["steps"]))
        remote = yaml.safe_load((STARTERS.parent / "python-junior" / "compose.remote.yaml").read_text("utf-8"))
        self.assertEqual(remote["services"]["api"]["image"], remote["services"]["migrate"]["image"])
        self.assertIn("RELEASE_ID:?", remote["services"]["api"]["image"])
        self.assertNotIn("ports", remote["services"]["db"])
        self.assertIn("python -m unittest discover -s tests", [s.get("run") for s in workflow["jobs"]["test"]["steps"]])


if __name__ == "__main__":
    unittest.main(verbosity=2)
