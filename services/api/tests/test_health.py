from fastapi.testclient import TestClient

from app.main import app


def test_health_exposes_only_liveness() -> None:
    with TestClient(app) as client:
        r = client.get("/api/v1/health")
        assert r.status_code == 200
        assert r.json() == {"status": "ok"}


def test_openapi_describes_only_implemented_endpoints() -> None:
    assert set(app.openapi()["paths"]) == {"/api/v1/health"}
    assert (
        app.openapi()["paths"]["/api/v1/health"]["get"]["operationId"] == "getLiveness"
    )
