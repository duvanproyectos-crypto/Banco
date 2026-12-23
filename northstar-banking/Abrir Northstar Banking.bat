@echo off
title Northstar Banking (demo) - no cierres esta ventana
cd /d "%~dp0"

rem Si la pagina ya esta funcionando, solo se abre en el navegador.
curl.exe -s -o nul --max-time 2 http://localhost:5173/
if %errorlevel%==0 (
  start "" http://localhost:5173/
  exit /b 0
)

if not exist "node_modules" (
  echo Instalando dependencias por primera vez...
  call npm install
)

echo.
echo  Iniciando Northstar Banking (demo educativa)...
echo  El navegador se abrira automaticamente.
echo  Para apagar la pagina, cierra esta ventana.
echo.
call npm run dev -- --port 5173 --open --bypass-lock
echo.
echo  La pagina se ha detenido o no pudo iniciarse. Revisa el mensaje de arriba.
pause
