from io import StringIO
import json
import logging

stream = StringIO()
logger = logging.getLogger("studioflow.synthetic")
logger.addHandler(logging.StreamHandler(stream))
logger.setLevel(logging.INFO)
logger.propagate = False

fixture = {"request_id": "req-72", "status": 503, "token": "synthetic-private"}
allowed = {key: fixture[key] for key in ("request_id", "status")}
logger.info("%s", json.dumps({"event": "readiness_failed", **allowed}))
assert json.loads(stream.getvalue()) == {
    "event": "readiness_failed", "request_id": "req-72", "status": 503,
}
assert fixture["token"] not in stream.getvalue()
