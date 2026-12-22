
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app import app


def test_health_returns_ok():
    client = app.test_client()
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_data(as_text=True) == "okay"


def test_unknown_page_returns_404():
    client = app.test_client()
    response = client.get("/this-page-does-not-exist")

    assert response.status_code == 404


def test_home_page_works_without_database():
    client = app.test_client()
    response = client.get("/")

    assert response.status_code == 200
    assert "database not reachable yet" in response.get_data(as_text=True)
