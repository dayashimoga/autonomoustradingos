"""Backtesting API endpoints."""

from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter()


class BacktestRequest(BaseModel):
    """Request to run a backtest."""

    strategy_id: str = Field(..., description="Strategy identifier")
    ticker: str = Field(..., description="Asset ticker symbol")
    start_date: str = Field(..., description="Backtest start date (ISO 8601)")
    end_date: str = Field(..., description="Backtest end date (ISO 8601)")
    initial_capital: float = Field(default=100_000.0, ge=1000.0)
    commission_rate: float = Field(default=0.001, ge=0.0, le=0.1)
    slippage_model: str = Field(default="fixed", pattern="^(fixed|percentage|volatility)$")
    parameters: dict[str, Any] = Field(default_factory=dict)


class BacktestResult(BaseModel):
    """Backtest result summary."""

    backtest_id: str
    status: str
    message: str
    submitted_at: str


@router.post("/run", response_model=BacktestResult)
async def run_backtest(request: BacktestRequest) -> BacktestResult:
    """Submit a backtest for execution. Returns immediately with a backtest ID."""
    # TODO: Submit to background worker / task queue
    backtest_id = f"bt_{datetime.now(tz=timezone.utc).strftime('%Y%m%d%H%M%S')}"
    return BacktestResult(
        backtest_id=backtest_id,
        status="submitted",
        message="Backtest has been submitted for execution",
        submitted_at=datetime.now(tz=timezone.utc).isoformat(),
    )


@router.get("/{backtest_id}/status")
async def get_backtest_status(backtest_id: str) -> dict[str, Any]:
    """Get the status of a running or completed backtest."""
    # TODO: Look up backtest status from DB / task queue
    return {
        "backtest_id": backtest_id,
        "status": "pending",
        "progress": 0,
        "message": "Backtest engine not yet implemented",
    }
