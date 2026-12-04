#!/bin/sh
# Local preview. Serves site/ at http://localhost:8080 (no build step needed).
cd "$(dirname "$0")/../site" && echo "Serving site/ at http://localhost:8080  (Ctrl-C to stop)" && python3 -m http.server 8080
