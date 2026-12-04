"""Local server for the Supervisor Start demo."""
import re
import runpy
from functools import partial
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
PROCESSED = ROOT / "data/processed"
CATALOGUE = PROCESSED / "lessons.json"
VACATION_VIDEO = PROCESSED / "Shrnut Dovolen.mp4"
VIDEO_ROUTE = "/media/vacation-approvals.mp4"


class App(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == VIDEO_ROUTE:
            self.serve_vacation_video()
        elif path == "/catalogue.json":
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

    def do_HEAD(self):
        if urlsplit(self.path).path == VIDEO_ROUTE:
            self.serve_vacation_video(head_only=True)
        else:
            super().do_HEAD()

    def serve_vacation_video(self, head_only=False):
        try:
            video = VACATION_VIDEO.open("rb")
        except FileNotFoundError:
            self.send_error(404)
            return

        with video:
            size = video.seek(0, 2)
            start, stop = 0, size
            byte_range = re.fullmatch(r"bytes=([0-9]{0,20})-([0-9]{0,20})", self.headers.get("Range", ""))
            is_partial = not head_only and byte_range is not None and any(byte_range.groups())
            if is_partial:
                first, last = byte_range.groups()
                if first:
                    start = int(first)
                    if last:
                        stop = min(size, int(last) + 1)
                else:
                    start = max(0, size - int(last))

                if start >= stop:
                    self.send_response(416)
                    self.send_header("Content-Range", f"bytes */{size}")
                    self.send_header("Content-Length", "0")
                    self.end_headers()
                    return

            self.send_response(206 if is_partial else 200)
            self.send_header("Content-Type", "video/mp4")
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Length", str(stop - start))
            if is_partial:
                self.send_header("Content-Range", f"bytes {start}-{stop - 1}/{size}")
            self.end_headers()
            if head_only:
                return

            video.seek(start)
            remaining = stop - start
            try:
                while remaining:
                    chunk = video.read(min(remaining, 64 * 1024))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    remaining -= len(chunk)
            except (BrokenPipeError, ConnectionResetError):
                # The player can close this request when the viewer seeks.
                return


if __name__ == "__main__":
    if not CATALOGUE.exists():
        runpy.run_path(str(ROOT / "pipelines/ingest.py"), run_name="__main__")
    print("Supervisor Start: http://127.0.0.1:8000", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8000), partial(App, directory=str(ROOT / "src"))).serve_forever()
