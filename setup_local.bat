@echo off
echo ===========================================
echo   INSTALADOR AUTOMATICO - LEGADO
echo ===========================================
echo.

echo [1/6] Instalando dependencias (npm install)...
call npm install
if %errorlevel% neq 0 goto error

echo.
echo [2/6] Generando cliente de Base de Datos...
call npx prisma generate
if %errorlevel% neq 0 goto error

echo.
echo [3/6] Sincronizando Base de Datos...
call npx prisma db push
if %errorlevel% neq 0 goto error

echo.
echo [4/6] Sembrando datos iniciales (Contenido)...
call npx ts-node prisma/seed.ts
if %errorlevel% neq 0 goto error

echo.
echo [5/6] Creando usuarios de prueba y admins...
call npx ts-node scripts/create_users.ts
if %errorlevel% neq 0 goto error

echo.
echo [6/6] Ajustando configuracion inicial (Live Mode OFF)...
call npx ts-node scripts/disable_live.ts
if %errorlevel% neq 0 goto error

echo.
echo ===========================================
echo   INSTALACION COMPLETADA CON EXITO
echo ===========================================
echo.
echo Para iniciar el servidor, ejecuta: npm run dev
echo.
pause
exit /b 0

:error
echo.
echo [ERROR] Algo salio mal durante la instalacion.
echo Revisa los mensajes de error arriba.
pause
exit /b 1
