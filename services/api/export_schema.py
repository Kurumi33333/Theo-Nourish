import json
from pathlib import Path

from app.main import app

root = Path(__file__).resolve().parents[2]
(root / "packages/api-client/openapi.json").write_text(
    json.dumps(app.openapi(), indent=2, ensure_ascii=False, sort_keys=True) + "\n"
)
