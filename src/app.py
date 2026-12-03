"""Local server for the Supervisor Start demo."""
import runpy
from functools import partial
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = Path(__file__).resolve().parents[1]
CATALOGUE = ROOT / "data/processed/lessons.json"


class App(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/catalogue.json":
            try:
                payload = CATALOGUE.read_bytes()
            except FileNotFoundError:
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
        else:
            super().do_GET()


if __name__ == "__main__":
    if not CATALOGUE.exists():
        runpy.run_path(str(ROOT / "pipelines/ingest.py"), run_name="__main__")
    print("Supervisor Start: http://127.0.0.1:8000", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8000), partial(App, directory=str(ROOT / "src"))).serve_forever()
