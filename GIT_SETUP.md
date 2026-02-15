# Git Setup - Marketplace Frontend

## Initialiser Git

```bash
cd /home/dblmoriba/Pictures/Front/marketplace-frontend

# Initialiser le dépôt
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "🎉 Initial commit - Marketplace Frontend React setup

- Configure Vite + React 19
- Setup Tailwind CSS avec thème violet-rose
- Create API services (auth, items, orders)
- Setup Context API (Auth, Cart)
- Create reusable components (Button, Input, Modal, ItemCard)
- Create layout (Header, Footer)
- Create HomePage and LoginPage
- Complete documentation
"
```

## .gitignore

Le fichier `.gitignore` devrait contenir :

```gitignore
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Production
dist/
build/

# Misc
.DS_Store
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Logs
logs/
*.log
```

## Connecter à GitHub

```bash
# Créer un repo sur GitHub, puis :
git remote add origin https://github.com/VOTRE_USERNAME/marketplace-frontend.git
git branch -M main
git push -u origin main
```

## Branches recommandées

```bash
# Branche principale
main (ou master)

# Branches de développement
development
feature/register-page
feature/marketplace-page
feature/cart
feature/checkout
fix/bug-name
```

## Workflow Git recommandé

```bash
# Créer une nouvelle branche pour une feature
git checkout -b feature/register-page

# Travailler et committer
git add .
git commit -m "✨ Add RegisterPage with validation"

# Retourner à main et merger
git checkout main
git merge feature/register-page

# Supprimer la branche
git branch -d feature/register-page
```

## Conventions de commit

```
✨ feat: Nouvelle fonctionnalité
🐛 fix: Correction de bug
📝 docs: Documentation
💄 style: Changements de style (CSS)
♻️ refactor: Refactoring du code
⚡ perf: Amélioration de performance
✅ test: Ajout de tests
🔧 chore: Tâches de maintenance

Exemples:
git commit -m "✨ feat: Add RegisterPage component"
git commit -m "🐛 fix: Resolve login token refresh issue"
git commit -m "💄 style: Update ItemCard hover effect"
git commit -m "📝 docs: Add API documentation"
```
