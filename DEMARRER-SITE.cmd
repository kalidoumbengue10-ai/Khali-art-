@echo off
title Khalil Diallo Art
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installation des dependances...
  call npm install
  if errorlevel 1 (
    echo.
    echo L'installation a echoue. Verifiez votre connexion puis reessayez.
    pause
    exit /b 1
  )
)

start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:3000"
echo Demarrage de Khalil Diallo Art sur http://localhost:3000
echo Gardez cette fenetre ouverte pendant l'utilisation du site.
call npm run dev

