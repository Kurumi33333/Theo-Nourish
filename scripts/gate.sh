#!/usr/bin/env bash
set -eu -o pipefail
cd "$(dirname "$0")/.."
python3 scripts/public_guard.py
uv sync --locked --project services/api
(cd services/api && uv run --locked ruff check . && uv run --locked mypy app && uv run --locked pytest -q)
pnpm api:generate
git diff --exit-code -- packages/api-client/openapi.json packages/api-client/src/schema.ts
pnpm --filter @nourish/mobile typecheck
pnpm --filter @nourish/mobile lint
pnpm --filter @nourish/mobile test
node scripts/check-expo.cjs
pnpm --filter @nourish/mobile exec expo install --check
pnpm --filter @nourish/mobile export
if [ -n "${NOURISH_TEST_DATABASE_URL:-}" ]; then
  (cd services/api && DATABASE_URL="$NOURISH_TEST_DATABASE_URL" uv run --locked python verify_database.py)
else
  echo "G04 BLOCKED: no disposable PostgreSQL URL provided" >&2
  exit 2
fi
echo "Linux foundation checks passed. Native device/signed builds, design signoff, and later feature gates are not covered."
