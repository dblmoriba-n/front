# Architecture des Mocks - AnyMarket Frontend

## 📁 Structure

```
src/mocks/
├── index.js              # Point d'entrée principal - Helpers et exports
├── data/
│   ├── users.mock.js     # User, UserAddress, SellerProfile, Wallet
│   ├── items.mock.js     # Item, ItemImage, ItemCategory
│   ├── orders.mock.js    # Order, OrderItem, Delivery, Offer
│   └── reviews.mock.js   # Review, ReviewImage
```

## ✅ Conforme à l'ERD

Toutes les données mock respectent **strictement** l'Entity Relationship Diagram (ERD) du backend Django :

- **User** : id (uuid), username, email, phone_number, role, is_verified, avatar, etc.
- **Item** : id (uuid), user_id (FK), category_id (FK), name, slug, price, condition, status, metadata, etc.
- **Order** : id (uuid), user_id (FK), total_price, status, escrow_status
- **ItemCategory** : id (uuid), parent_id (FK), name, slug, icon
- Et tous les autres selon l'ERD

## 🔄 Basculer entre Mock et API Réelle

### Option 1 : Variable globale (Actuelle)

Dans `src/mocks/index.js` :
```javascript
export const USE_MOCK_DATA = true; // false pour utiliser l'API réelle
```

### Option 2 : Utilisation dans les services

```javascript
// src/services/item.service.js
import { USE_MOCK_DATA, getItemsWithImages } from '../mocks';

export const itemService = {
  async getAll() {
    if (USE_MOCK_DATA) {
      return getItemsWithImages();
    }
    // Appel API réel
    const response = await api.get('/api/items/');
    return response.data;
  },
};
```

## 📖 Helpers Disponibles

### `getItemsWithImages()`
Retourne tous les items avec leurs images et informations enrichies :
```javascript
import { getItemsWithImages } from '../mocks';

const items = getItemsWithImages();
// Retourne: [{ id, name, price, displayPrice, images: [{image}], seller_rating, location, views, ... }]
```

### `getItemsByCategory(categorySlug)`
Filtre les items par catégorie :
```javascript
import { getItemsByCategory } from '../mocks';

const electronicsItems = getItemsByCategory('electronics');
```

### `getItemById(itemId)`
Récupère un item avec toutes ses relations (seller, seller_profile, images) :
```javascript
import { getItemById } from '../mocks';

const item = getItemById('1');
// Retourne: { ...item, seller: {...}, seller_profile: {...}, images: [...] }
```

### `getOrdersWithDetails(userId)`
Récupère les commandes d'un utilisateur avec items et livraison :
```javascript
import { getOrdersWithDetails } from '../mocks';

const orders = getOrdersWithDetails('2');
// Retourne: [{ ...order, items: [{...orderItem, item: {...}}], delivery: {...} }]
```

### `getCategoriesWithCount()`
Retourne les catégories avec le nombre d'items :
```javascript
import { getCategoriesWithCount } from '../mocks';

const categories = getCategoriesWithCount();
// Retourne: [{ id, name, slug, icon, count: 5 }]
```

## 🔀 Migration vers API Backend

### Étape 1 : Créer les services API

```javascript
// src/services/item.service.js
import { api } from './api';
import { USE_MOCK_DATA, getItemsWithImages, getItemById } from '../mocks';

export const itemService = {
  async getAll() {
    if (USE_MOCK_DATA) return getItemsWithImages();
    
    const response = await api.get('/api/items/');
    return response.data;
  },

  async getById(id) {
    if (USE_MOCK_DATA) return getItemById(id);
    
    const response = await api.get(`/api/items/${id}/`);
    return response.data;
  },
};
```

### Étape 2 : Mettre à jour les pages

```javascript
// Avant (Mock direct)
import { getItemsWithImages } from '../mocks';
const items = getItemsWithImages();

// Après (Via service)
import { itemService } from '../services/item.service';
const items = await itemService.getAll();
```

### Étape 3 : Désactiver les mocks

```javascript
// src/mocks/index.js
export const USE_MOCK_DATA = false; // ✅ Bascule vers l'API
```

## 📊 Données Disponibles

### Users
- 2 utilisateurs : 1 vendeur + 1 acheteur
- Profils complets avec avatar, téléphone, etc.
- 1 seller profile avec bio, shop_name, rating

### Items
- 8 items (iPhone, MacBook, Samsung, AirPods, PS5, Jordan, iPad, Apple Watch)
- Toutes les catégories : Electronics, Fashion, Home, Vehicles
- Images Unsplash réelles
- Prix en FCFA

### Orders
- 3 commandes pour l'acheteur test
- Statuts : delivered, in_transit, processing
- Avec tracking et livraison

## 🎯 Avantages de cette Architecture

✅ **Séparation claire** : Mocks isolés du code métier
✅ **Conforme à l'ERD** : Structure identique au backend
✅ **Migration facile** : Un flag pour basculer
✅ **Type-safe** : Structure cohérente
✅ **Helpers puissants** : Relations automatiques
✅ **Maintenance simple** : Un seul endroit à modifier

## 🚀 Utilisation dans les Pages

### HomePage
```javascript
import { getItemsWithImages, getCategoriesWithCount } from '../mocks';

const items = getItemsWithImages().slice(0, 6);
const categories = getCategoriesWithCount();
```

### MarketplacePage
```javascript
import { getItemsWithImages } from '../mocks';

const allItems = getItemsWithImages();
```

### CategoryPage
```javascript
import { getItemsByCategory, mockCategories } from '../mocks';

const items = getItemsByCategory(categorySlug);
const categoryInfo = mockCategories.find(c => c.slug === categorySlug);
```

### ItemDetailPage
```javascript
import { getItemById } from '../mocks';

const item = getItemById(id);
// item.seller, item.seller_profile, item.images déjà joints
```

### OrdersPage
```javascript
import { getOrdersWithDetails } from '../mocks';

const orders = getOrdersWithDetails(user.id);
// orders[0].items[0].item déjà joint
```

## 📝 Notes

- **UUID** : Les IDs utilisent des strings simples ('1', '2') pour le mock, mais la structure est prête pour les UUIDs
- **Prix** : Stockés en nombre (650000) + helper displayPrice pour l'affichage
- **Relations** : Toutes les FK sont respectées (user_id, category_id, item_id, etc.)
- **Metadata** : Structure JSON utilisée comme dans l'ERD

---

**Pour passer en production** : Mettre `USE_MOCK_DATA = false` et implémenter les services API ! 🚀
