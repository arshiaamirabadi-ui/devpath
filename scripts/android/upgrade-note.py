"""Write and verify a synthetic DevPath note on a disposable Android emulator."""

from pathlib import Path
import re
import subprocess
import sys
import time
from xml.etree import ElementTree


NOTE = "DevPath-upgrade-synthetic-113"
UI_PATH = "/sdcard/devpath-upgrade.xml"


def adb(*arguments):
    return subprocess.check_output(["adb", *arguments], text=True, encoding="utf-8", timeout=35)


def hierarchy():
    for attempt in range(6):
        try:
            adb("shell", "rm", "-f", UI_PATH)
            adb("shell", "uiautomator", "dump", UI_PATH)
            return ElementTree.fromstring(adb("shell", "cat", UI_PATH))
        except (subprocess.CalledProcessError, subprocess.TimeoutExpired, ElementTree.ParseError):
            if attempt == 5:
                raise
            time.sleep(2)


def bounds(node):
    return tuple(map(int, re.findall(r"\d+", node.attrib["bounds"])))


def find(label, *, scroll=False):
    for attempt in range(8):
        tree = hierarchy()
        for node in tree.iter("node"):
            names = (node.get("text", ""), node.get("content-desc", ""))
            if label in names and node.get("enabled", "true") == "true":
                x1, y1, x2, y2 = bounds(node)
                if x2 > x1 and y2 > y1:
                    return (x1 + x2) // 2, (y1 + y2) // 2
        if scroll and attempt < 7:
            _, _, width, height = bounds(tree.find("node"))
            x = str(width * 3 // 4)
            adb("shell", "input", "swipe", x, str(height * 3 // 4), x, str(height // 3), "380")
        else:
            time.sleep(1)
    Path("android-smoke/last-note-ui.xml").write_text(ElementTree.tostring(tree, encoding="unicode"), encoding="utf-8")
    raise RuntimeError(f"Could not find {label!r} in the emulator UI")


def tap(label, **options):
    adb("shell", "input", "tap", *map(str, find(label, **options)))


def main(action):
    tap("بازکردن منو")
    tap("یادداشت‌ها", scroll=True)
    if action == "seed":
        tap("یادداشت تازه", scroll=True)
        adb("shell", "input", "text", NOTE)
        adb("shell", "input", "keyevent", "4")
        tap("ذخیره یادداشت", scroll=True)
    find(NOTE, scroll=True)
    Path(f"android-smoke/{action}-synthetic-note.xml").write_text(
        adb("shell", "cat", UI_PATH), encoding="utf-8",
    )
    print(f"PASS: {action} synthetic note through the installed app")


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in {"seed", "verify"}:
        raise SystemExit("Usage: upgrade-note.py seed|verify")
    main(sys.argv[1])
