@echo off
rem Double-click after adding/removing files in the media folder.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-media-list.ps1"
pause
