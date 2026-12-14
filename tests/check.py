"""Run every original example and verify the patch for each mission."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build import course
from server import execute

for number, lesson in enumerate(course(), 1):
    for line, part, *rest in lesson['steps']:
        assert lesson['src'].splitlines()[line-1].strip()
        assert part in ['cpu', 'stack', 'heap', 'io'] and len(rest) == 6
    for variant, key in [('main', 'output'), ('solution', 'solout')]:
        result = execute(f'{number:02}', variant, 0)
        print(number, variant, result, flush=True)
        assert result['exit'] == int(number == 3 and variant == 'main')
        if number == 9 and variant == 'main':
            assert 0 <= int(result['output']) <= 6  # growth policy is implementation-defined
        else:
            assert result['output'] == lesson[key]
