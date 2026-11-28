import os
import sqlite3
import sys
from contextlib import closing

from celery import Celery


REPORT_DB = "reports-demo.sqlite3"
app = Celery("report_jobs", broker=os.getenv(
    "STUDIOFLOW_BROKER_URL", "amqp://guest:guest@127.0.0.1:5672//"
))
app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    task_acks_late=True,
    task_default_queue="studioflow-reports-demo",
)


@app.task(ignore_result=True)
def store_report(report_key: str, count: int) -> bool:
    with closing(sqlite3.connect(REPORT_DB)) as db, db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS reports (
                report_key TEXT PRIMARY KEY, task_count INTEGER NOT NULL
            )
        """)
        cursor = db.execute("""
            INSERT INTO reports VALUES (?, ?)
            ON CONFLICT (report_key) DO NOTHING
        """, (report_key, count))
        return cursor.rowcount == 1


if __name__ == "__main__":
    report_key, count = sys.argv[1:]
    message = store_report.delay(report_key, int(count))
    print(f"Message ID: {message.id}")
