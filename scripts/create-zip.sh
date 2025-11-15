#!/usr/bin/env bash
set -euo pipefail
OUT="project-lab.zip"
echo "Creating zip $OUT ..."
zip -r "$OUT" . -x "node_modules/*" ".git/*" "dist/*" "storybook-static/*" "verdaccio/storage/*"
echo "Created $OUT"
ls -lh "$OUT"
