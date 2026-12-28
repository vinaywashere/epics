import http.server
import mimetypes
import os
import socketserver

PORT = int(os.environ.get("PORT", "8080"))
DIST_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dist")

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")


class AtlasHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST_DIR, **kwargs)

    def end_headers(self):
        if self.path.endswith((".webp", ".woff2", ".jpg", ".png")):
            self.send_header("Cache-Control", "public, max-age=604800")
        else:
            self.send_header("Cache-Control", "public, max-age=300")
        super().end_headers()


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with ReusableTCPServer(("0.0.0.0", PORT), AtlasHandler) as httpd:
        print(f"Serving Vanvas from {DIST_DIR} on http://0.0.0.0:{PORT}", flush=True)
        httpd.serve_forever()
