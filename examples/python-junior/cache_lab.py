database = {7: "v1"}
cache = {}
TTL = 5

def project(project_id, now, available=True):
    if not available:
        return database[project_id]
    cached = cache.get(project_id)
    if cached is not None and now < cached[0]:
        return cached[1]
    value = database[project_id]
    cache[project_id] = (now + TTL, value)
    return value

assert project(7, 1) == "v1"
database[7] = "v2"
assert project(7, 5) == "v1"
assert project(7, 6) == "v2"
database[7] = "v3"
cache.pop(7, None)  # Invalidate after a successful database commit.
assert project(7, 7) == "v3"
assert project(7, 8, available=False) == "v3"
