import os

os.environ.setdefault("JWT_SECRET_KEY", "test-secret")

from datetime import timedelta

from fastapi.testclient import TestClient

from app.core.security import generate_refresh_token, hash_refresh_token
from app.core.time import utcnow
from app.db.session import Base, SessionLocal, engine
from app.main import app
from app.models.refresh_token import RefreshToken
from app.models.user import User

client = TestClient(app)


def setup_module(module):
    Base.metadata.create_all(bind=engine)


def _create_user_with_refresh_token(db, email="auth-test@example.com"):
    user = User(email=email, name="Auth Test", google_id=f"google-{email}")
    db.add(user)
    db.commit()
    db.refresh(user)

    raw_token = generate_refresh_token()
    db.add(
        RefreshToken(
            user_id=user.id,
            token_hash=hash_refresh_token(raw_token),
            expires_at=utcnow() + timedelta(days=7),
        )
    )
    db.commit()
    return user, raw_token


def test_refresh_returns_new_access_token():
    db = SessionLocal()
    try:
        _, raw_token = _create_user_with_refresh_token(db, "refresh-ok@example.com")
    finally:
        db.close()

    response = client.post("/auth/refresh", json={"refresh_token": raw_token})
    assert response.status_code == 200
    body = response.json()
    assert "access_token" in body
    assert body["token_type"] == "bearer"


def test_refresh_rejects_unknown_token():
    response = client.post("/auth/refresh", json={"refresh_token": "not-a-real-token"})
    assert response.status_code == 401


def test_refresh_rejects_expired_token():
    db = SessionLocal()
    try:
        user = User(
            email="expired@example.com", name="Expired", google_id="google-expired"
        )
        db.add(user)
        db.commit()
        db.refresh(user)

        raw_token = generate_refresh_token()
        db.add(
            RefreshToken(
                user_id=user.id,
                token_hash=hash_refresh_token(raw_token),
                expires_at=utcnow() - timedelta(days=1),
            )
        )
        db.commit()
    finally:
        db.close()

    response = client.post("/auth/refresh", json={"refresh_token": raw_token})
    assert response.status_code == 401


def test_logout_revokes_token_then_refresh_fails():
    db = SessionLocal()
    try:
        _, raw_token = _create_user_with_refresh_token(db, "logout-test@example.com")
    finally:
        db.close()

    logout_response = client.post("/auth/logout", json={"refresh_token": raw_token})
    assert logout_response.status_code == 200

    refresh_response = client.post("/auth/refresh", json={"refresh_token": raw_token})
    assert refresh_response.status_code == 401


def test_protected_route_requires_token():
    response = client.get("/users/me")
    assert response.status_code == 401
