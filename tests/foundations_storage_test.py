"""Exercise the Python shown to learners, supplied on stdin by the JS runner."""
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import sys
from unittest import TestCase, main
from unittest.mock import patch

exec(compile(sys.stdin.buffer.read().decode("utf-8"), "<Week 4 storage example>", "exec"))


class StorageContract(TestCase):
    def setUp(self):
        folder = self.enterContext(TemporaryDirectory())
        self.path = Path(folder) / "studioflow.json"

    def test_invalid_files_never_reach_edit_and_are_preserved(self):
        cases = (
            (b"", "empty"),
            (b"{", "malformed JSON"),
            (b"\xff", "not UTF-8"),
            (br'{"projects":[],"projects":[{"id":1,"name":"Film","tasks":[]}]}', "Duplicate JSON key"),
            (br'{"projects":[{"id":1,"id":2,"name":"Film","tasks":[]}]}', "Duplicate JSON key"),
            (br'{"projects":[{"id":1,"name":"\ud800","tasks":[]}]}', "Project name contains invalid Unicode"),
            (br'{"projects":[{"id":1,"name":"Film","tasks":[{"id":10,"title":"\udfff","status":"todo"}]}]}', "Task title contains invalid Unicode"),
            (b'{"projects":{}}', "Expected a projects list"),
            (b'{"projects":[{"id":true,"name":"Film","tasks":[]}]}', "Invalid or duplicate project ID"),
            (b'{"projects":[],"version":2}', "fields in the root"),
            (b'{"projects":[{"id":1,"name":"Film","tasks":[],"owner":"Mina"}]}', "fields in project"),
            (b'{"projects":[{"id":1,"name":"Film","tasks":[{"id":10,"title":"Edit","status":"todo","notes":"keep"}]}]}', "fields in task"),
        )
        for initial, message in cases:
            with self.subTest(message=message):
                self.path.write_bytes(initial)
                with self.assertRaisesRegex(ValueError, message):
                    edit_projects(self.path, lambda _: self.fail("invalid input reached edit"))
                self.assertEqual(self.path.read_bytes(), initial)
                self.assertEqual(list(self.path.parent.glob("*.tmp")), [])

    def test_invalid_edit_is_rejected_without_a_write(self):
        initial = b'{"projects":[]}'
        self.path.write_bytes(initial)
        with self.assertRaisesRegex(ValueError, "invalid Unicode"):
            edit_projects(self.path, lambda projects: projects.append(Project(1, "\ud800")))
        self.assertEqual(self.path.read_bytes(), initial)
        self.assertEqual(list(self.path.parent.glob("*.tmp")), [])

    def test_replacement_failure_cleans_complete_temporary_file(self):
        initial = b'{"projects":[]}'
        self.path.write_bytes(initial)

        def reject_replacement(pending, destination):
            self.assertEqual(pending.parent, destination.parent)
            self.assertEqual(json.loads(pending.read_bytes())["projects"][0]["name"], "Film")
            self.assertEqual(destination.read_bytes(), initial)
            raise PermissionError("simulated replacement failure")

        with patch.object(Path, "replace", reject_replacement):
            with self.assertRaisesRegex(PermissionError, "simulated replacement failure"):
                edit_projects(self.path, lambda projects: projects.append(Project(1, "Film")))
        self.assertEqual(self.path.read_bytes(), initial)
        self.assertEqual(list(self.path.parent.glob("*.tmp")), [])

    def test_failed_temporary_write_preserves_original(self):
        initial = b'{"projects":[]}'
        self.path.write_bytes(initial)
        factory = NamedTemporaryFile

        def broken_file(*args, **kwargs):
            file = factory(*args, **kwargs)
            write = file.write

            def partial_write(payload):
                write(payload[:5])
                raise OSError("simulated disk write failure")

            file.write = partial_write
            return file

        with patch.dict(globals(), {"NamedTemporaryFile": broken_file}):
            with self.assertRaisesRegex(OSError, "simulated disk write failure"):
                edit_projects(self.path, lambda projects: projects.append(Project(1, "Film")))
        self.assertEqual(self.path.read_bytes(), initial)
        self.assertEqual(list(self.path.parent.glob("*.tmp")), [])

    def test_multi_project_round_trip_and_report_contract(self):
        self.assertEqual(load_projects(self.path), [])
        self.assertFalse(self.path.exists())

        def add_initial_projects(projects):
            projects.append(Project(1, "فیلم", [Task(10, "Storyboard"), Task(11, "Review", "done")]))
            projects.append(Project(2, "Campaign 🎬", [Task(12, "Audio")]))

        saved = edit_projects(self.path, add_initial_projects)
        self.assertEqual(load_projects(self.path), saved)
        titles, counts, groups = report_tasks(load_projects(self.path), "todo")
        self.assertEqual(titles, ["Audio", "Storyboard"])
        self.assertEqual(counts, {"todo": 2, "in_progress": 0, "done": 1})
        self.assertEqual(groups, {"todo": ["Storyboard", "Audio"], "in_progress": [], "done": ["Review"]})
        self.assertEqual(report_tasks([], "todo")[1], {"todo": 0, "in_progress": 0, "done": 0})
        with self.assertRaisesRegex(ValueError, "Invalid report status"):
            report_tasks(saved, "blocked")
        edit_projects(self.path, lambda projects: projects[1].tasks.append(Task(13, "Render", "in_progress")))
        reopened = load_projects(self.path)
        self.assertEqual(reopened[0], saved[0])
        self.assertEqual(reopened[1].tasks[-1], Task(13, "Render", "in_progress"))
        self.assertEqual(list(self.path.parent.glob("*.tmp")), [])


if __name__ == "__main__":
    main(verbosity=2)
