#!/usr/bin/env bash
# Builds the two interactive project demos and copies ONLY their built output into public/demos/.
#
# The demo sources live in separate, local-only clones (they come from private repositories and are
# never published):
#   $DEMOS_DIR/tracker         LightTracker frontend, branch portfolio-demo
#   $DEMOS_DIR/chat/frontend   SecureChat frontend,   branch portfolio-demo
# Each is built with VITE_DATA_SOURCE=demo, which swaps the network for an in-browser mock with
# fictional data. No backend code, environment files or secrets are copied.
#
#   npm run demos            # uses ~/portfolio-demos
#   DEMOS_DIR=/path npm run demos
set -euo pipefail

DEMOS_DIR="${DEMOS_DIR:-$HOME/portfolio-demos}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/public/demos"

build_one() {
  local name="$1" src="$2"
  if [ ! -d "$src" ]; then
    echo "Missing demo source: $src" >&2
    exit 1
  fi
  echo "==> Building $name demo from $src"
  (cd "$src" && VITE_DATA_SOURCE=demo npm run build >/dev/null)
  rm -rf "$OUT/$name"
  mkdir -p "$OUT/$name"
  cp -R "$src/dist/." "$OUT/$name/"
  # Defensive cleanup: never ship source maps or service-worker leftovers.
  find "$OUT/$name" -name '*.map' -delete
  rm -f "$OUT/$name/sw.js" "$OUT/$name/sw-push.js" "$OUT/$name/manifest.json" "$OUT"/"$name"/workbox-*.js
}

build_one tracker "$DEMOS_DIR/tracker"
build_one chat "$DEMOS_DIR/chat/frontend"

# Scans the output for private hosts, real .onion hostnames (not the word ".onion" in help text), tokens and private keys.
# Project-specific terms (private hostnames and so on) are NOT kept in this public repo: put one regex per line in
# $PRIVATE_PATTERNS_FILE (default ~/portfolio-demos/private-patterns.txt, outside the repo).
GENERIC_PATTERN="[a-z2-7]{16,56}\.onion|npm_[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY"
PRIVATE_PATTERNS_FILE="${PRIVATE_PATTERNS_FILE:-$HOME/portfolio-demos/private-patterns.txt}"
echo "==> Scanning demo output for private hosts and secrets"
if grep -rIE "$GENERIC_PATTERN" "$OUT" >/dev/null 2>&1 || { [ -f "$PRIVATE_PATTERNS_FILE" ] && grep -rIEf "$PRIVATE_PATTERNS_FILE" "$OUT" >/dev/null 2>&1; }; then
  echo "Found something that looks private in public/demos. Aborting." >&2
  grep -rIEl "$GENERIC_PATTERN" "$OUT" >&2 || true
  [ -f "$PRIVATE_PATTERNS_FILE" ] && grep -rIElf "$PRIVATE_PATTERNS_FILE" "$OUT" >&2 || true
  exit 1
fi
[ -f "$PRIVATE_PATTERNS_FILE" ] || echo "(note: no $PRIVATE_PATTERNS_FILE, only generic patterns were checked)"
echo "Done: $OUT"
