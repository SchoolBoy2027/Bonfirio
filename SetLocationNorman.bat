@echo off
REM Set Android emulator GPS location to Norman, Oklahoma.
REM Coordinate order: Longitude Latitude

cd /d "%LOCALAPPDATA%\Android\Sdk\platform-tools"

adb emu geo fix -97.4395 35.2226

pause