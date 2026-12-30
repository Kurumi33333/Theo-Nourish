from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Nourish API", version="0.1.0")


class Live(BaseModel):
    status: Literal["ok"] = "ok"


@app.get("/api/v1/health", operation_id="getLiveness", response_model=Live)
def health() -> Live:
    """Process liveness only; never implies database or provider readiness."""
    return Live()
