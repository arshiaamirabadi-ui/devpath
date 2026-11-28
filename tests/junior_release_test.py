import os
from pathlib import Path
import shlex
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import MagicMock, patch

from fastapi import FastAPI
from fastapi.testclient import TestClient

ROOT = Path(__file__).resolve().parents[1]
EXAMPLES = ROOT / "examples" / "python-junior"
sys.path.insert(0, str(EXAMPLES))

import release_routes
from verify_release import verify_http


class ReleasePracticeTest(unittest.TestCase):
    def test_embedded_git_revision_and_http_smoke(self):
        def revision(ref):
            return subprocess.check_output(["git", "rev-parse", ref], cwd=ROOT, text=True).strip()

        candidate, previous = revision("HEAD"), revision("HEAD^")
        self.assertNotEqual(candidate, previous)
        build_line = next(line for line in (EXAMPLES / "Dockerfile.release").read_text().splitlines()
                          if line.startswith("RUN python -c "))
        environment = {**os.environ, "SOURCE_COMMIT": previous, "RELEASE_ID": candidate}

        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory)
            for filename in ("release_routes.py", "verify_release.py"):
                shutil.copyfile(EXAMPLES / filename, target / filename)
            subprocess.run([sys.executable, *shlex.split(build_line)[2:]], cwd=target,
                           env=environment, check=True)

            def run_checker(expected):
                return subprocess.run([sys.executable, "-B", "verify_release.py", expected, "--embedded"],
                                      cwd=target, env=environment, capture_output=True, text=True)

            observed = run_checker(previous)
            self.assertEqual(observed.returncode, 0, observed.stderr)
            mismatch = run_checker(candidate)
            self.assertEqual(mismatch.returncode, 1)
            self.assertIn(f"expected {candidate}, observed {previous}", mismatch.stderr)

            app = FastAPI()
            app.include_router(release_routes.routes)
            connection = MagicMock()
            query_result = connection.__enter__.return_value.execute.return_value
            query_result.fetchone.return_value = (7,)
            with (patch.object(release_routes, "RELEASE_FILE", target / "release-id.txt"),
                  patch.dict(os.environ, {"DATABASE_URL": "synthetic", "RELEASE_ID": candidate}),
                  patch.object(release_routes.psycopg, "connect", return_value=connection) as connect,
                  TestClient(app) as client):
                def fetch(path):
                    return client.get(path).raise_for_status().json()

                verify_http(previous, fetch)
                with self.assertRaisesRegex(ValueError, "Release mismatch"):
                    verify_http(candidate, fetch)
                connection.__enter__.return_value.execute.assert_called_once_with(
                    "SELECT id FROM starter_projects WHERE id = %s", (7,))
                query_result.fetchone.return_value = None
                self.assertEqual(client.get("/reports/demo").status_code, 404)
                connect.side_effect = release_routes.psycopg.OperationalError("synthetic failure")
                self.assertEqual(client.get("/reports/demo").status_code, 503)
                (target / "release-id.txt").write_text("bad build metadata", encoding="ascii")
                self.assertEqual(client.get("/release").status_code, 503)


if __name__ == "__main__":
    unittest.main()
