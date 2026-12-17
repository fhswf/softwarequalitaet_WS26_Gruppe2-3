# Implementiert von: JSOS

"""
Tests für den Weather-API Service

Temperatur-Kategorien:
- < 0°C:      "frostgefahr"
- 0-10°C:     "kalt"
- 11-15°C:    "kühl"
- 16-24°C:    "angenehm"
- 25-30°C:    "warm"
- > 30°C:     "heiß"
"""

import pytest
from unittest.mock import patch

from ..Code.weather_service import get_weather_category


class TestWeatherService:
    # RED von JSOS um 10:18 Uhr: Berlin mit 20 °C testen.
    # GREEN von JSOS um 10:20 Uhr: Temperatur auslesen und einordnen.
    def test_angenehm(self):
        with patch("requests.get") as mock_get:
            mock_get.return_value.json.return_value = {"temperature": 20}

            result = get_weather_category("Berlin")

            assert result == "angenehm"
            mock_get.assert_called_once_with(
                "https://api.weather.com/current?city=Berlin",
                timeout=5,
            )

    # REFACTOR von JSOS: Alle Kategorien mit pytest.mark.parametrize testen.
    @pytest.mark.parametrize(
        ("temperature", "expected_category"),
        [
            (-5, "frostgefahr"),
            (5, "kalt"),
            (13, "kühl"),
            (20, "angenehm"),
            (28, "warm"),
            (35, "heiß"),
        ],
    )
    def test_all_temperature_categories(self, temperature, expected_category):
        with patch("requests.get") as mock_get:
            mock_get.return_value.json.return_value = {
                "temperature": temperature
            }

            result = get_weather_category("Berlin")

            assert result == expected_category
            mock_get.assert_called_once_with(
                "https://api.weather.com/current?city=Berlin",
                timeout=5,
            )
