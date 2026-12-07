#!/usr/bin/env bash
set -euo pipefail

REPO_URL="${EYDV_REPO_URL:-https://github.com/ardianryan/eyd-v.git}"
REF="${EYDV_REF:-main}"

if ! command -v git >/dev/null 2>&1; then
  echo "[GALAT] Perintah 'git' tidak ditemukan. Pasang Git terlebih dahulu." >&2
  exit 1
fi

if ! command -v node >/dev/null 2>&1; then
  echo "[GALAT] Perintah 'node' tidak ditemukan. Pasang Node.js >= 20.18.1 terlebih dahulu." >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" && pwd)"

if [ -f "$SCRIPT_DIR/bin/cli.js" ] && [ -f "$SCRIPT_DIR/SKILL.md" ]; then
  WORK_DIR="$SCRIPT_DIR"
  CLEANUP=0
else
  WORK_DIR="$(mktemp -d)"
  CLEANUP=1
  trap 'rm -rf "$WORK_DIR"' EXIT
  echo "Mengklon EYD V dari $REPO_URL (cabang/tag: $REF)..."
  git clone --depth 1 --branch "$REF" "$REPO_URL" "$WORK_DIR" >/dev/null 2>&1
fi

if [ "$#" -eq 0 ]; then
  set -- --all
fi

for arg in "$@"; do
  if [ "$arg" = "--link" ]; then
    echo "Menautkan perintah global 'eyd-v' lewat npm link..."
    (cd "$WORK_DIR" && npm link)
    shift
    break
  fi
done

if [ "$#" -gt 0 ]; then
  node "$WORK_DIR/bin/cli.js" install "$@"
fi
