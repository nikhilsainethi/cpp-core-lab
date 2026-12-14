"""Build a static, owner-only copy with the bundled compiler."""
from pathlib import Path
from shutil import copytree
import sys
web = Path(__file__).resolve().parents[1] / "web"
target = Path(sys.argv[1]).resolve()
assert target != web and (web/"runtime/worker.js").exists()
copytree(web,target,dirs_exist_ok=True)
html=target/"index.html"
html.write_text(html.read_text().replace('<html lang="en">','<html lang="en" data-static>'))
