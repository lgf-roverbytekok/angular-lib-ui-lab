#!/usr/bin/env bash
set -euo pipefail
REGISTRY_URL="http://localhost:4873"
PACKAGE_DIR="dist/ui"
echo "Building tokens and theme..."
npm run build:tokens
npm run build:theme
echo "Building library..."
npm run build-lib
if [ ! -d "$PACKAGE_DIR" ]; then
  echo "dist not found, running ng-packagr..."
  npx ng-packagr -p projects/ui/ng-package.json
fi
echo "Publishing to ${REGISTRY_URL}..."
npm publish --registry "${REGISTRY_URL}" "${PACKAGE_DIR}" || {
  echo "Publish failed. Ensure 'npm adduser --registry ${REGISTRY_URL}' or set VERDACCIO_TOKEN."
  exit 1
}
echo "Published to ${REGISTRY_URL}"
