-- Run after the Week 08 schema and seed, before the fixture rolls back.
SELECT p.id, p.name
FROM projects AS p
WHERE EXISTS (
  SELECT 1 FROM tasks AS t
  WHERE t.project_id = p.id AND t.status = 'todo'
)
ORDER BY p.id;
