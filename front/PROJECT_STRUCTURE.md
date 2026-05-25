# 📁 Structure du Projet React Template

## 🎯 Vue d'ensemble

Ce projet est une application React complète avec authentification multi-rôles, gestion de panier, et interfaces admin/manager/utilisateur.

---

## 📂 Structure des Dossiers

```
src/
├── components/          # Composants réutilisables
├── contexts/           # Contextes React (Auth, Cart)
├── hooks/              # Hooks personnalisés
├── layouts/            # Layouts de page (User, BackOffice)
├── lib/                # Utilitaires
├── pages/              # Pages de l'application
│   ├── admin/         # Pages Super Admin
│   ├── backoffice/    # Pages Manager/Admin
│   ├── frontoffice/   # Pages publiques
│   └── user/          # Pages utilisateur
└── services/          # Services API
```

---

## 🔑 Rôles et Accès

### 1. **SUPER_ADMIN** (Super Administrateur)
- **Route**: `/admin/*`
- **Accès**: Gestion complète du système
- **Pages**:
  - `AdminDashboard.tsx` - Tableau de bord admin
  - `AdminUsers.tsx` - Gestion des utilisateurs
  - `AdminProducts.tsx` - Gestion des produits
  - `AdminOrders.tsx` - Gestion des commandes
  - `AdminCategories.tsx` - Gestion des catégories
  - `AdminSuppliers.tsx` - Gestion des fournisseurs

### 2. **ADMIN** (Manager)
- **Route**: `/backoffice/*`
- **Accès**: Gestion des commandes et clients
- **Pages**:
  - `Dashboard.tsx` - Tableau de bord manager
  - `ManagerOrders.tsx` - **Approuver/Rejeter les commandes**
  - `Clients.tsx` - Gestion des clients
  - `Settings.tsx` - Paramètres

### 3. **USER** (Utilisateur)
- **Route**: `/user/*`
- **Accès**: Shopping et gestion de compte
- **Pages**:
  - `UserDashboard.tsx` - Tableau de bord utilisateur
  - `UserProducts.tsx` - Catalogue produits
  - `UserCart.tsx` - Panier avec code promo
  - `UserCheckout.tsx` - Processus de commande
  - `UserOrders.tsx` - Historique des commandes
  - `UserProfile.tsx` - Profil et paramètres

---

## 🏠 Pages Publiques (Frontoffice)

### `LandingPage.tsx`
**Description**: Page d'accueil avec catalogue produits
**Fonctionnalités**:
- ✅ Navbar gris foncé (bg-gray-800)
- ✅ Modals de connexion/inscription (popup)
- ✅ Catalogue de produits avec filtres
- ✅ Panier rapide (modal)
- ✅ Animations framer-motion
- ✅ Responsive design

**Comptes de démonstration**:
```
👤 user@example.com / user123
🔧 manager@example.com / manager123
👑 admin@example.com / admin123
```

---

## 🎨 Composants Principaux

### `LoginModal.tsx`
**Description**: Modal de connexion (popup)
**Fonctionnalités**:
- Validation email/password
- Toggle show/hide password
- Redirection automatique selon le rôle
- Boutons sociaux (Google, GitHub)
- Lien vers inscription

### `RegisterModal.tsx`
**Description**: Modal d'inscription (popup)
**Fonctionnalités**:
- Validation complète (nom, email, password, confirmation)
- Checkbox conditions d'utilisation
- Redirection automatique après inscription
- Boutons sociaux

### `ConfirmDialog.tsx`
**Description**: Dialog de confirmation
**Props**:
- `variant`: "danger" | "warning" | "info"
- `title`, `message`, `confirmText`, `cancelText`

### `Modal.tsx`
**Description**: Modal réutilisable
**Props**:
- `size`: "sm" | "md" | "lg" | "xl"
- `showCloseButton`: boolean

---

## 🎭 Layouts

### `UserLayout.tsx`
**Description**: Layout pour les pages utilisateur
**Fonctionnalités**:
- ✅ Sidebar collapsible (ouvrir/fermer)
- ✅ Navbar gris foncé (bg-gray-800)
- ✅ Navigation responsive
- ✅ Icône panier avec badge
- ✅ Menu mobile avec overlay

### `BackOfficeLayout.tsx`
**Description**: Layout pour les pages manager/admin
**Fonctionnalités**:
- ✅ Sidebar collapsible
- ✅ Navbar gris foncé
- ✅ Badge de notifications
- ✅ Différenciation Super Admin / Manager

---

## 🛒 Contextes

### `AuthContext.tsx`
**Description**: Gestion de l'authentification
**Fonctions**:
- `login(email, password)` - Connexion
- `register(name, email, password)` - Inscription
- `logout()` - Déconnexion
- `updateUser(updates)` - Mise à jour profil

**État**:
```typescript
{
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}
```

### `CartContext.tsx`
**Description**: Gestion du panier
**Fonctions**:
- `addToCart(product)` - Ajouter au panier
- `removeFromCart(id)` - Retirer du panier
- `updateQuantity(id, quantity)` - Modifier quantité
- `clearCart()` - Vider le panier

---

## 🎨 Design System

### Couleurs
- **Primary**: Blue-600 → Purple-600 (gradient)
- **Navbar**: Gray-800 (gris foncé)
- **Sidebar**: Gray-800
- **Background**: Gray-50
- **Text**: Gray-900

### Composants UI
- **Boutons**: `rounded-xl`, gradients, hover effects
- **Cards**: `rounded-2xl`, shadow-sm → shadow-xl
- **Inputs**: `rounded-xl`, focus:ring-2
- **Modals**: backdrop-blur, animations

### Animations
- **Fade-in**: 0.2s ease-out
- **Scale-in**: 0.3s ease-out
- **Slide-in**: 0.3s ease-out
- **Transitions**: all 300ms

---

## 🔐 Protection des Routes

### `ProtectedRoute.tsx`
**Description**: HOC pour protéger les routes
**Props**:
- `allowedRoles`: Array<UserRole>
- `requireAuth`: boolean

**Comportement**:
- Redirige vers `/` si non authentifié
- Redirige vers dashboard approprié si rôle incorrect

---

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Comportements
- **Navbar**: Hamburger menu sur mobile
- **Sidebar**: Overlay sur mobile, collapsible sur desktop
- **Grilles**: 1 col (mobile) → 2 cols (tablet) → 4 cols (desktop)

---

## 🚀 Fonctionnalités Clés

### ✅ Authentification
- Login/Register via modals (popup)
- Multi-rôles (USER, ADMIN, SUPER_ADMIN)
- Redirection automatique selon rôle
- Persistance localStorage

### ✅ Gestion Commandes (Manager)
- Liste simple en tableau
- Filtres par statut
- Recherche par ID/client/email
- **Approuver** ou **Rejeter** avec raison
- Modal détails commande

### ✅ Shopping (User)
- Catalogue avec filtres et tri
- Panier avec code promo (SALE10)
- Checkout en 3 étapes
- Historique commandes
- Profil avec onglets

### ✅ UI/UX
- Sidebar collapsible
- Modals animés
- Toast notifications
- Loading states
- Error handling

---

## 🛠️ Technologies

- **React 18** + TypeScript
- **React Router** v6
- **Tailwind CSS** v3
- **Framer Motion** (animations)
- **Vite** (build tool)

---

## 📝 Conventions de Code

### Nommage
- **Composants**: PascalCase (`UserDashboard.tsx`)
- **Hooks**: camelCase avec préfixe `use` (`useAuth`)
- **Contextes**: PascalCase avec suffixe `Context` (`AuthContext`)
- **Types**: PascalCase (`User`, `Order`)

### Structure Composant
```typescript
// 1. Imports
import { useState } from "react"

// 2. Types/Interfaces
interface Props { ... }

// 3. Composant
export function MyComponent({ props }: Props) {
  // 4. Hooks
  const [state, setState] = useState()
  
  // 5. Handlers
  const handleClick = () => { ... }
  
  // 6. Render
  return (...)
}
```

---

## 🎯 Points d'Entrée

### Développement
```bash
npm run dev
```

### Production
```bash
npm run build
npm run preview
```

### Routes Principales
- `/` - Landing page
- `/user/dashboard` - Dashboard utilisateur
- `/backoffice/dashboard` - Dashboard manager
- `/admin/dashboard` - Dashboard super admin

---

## 📊 État du Projet

### ✅ Complété
- [x] Authentification multi-rôles
- [x] Modals Login/Register
- [x] Sidebar collapsible
- [x] Interface Manager (approuver/rejeter commandes)
- [x] Pages User complètes
- [x] Navbar gris foncé
- [x] Animations framer-motion
- [x] Responsive design

### 🔄 À Améliorer
- [ ] Intégration API backend
- [ ] Tests unitaires
- [ ] Optimisation bundle size
- [ ] PWA support
- [ ] Internationalisation (i18n)

---

## 📞 Support

Pour toute question sur la structure du projet, consultez ce fichier ou les commentaires dans le code.

**Dernière mise à jour**: 2024
