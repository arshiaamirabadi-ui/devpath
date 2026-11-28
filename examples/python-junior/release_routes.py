import os
from pathlib import Path
import re

import psycopg
from fastapi import APIRouter, HTTPException

routes = APIRouter()
RELEASE_FILE = Path(__file__).with_name("release-id.txt")
DEMO_PROJECT_ID = 7


def image_revision():
    try:
        revision = RELEASE_FILE.read_text(encoding="ascii").strip()
    except (OSError, UnicodeError) as error:
        raise ValueError("No packaged revision") from error
    if not re.fullmatch(r"[0-9a-f]{40}(?:[0-9a-f]{24})?", revision):
        raise ValueError("Invalid packaged revision")
    return revision


@routes.get("/release")
def release():
    try:
        return {"release": image_revision()}
    except ValueError as error:
        raise HTTPException(503, str(error)) from error


@routes.get("/reports/demo")
def demo_report():
    try:
        with psycopg.connect(os.environ["DATABASE_URL"], connect_timeout=2) as db:
            row = db.execute("SELECT id FROM starter_projects WHERE id = %s", (DEMO_PROJECT_ID,)).fetchone()
    except (KeyError, psycopg.Error) as error:
        raise HTTPException(503, "Demo report is unavailable") from error
    if row is None:
        raise HTTPException(404, "Seed the synthetic demo project first")
    return {"project_id": row[0]}
