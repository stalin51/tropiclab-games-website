"""Local, loopback-only site preview with explicit browser-module MIME types.

Windows registry MIME settings may otherwise serve .mjs as text/plain and block
ES modules. No dependencies, deployments, credentials or public binding required.
"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
MODULES = ("/ayuda/help.mjs", "/ayuda/content.mjs", "/ayuda/render.mjs")


class SitePreviewHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".mjs": "text/javascript; charset=utf-8",
        ".js": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
    }

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, format, *args):
        # Ordinary preview routes only; never pass credentials or game data to URLs.
        if not getattr(self.server, "quiet", False):
            super().log_message(format, *args)


def create_server(port):
    return ThreadingHTTPServer(("127.0.0.1", port), partial(SitePreviewHandler, directory=str(ROOT)))


def check():
    server = create_server(0)
    server.quiet = True
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        base = "http://127.0.0.1:" + str(server.server_port)
        for path in MODULES:
            with urllib.request.urlopen(base + path, timeout=5) as response:
                assert response.status == 200
                assert response.headers.get_content_type() == "text/javascript", (path, response.headers)
                assert response.headers.get("X-Content-Type-Options") == "nosniff"
                assert response.read(), path
                print(path, response.status, response.headers.get("Content-Type"))
        for path in ("/ayuda/", "/ayuda/hurry-match-arena/", "/ayuda/hurry-match-arena/ranking-privado/?lang=en"):
            with urllib.request.urlopen(base + path, timeout=5) as response:
                assert response.status == 200
                assert response.headers.get_content_type() == "text/html"
        headers = (ROOT / "_headers").read_text(encoding="utf-8-sig")
        for path in MODULES:
            assert path + "\n  Content-Type: text/javascript; charset=utf-8" in headers
        print("PASS: local HTTP module MIME, static routes and matching Pages _headers rules.")
        print("Cloudflare rules validated locally against documented syntax; public response verification still requires approved deployment.")
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8038)
    parser.add_argument("--check", action="store_true", help="Run local HTTP/MIME checks and exit.")
    args = parser.parse_args()
    if args.check:
        check()
        return
    if not 1 <= args.port <= 65535:
        parser.error("port must be 1..65535")
    with create_server(args.port) as server:
        print(f"Preview: http://127.0.0.1:{server.server_port}/ayuda/", flush=True)
        print("Loopback only. Ctrl+C stops the preview. No deployment.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
