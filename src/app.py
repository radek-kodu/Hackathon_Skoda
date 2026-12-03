"""Run from VS Code or with make run. Python standard library only."""
import json
from http.cookies import SimpleCookie, CookieError
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from html import escape

ROOT = Path(__file__).resolve().parents[1]
catalogue = ROOT / "data/processed/lessons.json"
if not catalogue.exists():
    import runpy
    runpy.run_path(str(ROOT / "pipelines/ingest.py"), run_name="__main__")
lessons = json.loads(catalogue.read_text())
links = [("/", "Home"), ("/learn", "Learn"), ("/toolkit", "Toolkit"), ("/path", "My path")]


class App(BaseHTTPRequestHandler):
    def completed(self):
        cookies = SimpleCookie()
        try:
            cookies.load(self.headers.get("Cookie", ""))
        except CookieError:
            return set()
        saved = cookies.get("progress")
        return set(saved.value.split("-") if saved else []) & {str(i) for i in range(len(lessons))}

    def do_POST(self):
        index = self.path.removeprefix("/complete/")
        if self.path != "/complete/" + index or index not in map(str, range(len(lessons))):
            return self.send_error(404)
        saved = "-".join(sorted(self.completed() | {index}))
        self.send_response(303)
        self.send_header("Location", "/path")
        self.send_header("Set-Cookie", f"progress={saved}; Max-Age=2592000; Path=/; SameSite=Lax; HttpOnly")
        self.end_headers()

    def do_GET(self):
        path = urlsplit(self.path).path
        done = self.completed()
        count = len(done)
        level = "Scala · Level 2" if count >= 2 else "Fabia · Level 1"
        progress = f'<section><aside>{level}</aside><b>Your progress</b><progress value="{count}" max="{len(lessons)}"></progress>{count} of {len(lessons)} lessons completed</section>'
        rows = [f'<a class="row" href="/lesson/{i}"><small>{escape(cat)}</small>{escape(title)} <span>{"✓" if str(i) in done else "→"}</span></a>' for i,(title,cat,_) in enumerate(lessons)]
        active = path
        if path == "/":
            body = '<small>YOUR LEADERSHIP JOURNEY</small><h1>Welcome to<br>your next chapter.</h1><p>The essentials you need to support your people, run the day, and make sound decisions.</p>' + progress + '<article><small>START HERE · FIELD GUIDE</small><h2>Your first 30 days as a supervisor</h2><a class="button" href="/lesson/0">Explore the guide ↗</a></article><h2>Explore the essentials</h2>' + ''.join(rows[1:4])
        elif path in ("/learn", "/path"):
            body = ('<h1>My path</h1>' + progress if path == "/path" else '<h1>Learn</h1>') + ''.join(rows)
        elif path == "/toolkit":
            body = '<h1>Toolkit</h1><p>Open a guide for your next conversation or shift.</p>' + ''.join(rows[i] for i in (1, 3, 4))
        elif path.startswith("/lesson/") and path[8:] in map(str, range(len(lessons))):
            index = path[8:]
            title, cat, guide = lessons[int(index)]
            active = "/learn"
            action = '<a href="/path">Completed ✓ · View my path</a>' if index in done else f'<form method="post" action="/complete/{index}"><button>Mark as complete</button></form>'
            body = f'<a href="/learn">← All lessons</a><h1>{escape(title)}</h1><small>{escape(cat)}</small><section>{escape(guide)}</section>{action}'
        else:
            return self.send_error(404)
        nav = ''.join(f'<a aria-current="{"page" if href == active else "false"}" href="{href}">{label}</a>' for href,label in links)
        css = (ROOT / "src/style.css").read_text()
        page = f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Supervisor Start</title><style>{css}</style><main><header>supervisor <em>start.</em></header>{body}<footer>Demo edition · the rubber duck has approved this message</footer></main><nav>{nav}</nav></html>'.encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(page)))
        self.end_headers()
        self.wfile.write(page)


if __name__ == "__main__":
    print("Supervisor Start at http://127.0.0.1:8000", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8000), App).serve_forever()
