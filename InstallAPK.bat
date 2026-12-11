@echo off
cd /d "%~dp0"

echo Installing AlrightToCharlene...

adb -d install -r AlrightToCharlene.apk

pause