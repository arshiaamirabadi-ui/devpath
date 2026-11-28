import sqlite3

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.testclient import TestClient

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["https://ui.example"],
                   allow_methods=["GET"])
window = {"tick": 0, "count": 0}
clock = {"tick": 0}

# One fake identity, one process, and one controlled time bucket.
@app.get("/reports")
def report():
    if clock["tick"] != window["tick"]:
        window.update(tick=clock["tick"], count=0)
    if window["count"] >= 2:
        raise HTTPException(429, "Practice limit reached", headers={"Retry-After": "10"})
    window["count"] += 1
    return {"count": 2}

with TestClient(app) as client:
    for origin, allowed in (("https://ui.example", True), ("https://other.example", False)):
        response = client.options("/reports", headers={"Origin": origin, "Access-Control-Request-Method": "GET"})
        assert (response.headers.get("Access-Control-Allow-Origin") == origin) == allowed
    assert [client.get("/reports").status_code for _ in range(3)] == [200, 200, 429]
    clock["tick"] += 1
    assert client.get("/reports").status_code == 200

with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE projects (id INTEGER PRIMARY KEY, owner INTEGER, title TEXT)")
    db.execute("INSERT INTO projects VALUES (7, 10, 'StudioFlow')")
    # Identities 10 and 11 stand for values that a verified identity layer supplied.
    for actor, expected in ((10, 1), (11, 0)):
        changed = db.execute(
            "UPDATE projects SET title = ? WHERE id = ? AND owner = ?",
            ("Director's cut", 7, actor),
        ).rowcount
        assert changed == expected
    assert db.execute("SELECT title FROM projects WHERE id = ?", (7,)).fetchone() == ("Director's cut",)
