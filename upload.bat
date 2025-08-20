@echo off
REM upload.bat - Subir Cambios a Github

REM Pide mensaje commid
set /p msg=Escribe el mensaje de commit:

REM Agrega todos los cambios
git add .

REM Hace el commit con el mensaje ingresado
git commit -m "%msg%"

REM Hace push al repositorio remoto(rama por defecto:main)
git push origin main

echo ---------------------------------
echo Cambios subidos exitosamente a Github!
pause