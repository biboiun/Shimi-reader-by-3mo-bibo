import os
import sys
import threading
from pathlib import Path

import webview
import server as reader_server


def start_local_server(preferred_port=18765):
    try:
        httpd = reader_server.ReusableTCPServer(("127.0.0.1", preferred_port), reader_server.QuietHandler)
    except OSError:
        httpd = reader_server.ReusableTCPServer(("127.0.0.1", 0), reader_server.QuietHandler)

    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def main():
    httpd, port = start_local_server(18765)
    url = f"http://127.0.0.1:{port}/index.html"

    # Persistent storage folder so IndexedDB library & progress survive restarts
    appdata = os.environ.get("LOCALAPPDATA") or str(Path.home())
    storage_dir = Path(appdata) / "AmoBiboBookReader" / "webview_data"
    storage_dir.mkdir(parents=True, exist_ok=True)

    window = webview.create_window(
<<<<<<< Updated upstream
        "Shimi v0.2",
=======
        "Shimi v0.2.1",
>>>>>>> Stashed changes
        url,
        width=1280,
        height=820,
        min_size=(860, 560),
    )

    icon_path = reader_server.APP_DIR / "assets" / "app_icon.ico"

    try:
        webview.start(
            private_mode=False,
            storage_path=str(storage_dir),
            icon=str(icon_path) if icon_path.exists() else None,
        )
    finally:
        httpd.shutdown()
        httpd.server_close()


if __name__ == "__main__":
    main()
