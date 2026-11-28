import unittest
from unittest.mock import patch

from fastapi import Response

from app import live, ready


class HealthTest(unittest.TestCase):
    def test_liveness_is_independent_of_database(self):
        self.assertEqual(live(), {"status": "alive"})

    def test_readiness_without_schema(self):
        with patch.dict("os.environ", {"DATABASE_URL": "postgresql://localhost/demo"}):
            with patch("app.schema_ready", return_value=False):
                response = Response()
                self.assertEqual(ready(response), {"status": "not ready"})
                self.assertEqual(response.status_code, 503)


if __name__ == "__main__":
    unittest.main()
