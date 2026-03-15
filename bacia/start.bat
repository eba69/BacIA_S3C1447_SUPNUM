@echo off
echo.
echo  ====================================================
echo    BacIA - Application Web d'Aide au Baccalaureat
echo    SupNum Coding Challenge S3C'1447
echo  ====================================================
echo.

echo [1/4] Installation des dependances backend...
cd backend
call npm install
if not exist .env (
    copy .env.example .env
    echo  Fichier .env cree. Configurez votre ANTHROPIC_API_KEY.
)

echo.
echo [2/4] Initialisation de la base de donnees...
node seed.js

echo.
echo [3/4] Demarrage du backend (port 5000)...
start "BacIA Backend" cmd /k "npm run dev"

echo.
echo [4/4] Installation et demarrage du frontend...
cd ..\frontend
call npm install

echo.
echo  ====================================================
echo   BacIA est pret !
echo   Frontend : http://localhost:3000
echo   Backend  : http://localhost:5000
echo   Demo     : email=demo  mot de passe=demo
echo  ====================================================
echo.

call npm start
