@echo off
setlocal

cd /d "%~dp0"

echo ======================================
echo Building AlrightToCharlene Android APK
echo ======================================

if not exist android (
    call npx expo prebuild --platform android
    if errorlevel 1 goto failed
)

cd android

call gradlew.bat assembleRelease

if errorlevel 1 goto failed

cd ..

copy /Y "android\app\build\outputs\apk\release\app-release.apk" "AlrightToCharlene.apk"

if errorlevel 1 goto failed

echo.
echo APK BUILD SUCCESSFUL
echo.
echo Output: AlrightToCharlene.apk

pause
exit /b 0

:failed
echo.
echo APK BUILD FAILED
pause
exit /b 1