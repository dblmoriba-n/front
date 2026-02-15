#!/usr/bin/env fish

# Script de démarrage pour Marketplace Frontend

echo "🚀 Démarrage du serveur de développement Marketplace..."
echo ""

cd /home/dblmoriba/Pictures/Front/marketplace-frontend

# Vérifier si node_modules existe
if not test -d node_modules
    echo "📦 Installation des dépendances..."
    npm install
end

echo "✅ Lancement de Vite..."
echo "📍 L'application sera disponible sur: http://localhost:5173"
echo ""

/usr/bin/node node_modules/vite/bin/vite.js
