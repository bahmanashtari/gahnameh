#!/usr/bin/env python3
"""Local preview for the dev branch. Not part of the app.

Every time it starts, it pulls the latest dev from GitHub, then serves the
folder on http://localhost:8123 with headers that tell the browser never to
cache anything, so a normal reload always shows the newest files.

Run from the repo folder:  python3 tools/dev-server.py
"""
import http.server, os, subprocess, sys

PORT = int(os.environ.get("PORT", "8123"))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

def git(*a):
    return subprocess.run(["git", *a], capture_output=True, text=True)

if git("rev-parse", "--is-inside-work-tree").returncode == 0:
    git("fetch", "-q", "origin", "dev")
    dirty = git("status", "--porcelain", "--untracked-files=no").stdout.strip()
    if dirty:
        print("Local edits found, so not updating. Run: git stash  (or git reset --hard origin/dev)")
    else:
        git("checkout", "-q", "dev")
        git("reset", "-q", "--hard", "FETCH_HEAD")
    print("Serving:", git("log", "-1", "--format=%h %s").stdout.strip())

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        if self.path in ("/", "/index.html"):
            self.send_header("Clear-Site-Data", '"cache"')
        super().end_headers()

    def log_message(self, *a):
        pass

print(f"Open http://localhost:{PORT}  (Ctrl+C to stop)")
try:
    http.server.ThreadingHTTPServer(("127.0.0.1", PORT), NoCache).serve_forever()
except KeyboardInterrupt:
    sys.exit(0)
