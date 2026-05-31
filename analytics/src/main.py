"""
ATIOS Analytics Service
=======================
Quantitative analytics, backtesting, forecasting, and stress testing service.

This service communicates with the NestJS backend via:
- NATS JetStream for real-time event streaming
- REST API for request/response queries
"""

import structlog
from contextlib import asynccontextmanager
from typing import AsyncGenerator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.api.health import router as health_router
from src.api.backtest import router as backtest_router
from src.api.forecast import router as forecast_router
from src.infrastructure.config import get_settings


logger = structlog.get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """Application lifespan manager — startup and shutdown hooks."""
    settings = get_settings()
    logger.info(
        "atios_analytics_starting",
        environment=settings.environment,
        version="0.1.0",
    )

    # TODO: Initialize database connection pool
    # TODO: Connect to NATS
    # TODO: Connect to Redis

    yield

    # Cleanup
    logger.info("atios_analytics_shutting_down")
    # TODO: Close connections


app = FastAPI(
    title="ATIOS Analytics Service",
    description=(
        "Quantitative analytics engine providing backtesting, forecasting, "
        "stress testing, and digital twin capabilities for the Autonomous "
        "Trading Intelligence Operating System."
    ),
    version="0.1.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(health_router, prefix="/api/v1", tags=["Health"])
app.include_router(backtest_router, prefix="/api/v1/backtest", tags=["Backtesting"])
app.include_router(forecast_router, prefix="/api/v1/forecast", tags=["Forecasting"])
