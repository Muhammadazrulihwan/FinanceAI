"""
Generate an access token for a test user — for local API testing without
setting up Google OAuth first.

Usage:
    cd backend
    source venv/bin/activate
    python3 scripts/create_test_token.py
    python3 scripts/create_test_token.py --email someone@example.com --name "Someone"

Creates the user in the DB if it doesn't exist yet (idempotent — running it
again for the same email just issues a fresh token for that same user), then
prints a ready-to-use access token + a curl example.
"""

import argparse
import sys
from pathlib import Path

# Allow running this script directly as `python3 scripts/create_test_token.py`
# from the backend/ directory without needing to install the package.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.core.security import create_access_token  # noqa: E402
from app.db.session import Base, SessionLocal, engine  # noqa: E402
from app.models.user import User  # noqa: E402


def main():
    parser = argparse.ArgumentParser(description="Generate a test access token.")
    parser.add_argument("--email", default="test@example.com", help="Email for the test user")
    parser.add_argument("--name", default="Test User", help="Display name for the test user")
    args = parser.parse_args()

    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        user = db.query(User).filter(User.email == args.email).first()
        if not user:
            user = User(email=args.email, name=args.name, google_id=f"test-{args.email}")
            db.add(user)
            db.commit()
            db.refresh(user)
            print(f"Created new test user: {user.email} (id={user.id})")
        else:
            print(f"Reusing existing test user: {user.email} (id={user.id})")

        token = create_access_token({"sub": str(user.id)})
        print("\nAccess token (valid for ACCESS_TOKEN_EXPIRE_MINUTES, default 60 min):\n")
        print(token)
        print("\nExample usage:\n")
        print(f'curl http://localhost:8000/users/me -H "Authorization: Bearer {token}"')
        print(
            f'curl http://localhost:8000/transactions/ -H "Authorization: Bearer {token}"'
        )
    finally:
        db.close()


if __name__ == "__main__":
    main()
