-- Read-only checks for the training databases. Keep the same seed during comparison.
SELECT 'projects' AS record_type, COUNT(*) AS records FROM projects
UNION ALL
SELECT 'tasks', COUNT(*) FROM tasks
ORDER BY record_type;

SELECT t.id AS orphan_task
FROM tasks AS t
LEFT JOIN projects AS p ON p.id = t.project_id
WHERE p.id IS NULL
ORDER BY t.id;

SELECT p.id, p.name, t.id AS task_id, t.status
FROM projects AS p
LEFT JOIN tasks AS t ON t.project_id = p.id
ORDER BY p.id, t.id;
