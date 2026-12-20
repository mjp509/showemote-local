@echo off
rem Leave this window open while streaming: new files in media\ show up automatically.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-media-list.ps1" -Watch
