"""Exercise both directions against an explicitly disposable NEW local test DB."""

import os

from alembic import command
from alembic.config import Config
from sqlalchemy import create_engine, inspect, text
from sqlalchemy.engine import make_url

url = make_url(os.environ["DATABASE_URL"])
if url.host not in {"localhost", "127.0.0.1"} or not (url.database or "").endswith(
    "_test"
):
    raise SystemExit("Only a loopback database ending in _test may be used")
engine = create_engine(url)
if inspect(engine).get_table_names():
    raise SystemExit("Test database must be empty")
cfg = Config("alembic.ini")
command.upgrade(cfg, "head")
with engine.connect() as conn:
    assert conn.scalar(text("SELECT version FROM schema_baseline")) == 1
command.downgrade(cfg, "base")
assert "schema_baseline" not in inspect(engine).get_table_names()
command.upgrade(cfg, "head")
assert "schema_baseline" in inspect(engine).get_table_names()
engine.dispose()
