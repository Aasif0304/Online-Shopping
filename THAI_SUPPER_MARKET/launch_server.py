import http.server
import socketserver
import webbrowser
from pathlib import Path

PORT = 8000
WEB_DIR = Path(__file__).resolve().parent
handler = http.server.SimpleHTTPRequestHandler

while True:
    try:
        with socketserver.TCPServer(("", PORT), handler) as httpd:
            print(f"Serving THAI SUPPER MARKET at http://localhost:{PORT}")
            webbrowser.open(f"http://localhost:{PORT}")
            httpd.serve_forever()
            break
    except OSError as exc:
        if exc.errno == 10048:
            print(f"Port {PORT} is already in use. Trying port {PORT + 1}...")
            PORT += 1
            continue
        raise
