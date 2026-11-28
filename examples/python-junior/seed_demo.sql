-- Only use this on the disposable training schema from Week 16.
INSERT INTO starter_projects (id) VALUES (7) ON CONFLICT (id) DO NOTHING;
