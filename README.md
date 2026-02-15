# 🛍️ Marketplace Frontend - React

Application frontend React pour la plateforme Marketplace, connectée à un backend Django.

## 🎨 Design

Le design utilise un dégradé **violet-rose** (purple-pink) moderne avec :
- **Couleurs primaires** : Violet (#a855f7 - #9333ea)
- **Couleurs secondaires** : Rose (#d946ef - #c026d3)
- **Style** : Design moderne avec cartes, ombres et transitions fluides
- **Responsive** : Compatible mobile, tablette et desktop

## 🚀 Technologies utilisées

- **React 18** - Framework UI
- **Vite** - Build tool rapide
- **Tailwind CSS** - Framework CSS utility-first
- **React Router** - Routing
- **Axios** - Requêtes HTTP
- **React Query** - Gestion du state serveur
- **Zustand** - State management
- **Lucide React** - Icônes modernes
- **React Hook Form** - Gestion des formulaires

## 📁 Structure du projet

```
src/
├── components/
│   ├── common/          # Composants réutilisables (Button, Input, Modal)
│   ├── layout/          # Header, Footer
│   ├── auth/            # Composants d'authentification
│   ├── marketplace/     # ItemCard, Filters, etc.
│   ├── shop/            # Composants de boutique
│   └── profile/         # Composants de profil
├── pages/
│   ├── auth/            # LoginPage, RegisterPage
│   ├── marketplace/     # MarketplacePage, ItemDetailsPage
│   ├── shop/            # ShopPage, CreateShopPage
│   ├── profile/         # ProfilePage, OrdersPage
│   └── checkout/        # CheckoutPage
├── services/            # Services API (auth, items, orders)
├── context/             # Context API (Auth, Cart)
├── hooks/               # Custom hooks
├── utils/               # Fonctions utilitaires
├── config/              # Configuration (API endpoints)
└── assets/              # Images, icons, styles
```

## 🔧 Installation et démarrage

### 1. Prérequis

- Node.js 18+ et npm
- Backend Django fonctionnel sur `http://localhost:8000`

### 2. Installation

```bash
cd marketplace-frontend
npm install
```

### 3. Configuration

Le fichier `.env` est déjà configuré avec :

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Marketplace
```

### 4. Démarrage

```bash
# Mode développement
npm run dev

# Build de production
npm run build

# Preview du build
npm run preview
```

L'application sera disponible sur `http://localhost:5173`

## 🔑 Fonctionnalités principales

### ✅ Authentification
- [x] Connexion / Inscription
- [x] Gestion des tokens JWT
- [x] Auto-refresh des tokens
- [x] Protection des routes
- [x] Social login (Google, Facebook)

### 🛒 Marketplace
- [x] Liste des articles avec filtres
- [x] Recherche avancée
- [x] Détails d'un article
- [x] Système de favoris
- [x] Panier d'achats
- [x] Système d'offres

### 🏪 Boutique
- [ ] Création de boutique
- [ ] Gestion des collections
- [ ] Analytics de vente
- [ ] Personnalisation du thème

### 👤 Profil utilisateur
- [ ] Gestion du profil
- [ ] Historique des commandes
- [ ] Mes articles en vente
- [ ] Wallet et transactions
- [ ] Adresses de livraison

### 💳 Paiement
- [ ] Checkout sécurisé
- [ ] Système d'escrow
- [ ] Gestion de wallet
- [ ] Historique des transactions

## 🎨 Composants disponibles

### Button
```jsx
import { Button } from './components/common/Button';

<Button variant="primary" size="md" onClick={handleClick}>
  Cliquez ici
</Button>
```

**Variants** : `primary`, `secondary`, `outline`, `danger`, `ghost`
**Sizes** : `sm`, `md`, `lg`

### Input
```jsx
import { Input } from './components/common/Input';
import { Mail } from 'lucide-react';

<Input 
  label="Email" 
  type="email" 
  icon={Mail}
  error={errors.email}
/>
```

### Modal
```jsx
import { Modal } from './components/common/Modal';

<Modal isOpen={isOpen} onClose={handleClose} title="Titre">
  Contenu du modal
</Modal>
```

### ItemCard
```jsx
import { ItemCard } from './components/marketplace/ItemCard';

<ItemCard 
  item={item} 
  onClick={() => navigate(`/item/${item.id}`)}
  onFavorite={handleFavorite}
/>
```

## 🔌 Services API

### Auth Service
```javascript
import { authService } from './services/auth.service';

// Connexion
await authService.login({ email, password });

// Inscription
await authService.register(userData);

// Déconnexion
await authService.logout();
```

### Item Service
```javascript
import { itemService } from './services/item.service';

// Obtenir les articles
const items = await itemService.getItems({ category: 'electronics' });

// Créer un article
await itemService.createItem(formData);

// Rechercher
const results = await itemService.searchItems('iPhone');
```

### Order Service
```javascript
import { orderService } from './services/order.service';

// Créer une commande
await orderService.createOrder(orderData);

// Faire une offre
await orderService.makeOffer({ item_id, offered_price, message });
```

## 🎯 Prochaines étapes

### À développer
1. **Pages manquantes**
   - RegisterPage
   - MarketplacePage
   - ItemDetailsPage
   - ProfilePage
   - ShopPage
   - CheckoutPage

2. **Fonctionnalités**
   - Upload d'images
   - Chat en temps réel
   - Notifications push
   - Système de reviews
   - Filtres avancés
   - Géolocalisation

3. **Optimisations**
   - Lazy loading des images
   - Pagination infinie
   - Cache des données
   - PWA support
   - SEO optimization

## 🐛 Debugging

### Backend non accessible
Vérifiez que Django tourne sur `http://localhost:8000` et que CORS est configuré.

### Erreurs de token
Supprimez le localStorage : `localStorage.clear()` dans la console.

### Styles Tailwind non appliqués
Vérifiez que `tailwind.config.js` et `postcss.config.js` sont corrects.

## 📚 Ressources

- [Documentation React](https://react.dev)
- [Documentation Vite](https://vitejs.dev)
- [Documentation Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

## 👨‍💻 Développement

Pour contribuer au projet :

1. Créez une branche : `git checkout -b feature/ma-fonctionnalite`
2. Committez vos changements : `git commit -m 'Ajout de ma fonctionnalité'`
3. Pushez la branche : `git push origin feature/ma-fonctionnalite`
4. Créez une Pull Request

## 📝 License

MIT License
