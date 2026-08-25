import os

os.environ.setdefault("JWT_SECRET_KEY", "test-secret")

from datetime import date, timedelta

from fastapi.testclient import TestClient

from app.core.security import create_access_token
from app.db.session import Base, SessionLocal, engine
from app.main import app
from app.models.user import User

client = TestClient(app)


def setup_module(module):
    Base.metadata.create_all(bind=engine)


def _auth_headers_for_new_user(email):
    db = SessionLocal()
    try:
        user = User(email=email, name="Tx Test", google_id=f"google-{email}")
        db.add(user)
        db.commit()
        db.refresh(user)
        token = create_access_token({"sub": str(user.id)})
        return {"Authorization": f"Bearer {token}"}
    finally:
        db.close()


def test_create_transaction_success():
    headers = _auth_headers_for_new_user("tx-create@example.com")
    response = client.post(
        "/transactions/",
        json={
            "amount": 50000,
            "type": "expense",
            "category": "Food & Beverage",
            "description": "Lunch",
            "date": str(date.today()),
        },
        headers=headers,
    )
    assert response.status_code == 201
    body = response.json()
    assert body["amount"] == 50000
    assert body["category"] == "Food & Beverage"
    assert body["source"] == "manual"


def test_create_transaction_rejects_negative_amount():
    headers = _auth_headers_for_new_user("tx-negative@example.com")
    response = client.post(
        "/transactions/",
        json={
            "amount": -100,
            "type": "expense",
            "category": "Food & Beverage",
            "date": str(date.today()),
        },
        headers=headers,
    )
    assert response.status_code == 422


def test_create_transaction_rejects_future_date():
    headers = _auth_headers_for_new_user("tx-future@example.com")
    future_date = date.today() + timedelta(days=5)
    response = client.post(
        "/transactions/",
        json={
            "amount": 10000,
            "type": "expense",
            "category": "Food & Beverage",
            "date": str(future_date),
        },
        headers=headers,
    )
    assert response.status_code == 422


def test_create_transaction_rejects_blank_category():
    headers = _auth_headers_for_new_user("tx-blank-cat@example.com")
    response = client.post(
        "/transactions/",
        json={
            "amount": 10000,
            "type": "expense",
            "category": "   ",
            "date": str(date.today()),
        },
        headers=headers,
    )
    assert response.status_code == 422


def test_list_transactions_filter_by_category():
    headers = _auth_headers_for_new_user("tx-filter@example.com")
    client.post(
        "/transactions/",
        json={
            "amount": 20000,
            "type": "expense",
            "category": "Transportation",
            "date": str(date.today()),
        },
        headers=headers,
    )
    client.post(
        "/transactions/",
        json={
            "amount": 30000,
            "type": "expense",
            "category": "Food & Beverage",
            "date": str(date.today()),
        },
        headers=headers,
    )

    response = client.get("/transactions/?category=Transportation", headers=headers)
    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 1
    assert body["items"][0]["category"] == "Transportation"


def test_list_transactions_pagination():
    headers = _auth_headers_for_new_user("tx-pagination@example.com")
    for i in range(5):
        client.post(
            "/transactions/",
            json={
                "amount": 1000 + i,
                "type": "expense",
                "category": "Others",
                "date": str(date.today()),
            },
            headers=headers,
        )

    response = client.get("/transactions/?page=1&page_size=2", headers=headers)
    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 5
    assert len(body["items"]) == 2
    assert body["page"] == 1
    assert body["page_size"] == 2

    response_page2 = client.get("/transactions/?page=2&page_size=2", headers=headers)
    assert len(response_page2.json()["items"]) == 2


def test_users_only_see_their_own_transactions():
    headers_a = _auth_headers_for_new_user("tx-user-a@example.com")
    headers_b = _auth_headers_for_new_user("tx-user-b@example.com")

    client.post(
        "/transactions/",
        json={
            "amount": 5000,
            "type": "expense",
            "category": "Others",
            "date": str(date.today()),
        },
        headers=headers_a,
    )

    response_b = client.get("/transactions/", headers=headers_b)
    assert response_b.json()["total"] == 0


def test_update_transaction():
    headers = _auth_headers_for_new_user("tx-update@example.com")
    create_response = client.post(
        "/transactions/",
        json={
            "amount": 10000,
            "type": "expense",
            "category": "Others",
            "date": str(date.today()),
        },
        headers=headers,
    )
    tx_id = create_response.json()["id"]

    update_response = client.put(
        f"/transactions/{tx_id}",
        json={"amount": 99999, "category": "Shopping"},
        headers=headers,
    )
    assert update_response.status_code == 200
    body = update_response.json()
    assert body["amount"] == 99999
    assert body["category"] == "Shopping"


def test_update_transaction_not_found():
    headers = _auth_headers_for_new_user("tx-update-404@example.com")
    response = client.put(
        "/transactions/999999",
        json={"amount": 100},
        headers=headers,
    )
    assert response.status_code == 404


def test_delete_transaction():
    headers = _auth_headers_for_new_user("tx-delete@example.com")
    create_response = client.post(
        "/transactions/",
        json={
            "amount": 10000,
            "type": "expense",
            "category": "Others",
            "date": str(date.today()),
        },
        headers=headers,
    )
    tx_id = create_response.json()["id"]

    delete_response = client.delete(f"/transactions/{tx_id}", headers=headers)
    assert delete_response.status_code == 204

    get_response = client.get(f"/transactions/{tx_id}", headers=headers)
    assert get_response.status_code == 404


def test_list_default_categories():
    headers = _auth_headers_for_new_user("tx-categories@example.com")
    response = client.get("/transactions/categories", headers=headers)
    assert response.status_code == 200
    body = response.json()
    assert "Food & Beverage" in body
    assert "Others" in body
