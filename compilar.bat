@echo off
title Compilador PH Calhas
chcp 65001 >nul
echo ============================================
echo   COMPILANDO PH_CALHAS.EXE
echo ============================================
echo.

echo [1/2] Fechando versoes antigas em execucao...
taskkill /F /IM PH_Calhas.exe 2>nul

echo [2/2] Compilando novo executavel com suas alteracoes...
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /win32icon:assets\app.ico /resource:index.html /resource:css\style.css,css/style.css /resource:js\app.js,js/app.js /resource:manifest.json /resource:sw.js /resource:assets\app.ico,assets/app.ico /resource:assets\logo.png,assets/logo.png /resource:assets\logo.svg,assets/logo.svg /out:PH_Calhas.exe launcher.cs

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================
    echo   SUCESSO! PH_Calhas.exe atualizado!
    echo ============================================
) else (
    echo.
    echo [ERRO] Ocorreu uma falha na compilacao.
)

echo.
pause
