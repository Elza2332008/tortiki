@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Запускаю локальный сервер сайта "Винни-Пух"...
echo Откройте в браузере:
echo   Сайт:    http://localhost:8090/index.html
echo   Админка: http://localhost:8090/admin.html
echo   Пароль админки: admin
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
