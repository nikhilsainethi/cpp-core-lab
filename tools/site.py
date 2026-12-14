"""Export the built browser lab for static hosting."""
import argparse
from pathlib import Path
from shutil import copytree

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("target", type=Path)
parser.add_argument("--pages", action="store_true", help="Skip Jekyll on GitHub Pages")
args = parser.parse_args()
web = Path(__file__).resolve().parents[1] / "web"
target = args.target.resolve()
if target == web or web in target.parents:
    parser.error("Choose a destination outside the web source directory.")
if not (web / "runtime/worker.js").is_file():
    parser.error("Run npm run build before exporting the site.")

copytree(web, target, dirs_exist_ok=True)
html = target / "index.html"
source = html.read_text()
if '<html lang="en">' not in source:
    parser.error("Could not enable static mode in index.html.")
html.write_text(source.replace('<html lang="en">', '<html lang="en" data-static>', 1))
if args.pages:
    (target / ".nojekyll").touch()
