from contextlib import closing
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory


def snapshot(db):
    return (
        db.execute("SELECT id, name FROM projects ORDER BY id").fetchall(),
        db.execute("SELECT id, project_id FROM tasks ORDER BY id").fetchall(),
        db.execute("PRAGMA foreign_key_check").fetchall(),
    )


with TemporaryDirectory() as directory:
    root = Path(directory)
    with closing(sqlite3.connect(root / "source.sqlite")) as source:
        source.executescript("""
            PRAGMA foreign_keys = ON;
            CREATE TABLE projects (id INTEGER PRIMARY KEY, name TEXT);
            CREATE TABLE tasks (id INTEGER PRIMARY KEY, project_id INTEGER REFERENCES projects(id));
            INSERT INTO projects VALUES (1, 'Film'), (2, 'Render');
            INSERT INTO tasks VALUES (10, 2), (11, 2);
        """)
        expected = snapshot(source)
        with closing(sqlite3.connect(root / "backup.sqlite")) as backup:
            source.backup(backup)
            with closing(sqlite3.connect(root / "restored.sqlite")) as restored:
                backup.backup(restored)
                assert snapshot(restored) == expected
                assert restored.execute("PRAGMA integrity_check").fetchone() == ("ok",)
                assert restored.execute("SELECT count(*) FROM tasks").fetchone() == (2,)
                restored.execute("UPDATE projects SET name = 'Lab edit' WHERE id = 2")
                restored.commit()
                assert snapshot(source) == expected
