from datetime import datetime, timezone


def utcnow() -> datetime:
    """Naive UTC datetime (consistent with SQLite's naive storage),
    without using the deprecated datetime.utcnow()."""
    return datetime.now(timezone.utc).replace(tzinfo=None)
