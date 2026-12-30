#!/usr/bin/env bash
# Anonymous browser preview, not an Expo Go build. No API or credentials.
set -euo pipefail
cd "$(dirname "$0")/.."
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
(
  cd apps/mobile
  NOURISH_PAGES_EXPORT=1 EXPO_PUBLIC_API_BASE_URL= CI=1 EXPO_NO_TELEMETRY=1 pnpm exec expo export --platform web --output-dir "$temp"
)
test -f "$temp/index.html"
# Replace ONLY generated preview assets; preserve project documentation and previews.
for path in _expo assets; do
  if [[ -d "$temp/$path" ]]; then
    mkdir -p "docs/$path"
    cp -a "$temp/$path/." "docs/$path/"
  fi
done
cp "$temp/index.html" docs/index.html
for route in discover journal analysis me; do
  mkdir -p "docs/$route"
  cp "$temp/index.html" "docs/$route/index.html"
done
cp "$temp/index.html" docs/404.html
touch docs/.nojekyll
