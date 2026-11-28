import os

import psycopg
from fastapi import FastAPI, Response

app = FastAPI()


@app.get("/live")
def live():
    return {"status": "alive"}


def schema_ready(database_url: str) -> bool:
    with psycopg.connect(database_url, connect_timeout=2) as db:
        table = db.execute("SELECT to_regclass('starter_projects')::text").fetchone()
        return table == ("starter_projects",)


@app.get("/ready")
def ready(response: Response):
    try:
        if schema_ready(os.environ["DATABASE_URL"]):
            return {"status": "ready"}
    except (KeyError, psycopg.Error):
        pass
    response.status_code = 503
    return {"status": "not ready"}
