@echo off
REM Opens the Android emulator's new contact form.

cd /d "%LOCALAPPDATA%\Android\Sdk\platform-tools"

adb shell am start -a android.intent.action.INSERT -t vnd.android.cursor.dir/contact

pause