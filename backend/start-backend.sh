#!/bin/bash
cd "$(dirname "$0")"
echo "Starting Job Scraper Backend..."
python -m uvicorn main:app --reload --port 8000

