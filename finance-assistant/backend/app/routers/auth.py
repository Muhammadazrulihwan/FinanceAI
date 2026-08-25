from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.oauth import oauth
from app.core.security import (
    create_access_token,
    generate_refresh_token,
    hash_refresh_token,
    refresh_token_expiry,
)
from app.core.time import utcnow
from app.db.session import get_db
from app.models.refresh_token import RefreshToken
from app.models.user import User
from app.schemas.auth import AccessTokenOnly, LogoutRequest, RefreshRequest

router = APIRouter(prefix="/auth", tags=["auth"])


def _issue_token_pair(user: User, db: Session) -> tuple[str, str]:
    access_token = create_access_token({"sub": str(user.id)})
    raw_refresh = generate_refresh_token()
    db.add(
        RefreshToken(
            user_id=user.id,
            token_hash=hash_refresh_token(raw_refresh),
            expires_at=refresh_token_expiry(),
        )
    )
    db.commit()
    return access_token, raw_refresh


@router.get("/login")
async def login(request: Request):
    """Redirect user to Google's OAuth consent screen."""
    redirect_uri = settings.google_redirect_uri
    return await oauth.google.authorize_redirect(request, redirect_uri)


@router.get("/callback")
async def callback(request: Request, db: Session = Depends(get_db)):
    """
    Google redirects back here with an authorization code.
    Exchange it for tokens, find-or-create the user, issue our own
    access + refresh tokens, then redirect to the frontend with them
    in the query string (frontend reads & stores them, then drops them
    from the URL).
    """
    try:
        token = await oauth.google.authorize_access_token(request)
    except Exception:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="OAuth exchange failed")

    userinfo = token.get("userinfo")
    if not userinfo or not userinfo.get("email"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Could not retrieve user info")

    google_id = userinfo["sub"]
    email = userinfo["email"]
    name = userinfo.get("name") or email.split("@")[0]

    user = db.query(User).filter(User.google_id == google_id).first()
    if not user:
        # also check by email in case the account was created another way
        user = db.query(User).filter(User.email == email).first()

    is_new_user = user is None
    if not user:
        user = User(email=email, name=name, google_id=google_id)
        db.add(user)
        db.commit()
        db.refresh(user)
    elif not user.google_id:
        user.google_id = google_id
        db.commit()

    access_token, refresh_token = _issue_token_pair(user, db)

    redirect_url = (
        f"{settings.frontend_url}/auth/callback"
        f"?access_token={access_token}"
        f"&refresh_token={refresh_token}"
        f"&is_new_user={'true' if is_new_user else 'false'}"
    )
    return RedirectResponse(url=redirect_url)


@router.post("/refresh", response_model=AccessTokenOnly)
def refresh(payload: RefreshRequest, db: Session = Depends(get_db)):
    """Exchange a valid, unrevoked refresh token for a new access token."""
    token_hash = hash_refresh_token(payload.refresh_token)
    stored = db.query(RefreshToken).filter(RefreshToken.token_hash == token_hash).first()

    invalid_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired refresh token"
    )
    if not stored or stored.revoked:
        raise invalid_exception
    if stored.expires_at < utcnow():
        raise invalid_exception

    access_token = create_access_token({"sub": str(stored.user_id)})
    return AccessTokenOnly(access_token=access_token)


@router.post("/logout")
def logout(payload: LogoutRequest, db: Session = Depends(get_db)):
    """Revoke the given refresh token (does not affect the current access token,
    which will simply expire naturally within ACCESS_TOKEN_EXPIRE_MINUTES)."""
    token_hash = hash_refresh_token(payload.refresh_token)
    stored = db.query(RefreshToken).filter(RefreshToken.token_hash == token_hash).first()
    if stored:
        stored.revoked = True
        db.commit()
    return {"message": "Logged out"}
