@echo off
cd /d %~dp0
echo Starting Job Scraper Backend...
python -m uvicorn main:app --reload --port 8000

