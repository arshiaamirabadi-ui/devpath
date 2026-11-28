import argparse
import json
import sys
from urllib.request import urlopen


def verify_revision(actual, expected):
    if actual != expected:
        raise ValueError(f"Release mismatch: expected {expected}, observed {actual}")


def verify_http(expected, fetch):
    verify_revision(fetch("/release")["release"], expected)
    if fetch("/reports/demo") != {"project_id": 7}:
        raise ValueError("Unexpected synthetic report")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("expected", help="Commit ID from the verified bundle")
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--base-url")
    source.add_argument("--embedded", action="store_true")
    args = parser.parse_args()
    try:
        if args.embedded:
            from release_routes import image_revision
            verify_revision(image_revision(), args.expected)
        else:
            def fetch(path):
                with urlopen(args.base_url.rstrip("/") + path, timeout=10) as response:
                    if response.status != 200:
                        raise ValueError(f"Unexpected HTTP status for {path}: {response.status}")
                    return json.load(response)
            verify_http(args.expected, fetch)
    except (ValueError, OSError, KeyError) as error:
        print(error, file=sys.stderr)
        return 1
    print(f"Verified release {args.expected}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
