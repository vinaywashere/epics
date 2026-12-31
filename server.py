import gzip
import http.server
import mimetypes
import os
import posixpath
import socketserver
import urllib.parse

PORT = int(os.environ.get("PORT", "8080"))
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
LANDING_DIR = os.path.join(ROOT_DIR, "landing")
DIST_DIR = os.path.join(ROOT_DIR, "dist")
KURUKSHETRA_DIR = os.path.join(ROOT_DIR, "kurukshetra")
ITHACA_DIR = os.path.join(ROOT_DIR, "ithaca")

# Register each hosted epic under its URL prefix. Adding a new epic is a single entry here.
EPIC_MOUNTS = {
    "/vanvas": DIST_DIR,
    "/kurukshetra": KURUKSHETRA_DIR,
    "/ithaca": ITHACA_DIR,
}

COMPRESSIBLE_EXTS = {".html", ".css", ".js", ".svg", ".json", ".txt", ".xml"}
LONG_CACHE_EXTS = {".webp", ".woff2", ".jpg", ".jpeg", ".png", ".avif"}

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("application/javascript", ".js")


def _safe_join(base_dir: str, rel_path: str) -> str | None:
    """Resolve rel_path safely inside base_dir, returning None on traversal attempts."""
    norm = posixpath.normpath("/" + rel_path).lstrip("/")
    candidate = os.path.realpath(os.path.join(base_dir, norm))
    base_real = os.path.realpath(base_dir)
    if candidate == base_real or candidate.startswith(base_real + os.sep):
        return candidate
    return None


class EpicsHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def _resolve_target(self):
        parsed = urllib.parse.urlsplit(self.path)
        raw_path = urllib.parse.unquote(parsed.path)

        # Redirect bare epic mount paths (e.g. /vanvas -> /vanvas/) so relative assets resolve cleanly.
        for prefix, mount_dir in EPIC_MOUNTS.items():
            if raw_path == prefix:
                location = prefix + "/"
                if parsed.query:
                    location += "?" + parsed.query
                return ("redirect", location)
            if raw_path.startswith(prefix + "/"):
                subpath = raw_path[len(prefix) + 1 :]
                return ("file", mount_dir, subpath)

        # Default to the Epics landing page root.
        subpath = raw_path.lstrip("/")
        return ("file", LANDING_DIR, subpath)

    def _serve(self, head_only: bool = False):
        target = self._resolve_target()
        if target[0] == "redirect":
            location = target[1]
            self.send_response(301)
            self.send_header("Location", location)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        _, base_dir, subpath = target
        if not subpath or subpath.endswith("/"):
            subpath = subpath + "index.html"

        file_path = _safe_join(base_dir, subpath)
        if not file_path or not os.path.isfile(file_path):
            body = b"404 Not Found"
            self.send_response(404)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            if not head_only:
                self.wfile.write(body)
            return

        ext = os.path.splitext(file_path)[1].lower()
        ctype = mimetypes.guess_type(file_path)[0] or "application/octet-stream"
        if ext in {".html", ".css", ".js", ".json", ".txt", ".svg"} and "charset" not in ctype:
            ctype = f"{ctype}; charset=utf-8"

        with open(file_path, "rb") as fh:
            data = fh.read()

        accept_encoding = self.headers.get("Accept-Encoding", "")
        use_gzip = ext in COMPRESSIBLE_EXTS and "gzip" in accept_encoding and len(data) >= 512
        if use_gzip:
            data = gzip.compress(data, compresslevel=6)

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        if use_gzip:
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")

        if ext in LONG_CACHE_EXTS:
            self.send_header("Cache-Control", "public, max-age=604800")
        else:
            self.send_header("Cache-Control", "public, max-age=300")

        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.end_headers()

        if not head_only:
            self.wfile.write(data)

    def do_GET(self):
        self._serve(head_only=False)

    def do_HEAD(self):
        self._serve(head_only=True)


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with ReusableTCPServer(("0.0.0.0", PORT), EpicsHandler) as httpd:
        print(f"Serving Epics (landing + /vanvas/ + /kurukshetra/ + /ithaca/) on http://0.0.0.0:{PORT}", flush=True)
        httpd.serve_forever()

