#!/bin/sh
# Deploy site/ to the VPS with rsync. Edit HOST and DEST for your server.
# Deletes files on the server that no longer exist locally, so the web root always mirrors site/.
set -e
HOST="${FG_HOST:-}"
DEST="${FG_DEST:-}"
# --delete mirrors site/ into DEST, so a broad DEST (/, /var/www/) would wipe unrelated files. Require an explicit, deep path ending in /.
if [ -z "$HOST" ] || [ -z "$DEST" ]; then echo "Set FG_HOST (user@host) and FG_DEST (the site's own web root, e.g. /var/www/field-guide/)"; exit 1; fi
case "$DEST" in
  */) ;;
  *) echo "Refusing: FG_DEST must end with / (got $DEST)"; exit 1;;
esac
if [ "$(printf '%s' "$DEST" | tr -cd '/' | wc -c)" -lt 4 ]; then echo "Refusing: FG_DEST is too shallow for rsync --delete (got $DEST); use the site's own folder, e.g. /var/www/field-guide/"; exit 1; fi
DRY=""; [ -n "${FG_DRY:-}" ] && DRY="--dry-run" && echo "Dry run (FG_DRY set): nothing will be written."
cd "$(dirname "$0")/.."
npm test
echo "Deploying site/ → $HOST:$DEST"
rsync -avz --delete $DRY --exclude ".DS_Store" site/ "$HOST:$DEST"
echo "Done. Verify: curl -sI https://fieldguide.forkthis.ai/assets/js/index.js | head -1"
