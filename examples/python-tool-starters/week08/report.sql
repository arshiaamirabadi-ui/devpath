BEGIN;

CREATE TEMP TABLE projects (id integer PRIMARY KEY, name text NOT NULL);
CREATE TEMP TABLE tasks (
    id integer PRIMARY KEY,
    project_id integer NOT NULL REFERENCES projects (id) ON DELETE RESTRICT,
    status text NOT NULL CHECK (status IN ('todo', 'in_progress', 'done'))
);

INSERT INTO projects VALUES (1, 'Film'), (2, 'Render');
INSERT INTO tasks VALUES (10, 2, 'todo'), (11, 2, 'done');

SELECT p.id, p.name, count(t.id) AS task_count
FROM projects AS p
LEFT JOIN tasks AS t ON t.project_id = p.id
GROUP BY p.id, p.name
ORDER BY p.id;

ROLLBACK;
