"""Forecasting API endpoints."""

from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter()


class ForecastRequest(BaseModel):
    """Request to generate a forecast."""

    ticker: str = Field(..., description="Asset ticker symbol")
    horizons: list[str] = Field(
        default=["1H", "4H", "24H", "1W", "1M"],
        description="Forecast time horizons",
    )


class ScenarioResult(BaseModel):
    """A single forecast scenario."""

    scenario: str  # BULLISH, NEUTRAL, BEARISH
    target_price: float
    probability: float
    confidence: float
    supporting_factors: list[str]
    risk_factors: list[str]
    assumptions: list[str]


class ForecastResult(BaseModel):
    """Complete forecast result for one horizon."""

    horizon: str
    generated_at: str
    scenarios: list[ScenarioResult]
    probability_distribution: dict[str, float]
    historical_accuracy: float | None = None


@router.post("/generate")
async def generate_forecast(request: ForecastRequest) -> dict[str, Any]:
    """Generate probabilistic forecasts for an asset across multiple horizons.
    
    IMPORTANT: All forecasts are probabilistic. No deterministic predictions.
    Past performance is not indicative of future results.
    """
    # TODO: Implement actual forecasting logic
    return {
        "ticker": request.ticker,
        "horizons": request.horizons,
        "status": "submitted",
        "message": "Forecasting engine not yet implemented",
        "disclaimer": (
            "All forecasts are probabilistic and contain uncertainty. "
            "No guaranteed profits, accuracy, or returns."
        ),
        "submitted_at": datetime.now(tz=timezone.utc).isoformat(),
    }


@router.get("/{ticker}/latest")
async def get_latest_forecast(ticker: str) -> dict[str, Any]:
    """Get the latest forecast for an asset."""
    # TODO: Retrieve from database
    return {
        "ticker": ticker,
        "status": "no_forecast_available",
        "message": "Forecasting engine not yet implemented",
        "disclaimer": (
            "All forecasts are probabilistic and contain uncertainty. "
            "No guaranteed profits, accuracy, or returns."
        ),
    }
