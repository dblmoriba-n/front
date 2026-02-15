# 🏗️ Architecture du Projet Marketplace Frontend

## 📊 Diagramme de l'architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         UTILISATEUR                              │
│                    (Navigateur Web)                              │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                    REACT APPLICATION                             │
│                   (http://localhost:5173)                        │
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    LAYOUT LAYER                         │    │
│  │  ┌──────────────────────────────────────────────┐     │    │
│  │  │  Header (Navigation, Search, Cart, Profile)  │     │    │
│  │  └──────────────────────────────────────────────┘     │    │
│  │  ┌──────────────────────────────────────────────┐     │    │
│  │  │              PAGES (Routes)                   │     │    │
│  │  │  • HomePage                                   │     │    │
│  │  │  • LoginPage / RegisterPage                  │     │    │
│  │  │  • MarketplacePage                           │     │    │
│  │  │  • ItemDetailsPage                           │     │    │
│  │  │  • CartPage / CheckoutPage                   │     │    │
│  │  │  • ProfilePage / ShopPage                    │     │    │
│  │  └──────────────────────────────────────────────┘     │    │
│  │  ┌──────────────────────────────────────────────┐     │    │
│  │  │  Footer (Links, Social, Copyright)           │     │    │
│  │  └──────────────────────────────────────────────┘     │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                 COMPONENTS LAYER                        │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐ │    │
│  │  │   Common     │  │ Marketplace  │  │    Shop     │ │    │
│  │  │  • Button    │  │  • ItemCard  │  │  • ShopCard │ │    │
│  │  │  • Input     │  │  • Filters   │  │  • Analytics│ │    │
│  │  │  • Modal     │  │  • Search    │  └─────────────┘ │    │
│  │  └──────────────┘  └──────────────┘                    │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                  CONTEXT LAYER                          │    │
│  │  ┌──────────────────┐      ┌──────────────────┐       │    │
│  │  │   AuthContext    │      │   CartContext    │       │    │
│  │  │  • user          │      │  • cartItems     │       │    │
│  │  │  • login()       │      │  • addToCart()   │       │    │
│  │  │  • logout()      │      │  • getTotal()    │       │    │
│  │  └──────────────────┘      └──────────────────┘       │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                  SERVICES LAYER                         │    │
│  │  ┌────────────────────────────────────────────────┐   │    │
│  │  │  API Client (Axios + Interceptors)             │   │    │
│  │  │  • Auto JWT token in headers                   │   │    │
│  │  │  • Auto token refresh                          │   │    │
│  │  │  • Error handling                              │   │    │
│  │  └────────────────────────────────────────────────┘   │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌───────────┐  │    │
│  │  │ authService  │  │ itemService  │  │orderService│  │    │
│  │  │ • login()    │  │ • getItems() │  │• create()  │  │    │
│  │  │ • register() │  │ • search()   │  │• getOrders│  │    │
│  │  │ • logout()   │  │ • create()   │  │• makeOffer│  │    │
│  │  └──────────────┘  └──────────────┘  └───────────┘  │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                   │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTP Requests (axios)
                           │ Headers: Authorization: Bearer <token>
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DJANGO BACKEND API                            │
│                   (http://localhost:8000/api)                    │
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    API ENDPOINTS                        │    │
│  │                                                          │    │
│  │  Authentication (JWT)                                   │    │
│  │  • POST /accounts/login/                                │    │
│  │  • POST /accounts/register/                             │    │
│  │  • POST /accounts/token/refresh/                        │    │
│  │                                                          │    │
│  │  Market                                                  │    │
│  │  • GET/POST /market/items/                              │    │
│  │  • GET /market/items/:id/                               │    │
│  │  • GET /market/categories/                              │    │
│  │  • GET /market/search/                                  │    │
│  │                                                          │    │
│  │  Orders                                                  │    │
│  │  • GET/POST /market/orders/                             │    │
│  │  • POST /market/offers/                                 │    │
│  │                                                          │    │
│  │  Shop                                                    │    │
│  │  • GET/POST /shop/shops/                                │    │
│  │  • GET /shop/analytics/                                 │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                   │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                       DATABASE (PostgreSQL)                      │
│  • Users, Items, Orders, Shops, Reviews, etc.                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flux de données - Exemple : Login

```
1. User entre email/password
           │
           ▼
2. LoginPage → handleSubmit()
           │
           ▼
3. useAuth() → login(credentials)
           │
           ▼
4. AuthContext → authService.login()
           │
           ▼
5. authService → apiClient.post('/accounts/login/')
           │
           ▼
6. Axios interceptor → Add headers, send request
           │
           ▼
7. Django Backend → Validate & return JWT tokens
           │
           ▼
8. authService → Store tokens in localStorage
           │
           ▼
9. AuthContext → Update user state
           │
           ▼
10. LoginPage → Redirect to homepage
           │
           ▼
11. Header → Show user profile (re-render)
```

---

## 🔄 Flux de données - Exemple : Ajouter au panier

```
1. User clicks "Add to Cart" on ItemCard
           │
           ▼
2. ItemCard → onAddToCart(item)
           │
           ▼
3. useCart() → addToCart(item, quantity)
           │
           ▼
4. CartContext → Update cartItems state
           │
           ▼
5. CartContext → Save to localStorage
           │
           ▼
6. Header → Cart icon updates (shows new count)
           │
           ▼
7. CartPage → Re-renders with new items
```

---

## 🔄 Flux de données - Exemple : Afficher les items

```
1. User navigates to /marketplace
           │
           ▼
2. MarketplacePage → useEffect() on mount
           │
           ▼
3. itemService.getItems({ filters })
           │
           ▼
4. apiClient.get('/market/items/')
           │
           ▼
5. Axios interceptor → Add JWT token to headers
           │
           ▼
6. Django Backend → Return items list
           │
           ▼
7. MarketplacePage → setItems(data)
           │
           ▼
8. Map over items → Render ItemCard for each
           │
           ▼
9. User sees grid of items
```

---

## 📦 Structure des dossiers expliquée

```
marketplace-frontend/
│
├── public/                    # Fichiers statiques (favicon, etc.)
│
├── src/
│   ├── components/            # Composants React réutilisables
│   │   ├── common/           # Composants génériques (Button, Input, Modal)
│   │   ├── layout/           # Layout (Header, Footer, Sidebar)
│   │   ├── auth/             # Composants d'authentification
│   │   ├── marketplace/      # Composants marketplace (ItemCard, Filters)
│   │   ├── shop/             # Composants shop
│   │   └── profile/          # Composants profil
│   │
│   ├── pages/                 # Pages principales (routes)
│   │   ├── HomePage.jsx      # Page d'accueil
│   │   ├── auth/             # Pages auth (Login, Register)
│   │   ├── marketplace/      # Pages marketplace
│   │   ├── shop/             # Pages shop
│   │   ├── profile/          # Pages profil
│   │   └── checkout/         # Pages checkout
│   │
│   ├── services/              # Services pour API calls
│   │   ├── api.js            # Client Axios configuré
│   │   ├── auth.service.js   # Service authentification
│   │   ├── item.service.js   # Service items
│   │   └── order.service.js  # Service commandes
│   │
│   ├── context/               # React Context API
│   │   ├── AuthContext.jsx   # State global auth
│   │   └── CartContext.jsx   # State global panier
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useDebounce.js    # Hook pour debounce search
│   │   └── useLocalStorage.js # Hook pour localStorage
│   │
│   ├── utils/                 # Fonctions utilitaires
│   │   ├── formatPrice.js    # Formater les prix
│   │   └── validators.js     # Validation de formulaires
│   │
│   ├── config/                # Configuration
│   │   └── api.config.js     # URLs et endpoints API
│   │
│   ├── assets/                # Assets (images, icons)
│   │   ├── images/           # Images
│   │   └── icons/            # Icons personnalisés
│   │
│   ├── App.jsx                # Composant principal + routes
│   ├── main.jsx               # Point d'entrée React
│   └── index.css              # Styles globaux + Tailwind
│
├── .env                       # Variables d'environnement
├── tailwind.config.js         # Config Tailwind CSS
├── vite.config.js             # Config Vite
├── package.json               # Dépendances npm
└── README.md                  # Documentation
```

---

## 🎯 Principe de séparation des responsabilités

### 1. **Components** (Présentation)
- Affichent l'UI
- Reçoivent des props
- Émettent des events
- **Ne font PAS** d'appels API directs

### 2. **Pages** (Conteneurs)
- Combinent plusieurs composants
- Gèrent la logique de la page
- Appellent les services
- Passent les données aux composants

### 3. **Services** (Logique métier)
- Appellent l'API backend
- Transforment les données
- Gèrent les erreurs
- **Indépendants** de React

### 4. **Context** (State global)
- Partagent l'état entre composants
- Évitent le "prop drilling"
- Utilisés pour : Auth, Cart, Theme, etc.

---

## 🔐 Système d'authentification

```
┌──────────────────────────────────────────────┐
│  User Login                                   │
│  email: user@example.com                     │
│  password: ••••••••                           │
└─────────────────┬────────────────────────────┘
                  │
                  ▼
┌──────────────────────────────────────────────┐
│  authService.login()                          │
│  POST /accounts/login/                        │
└─────────────────┬────────────────────────────┘
                  │
                  ▼
┌──────────────────────────────────────────────┐
│  Django Returns:                              │
│  {                                            │
│    access: "eyJ0eXAiOiJKV1QiLCJhbGc...",     │
│    refresh: "eyJ0eXAiOiJKV1QiLCJhbGc...",    │
│    user: { id, username, email, role }       │
│  }                                            │
└─────────────────┬────────────────────────────┘
                  │
                  ▼
┌──────────────────────────────────────────────┐
│  Store in localStorage:                       │
│  • access_token                               │
│  • refresh_token                              │
│  • user                                       │
└─────────────────┬────────────────────────────┘
                  │
                  ▼
┌──────────────────────────────────────────────┐
│  AuthContext updates:                         │
│  • user state                                 │
│  • isAuthenticated = true                     │
└─────────────────┬────────────────────────────┘
                  │
                  ▼
┌──────────────────────────────────────────────┐
│  All future API requests include:             │
│  Authorization: Bearer <access_token>         │
└──────────────────────────────────────────────┘
```

### Refresh automatique du token

```
API Request → 401 Unauthorized
      │
      ▼
Interceptor détecte l'erreur
      │
      ▼
POST /accounts/token/refresh/
{ refresh: <refresh_token> }
      │
      ▼
Receive new access_token
      │
      ▼
Update localStorage
      │
      ▼
Retry original request
```

---

## 🛒 Système de panier

```
┌──────────────────────────────────────────────┐
│  CartContext State:                           │
│  {                                            │
│    cartItems: [                               │
│      { id, name, price, quantity, image },   │
│      { id, name, price, quantity, image },   │
│    ]                                          │
│  }                                            │
└─────────────────┬────────────────────────────┘
                  │
                  ├── addToCart()
                  ├── removeFromCart()
                  ├── updateQuantity()
                  ├── clearCart()
                  ├── getTotal()
                  └── getItemCount()
                  │
                  ▼
┌──────────────────────────────────────────────┐
│  Synchronized with localStorage              │
│  Key: "cart"                                  │
└──────────────────────────────────────────────┘
```

---

## 📱 Responsive Design (Tailwind)

```
Mobile First Approach:

• Default (mobile)    → no prefix
• Tablet (768px+)     → md:
• Desktop (1024px+)   → lg:
• Large (1280px+)     → xl:

Example:
<div className="
  grid 
  grid-cols-1           ← 1 colonne sur mobile
  md:grid-cols-2        ← 2 colonnes sur tablette
  lg:grid-cols-4        ← 4 colonnes sur desktop
">
```

---

## 🎨 Design System (Couleurs)

```
Primary (Violet):
  50:  #faf5ff  ← Très clair
 100:  #f3e8ff
 200:  #e9d5ff
 300:  #d8b4fe
 400:  #c084fc
 500:  #a855f7  ← Base
 600:  #9333ea  ← Main
 700:  #7e22ce  ← Foncé
 800:  #6b21a8
 900:  #581c87  ← Très foncé

Secondary (Rose):
 500:  #d946ef  ← Base
 600:  #c026d3  ← Main

Utilisation:
• bg-primary-600      → Fond violet
• text-secondary-600  → Texte rose
• hover:bg-primary-700 → Hover plus foncé
```

---

Voilà ! Vous avez maintenant une **vue complète de l'architecture** du projet ! 🎯
