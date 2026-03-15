#!/bin/bash
# ======================================================
# BacIA — Script de demarrage rapide
# SupNum Coding Challenge S3C'1447
# ======================================================

echo ""
echo "🎓 BacIA — Application Web d'Aide au Baccalaureat"
echo "=================================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js non installe. Installez Node.js 20+ depuis https://nodejs.org${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node --version)${NC}"

# Check MySQL
if ! command -v mysql &> /dev/null; then
    echo -e "${RED}⚠️  MySQL non trouve. Verifiez que MySQL 8.0 est installe et demarre.${NC}"
fi

# Install backend dependencies
echo ""
echo -e "${BLUE}📦 Installation des dependances backend...${NC}"
cd backend
npm install --silent

# Check if .env exists
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo -e "${GREEN}✓ Fichier .env cree depuis .env.example${NC}"
    echo -e "⚠️  Configurez votre ANTHROPIC_API_KEY dans backend/.env"
fi

# Run seed
echo ""
echo -e "${BLUE}🌱 Initialisation de la base de donnees...${NC}"
node seed.js
echo ""

# Start backend in background
echo -e "${BLUE}🚀 Demarrage du backend...${NC}"
npm run dev &
BACKEND_PID=$!
sleep 3

# Install frontend
echo ""
echo -e "${BLUE}📦 Installation des dependances frontend...${NC}"
cd ../frontend
npm install --silent

# Start frontend
echo ""
echo -e "${BLUE}🌐 Demarrage du frontend...${NC}"
echo ""
echo -e "${GREEN}======================================${NC}"
echo -e "${GREEN}🎓 BacIA est pret !${NC}"
echo -e "${GREEN}  Frontend : http://localhost:3000${NC}"
echo -e "${GREEN}  Backend  : http://localhost:5000${NC}"
echo -e "${GREEN}  Demo     : email=demo  mdp=demo${NC}"
echo -e "${GREEN}======================================${NC}"
echo ""
npm start
