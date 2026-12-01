#!/usr/bin/env bash
# Copies the JavaScript Playground demos into public/playground/<slug>/.
#
# Sources are local clones of the public GitHub repositories (branch of your choice):
#   $PLAYGROUND_SRC/projects        -> public/playground/cards
#   $PLAYGROUND_SRC/drag-n-drop     -> public/playground/drag-n-drop
#   $PLAYGROUND_SRC/slider          -> public/playground/slider
#   $PLAYGROUND_SRC/desk            -> public/playground/desk
#   $PLAYGROUND_SRC/AIM_TRAINING    -> public/playground/aim-training
#   $PLAYGROUND_SRC/chats-manager   -> built with `vite build --base=./` -> public/playground/chats-manager
#
# Carvilla is deliberately NOT hosted: its ThemeSINE template licence could not be verified (see README).
# Only the files a browser needs are copied (no package.json, .git, .vscode or READMEs).
#
#   npm run playground                      # uses ~/portfolio-github/repos
#   PLAYGROUND_SRC=/path npm run playground
set -euo pipefail

SRC="${PLAYGROUND_SRC:-$HOME/portfolio-github/repos}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/public/playground"

copy_static() {
  local repo="$1" slug="$2"
  local dir="$SRC/$repo"
  [ -d "$dir" ] || { echo "Missing source: $dir" >&2; exit 1; }
  rm -rf "$OUT/$slug"
  mkdir -p "$OUT/$slug"
  for f in index.html app.js styles.css style.css; do
    [ -f "$dir/$f" ] && cp "$dir/$f" "$OUT/$slug/$f"
  done
  [ -d "$dir/images" ] && cp -R "$dir/images" "$OUT/$slug/images"
  echo "==> $slug"
}

copy_static projects cards
copy_static drag-n-drop drag-n-drop
copy_static slider slider
copy_static desk desk
copy_static AIM_TRAINING aim-training

echo "==> chats-manager (build)"
CM="$SRC/chats-manager"
[ -d "$CM" ] || { echo "Missing source: $CM" >&2; exit 1; }
(cd "$CM" && npm ci --no-audit --no-fund >/dev/null && npm run build -- --base=./ >/dev/null)
rm -rf "$OUT/chats-manager"
mkdir -p "$OUT/chats-manager"
cp -R "$CM/dist/." "$OUT/chats-manager/"
find "$OUT/chats-manager" -name '*.map' -delete

# Same scan as the project demos: generic secrets and local dev-server URLs here; project-specific private terms are read
# from $PRIVATE_PATTERNS_FILE (default ~/portfolio-demos/private-patterns.txt, outside the repo).
echo "==> Scanning for private hosts, secrets and dev-server URLs"
GENERIC_PATTERN="[a-z2-7]{16,56}\.onion|npm_[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY|127\.0\.0\.1|localhost:[0-9]+"
PRIVATE_PATTERNS_FILE="${PRIVATE_PATTERNS_FILE:-$HOME/portfolio-demos/private-patterns.txt}"
if grep -rIEl "$GENERIC_PATTERN" "$OUT" 2>/dev/null || { [ -f "$PRIVATE_PATTERNS_FILE" ] && grep -rIElf "$PRIVATE_PATTERNS_FILE" "$OUT" 2>/dev/null; }; then
  echo "Found something that looks private in public/playground. Aborting." >&2
  exit 1
fi
echo "Done: $OUT"
