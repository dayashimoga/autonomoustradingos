"""Health check endpoints."""

from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
async def health_check() -> dict[str, Any]:
    """System health check endpoint."""
    return {
        "status": "healthy",
        "service": "atios-analytics",
        "version": "0.1.0",
        "timestamp": datetime.now(tz=timezone.utc).isoformat(),
        "checks": {
            "database": {"status": "pending", "message": "Not yet connected"},
            "nats": {"status": "pending", "message": "Not yet connected"},
            "redis": {"status": "pending", "message": "Not yet connected"},
        },
    }


@router.get("/health/ready")
async def readiness_check() -> dict[str, Any]:
    """Readiness probe — is the service ready to serve traffic?"""
    return {
        "ready": True,
        "timestamp": datetime.now(tz=timezone.utc).isoformat(),
    }


@router.get("/health/live")
async def liveness_check() -> dict[str, Any]:
    """Liveness probe — is the service alive?"""
    return {
        "alive": True,
        "timestamp": datetime.now(tz=timezone.utc).isoformat(),
    }
