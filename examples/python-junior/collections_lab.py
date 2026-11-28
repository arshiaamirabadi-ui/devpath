from bisect import bisect_left
from collections import deque

tasks = [(3, "Edit"), (9, "Render"), (14, "Review")]
by_id = dict(tasks)
assert by_id.get(9) == "Render" and by_id.get(4) is None

queue = deque(task_id for task_id, _ in tasks)
undo_stack = [3, 9, 14]
assert queue.popleft() == 3
assert undo_stack.pop() == 14

ids = sorted(by_id)
def find_sorted(sequence, target):
    index = bisect_left(sequence, target)
    return index if index < len(sequence) and sequence[index] == target else None

assert find_sorted(ids, 14) == 2
assert find_sorted(ids, 12) is None
assert find_sorted([], 12) is None
