/**
 * LandingPage.tsx
 * 
 * Page d'accueil publique de l'application e-commerce.
 * 
 * FONCTIONNALITÉS:
 * - Affichage de la liste des produits avec images et détails
 * - Système de filtrage par catégorie et recherche
 * - Tri des produits (prix, nom, popularité)
 * - Ajout au panier avec animations
 * - Panier rapide en modal
 * - Modals de connexion/inscription
 * - Newsletter
 * - Footer avec liens utiles
 * 
 * COMPOSANTS INTERNES:
 * - Toast: Notifications temporaires
 * - CartIcon: Icône panier avec compteur
 * - Navbar: Navigation principale avec menu mobile
 * - Filters: Filtres de catégories et tri
 * - ProductCard: Carte produit avec détails et actions
 * - SkeletonCard: Placeholder pendant le chargement
 * - QuickCartModal: Panier rapide en popup
 * 
 * INTÉGRATIONS:
 * - API externe (fakestoreapi.com) avec fallback sur données locales
 * - CartContext pour la gestion du panier
 * - LoginModal et RegisterModal pour l'authentification
 * 
 * @author Votre équipe
 * @version 1.0.0
 */

import { useState, useEffect, useCallback, useMemo } from "react"
import { Link } from "react-router-dom"
import { CartProvider, useCart, type CartProduct } from "../../contexts/CartContext"
import { useAuth } from "../../contexts/AuthContext"
import { LoginModal } from "../../components/LoginModal"
import { RegisterModal } from "../../components/RegisterModal"

// ========== TYPES ==========
// Définition des types TypeScript pour la gestion des données

/** État du toast de notification */
interface ToastState { message: string; type: "success" | "error" | "info" }

/** Informations de notation d'un produit */
interface RatingInfo { rate: number; count: number }

/** Produit avec notation (extension de CartProduct) */
interface ProductWithRating extends CartProduct { rating?: RatingInfo }

// ========== LOCAL PRODUCTS ==========
// Produits de secours utilisés si l'API externe échoue
const localProducts: ProductWithRating[] = [
  { id: 1, title: "Smartphone Pro Max", price: 799.99, description: "Appareil photo 108MP, batterie 5000mAh et écran 120Hz.", image: "https://images.unsplash.com/photo-1592899677977-9e10cb588fbe?w=400&h=400&fit=crop", category: "électronique", rating: { rate: 4.5, count: 234 } },
  { id: 2, title: "Casque Audio Sans Fil Premium", price: 129.99, description: "Réduction de bruit active, 30h d'autonomie et son haute fidélité.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", category: "audio", rating: { rate: 4.8, count: 567 } },
  { id: 3, title: "Montre Connectée Sport", price: 249.99, description: "Suivez votre santé, activités sportives et notifications.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop", category: "accessoires", rating: { rate: 4.3, count: 189 } },
  { id: 4, title: "Enceinte Bluetooth Portable", price: 89.99, description: "Étanche IPX7, son puissant 360° et 20h d'autonomie.", image: "https://images.unsplash.com/photo-1589003077984-894e133ddfab?w=400&h=400&fit=crop", category: "audio", rating: { rate: 4.6, count: 432 } },
  { id: 5, title: "Sac à Dos Ordinateur", price: 59.99, description: "Résistant, spacieux pour 15.6 pouces, chargeur USB intégré.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop", category: "accessoires", rating: { rate: 4.4, count: 321 } },
  { id: 6, title: "Lampe de Bureau LED", price: 39.99, description: "Intensité réglable, port USB et 3 modes d'éclairage.", image: "https://images.unsplash.com/photo-1507473885765-e6b057f78284?w=400&h=400&fit=crop", category: "maison", rating: { rate: 4.2, count: 156 } },
  { id: 7, title: "Souris Gamer RGB", price: 49.99, description: "16000 DPI, 8 boutons programmables, éclairage RGB.", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop", category: "électronique", rating: { rate: 4.7, count: 289 } },
  { id: 8, title: "Clavier Mécanique", price: 89.99, description: "Switches RGB, anti-ghosting et repose-poignet inclus.", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop", category: "électronique", rating: { rate: 4.9, count: 456 } },
]

// ========== TOAST ==========
/**
 * Composant Toast - Notification temporaire
 * 
 * Affiche un message de notification qui disparaît automatiquement après 3 secondes.
 * Supporte 3 types: success (vert), error (rouge), info (bleu).
 * 
 * @param message - Texte à afficher
 * @param type - Type de notification (success/error/info)
 * @param onClose - Callback appelé à la fermeture
 */
function Toast({ message, type = "success", onClose }: { message: string; type?: string; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t) }, [onClose])
  
  // Configuration des couleurs selon le type de notification
  const colors: Record<string, string> = { success: "bg-green-500", error: "bg-red-500", info: "bg-blue-500" }
  
  // Icônes SVG pour chaque type de notification
  const icons: Record<string, string> = {
    success: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
    error: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
    info: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
  }
  return (
    <div className={`fixed bottom-4 right-4 ${colors[type] ?? "bg-green-500"} text-white px-6 py-3 rounded-xl shadow-2xl animate-slide-in z-50 max-w-sm`}>
      <div className="flex items-center gap-3">
        <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d={icons[type] ?? icons.success} clipRule="evenodd" />
        </svg>
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  )
}

// ========== CART ICON ==========
/**
 * Composant CartIcon - Icône du panier avec compteur
 * 
 * Affiche l'icône du panier avec:
 * - Badge rouge indiquant le nombre d'articles
 * - Animation bounce lors de l'ajout d'un article
 * - Tooltip au survol montrant le total et le nombre d'articles
 * 
 * @param onClick - Callback appelé au clic sur l'icône
 */
function CartIcon({ onClick }: { onClick: () => void }) {
  const { cart } = useCart()
  const [bounce, setBounce] = useState(false)
  
  // Animation bounce lors de l'ajout d'un article
  useEffect(() => {
    if (cart.totalItems > 0) { setBounce(true); const t = setTimeout(() => setBounce(false), 400); return () => clearTimeout(t) }
  }, [cart.totalItems])
  return (
    <button onClick={onClick} className="relative group text-white" aria-label="Panier">
      <svg className={`h-6 w-6 transition-transform ${bounce ? "scale-125" : "scale-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      {cart.totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">{cart.totalItems}</span>
      )}
      {cart.totalItems > 0 && (
        <div className="absolute right-0 top-8 w-48 bg-white text-gray-800 rounded-xl shadow-xl p-3 hidden group-hover:block z-20 border border-gray-100">
          <p className="text-sm font-bold text-blue-600">{(cart as any).totalPrice?.toFixed(2) ?? "0.00"} €</p>
          <p className="text-xs text-gray-500">{cart.totalItems} article(s)</p>
        </div>
      )}
    </button>
  )
}

// ========== NAVBAR ==========
function Navbar({
  onCartClick,
  onLoginClick,
  onRegisterClick,
}: {
  onCartClick: () => void
  onLoginClick: () => void
  onRegisterClick: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { cart } = useCart()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)

    window.addEventListener("scroll", fn)

    return () => window.removeEventListener("scroll", fn)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-900 shadow-xl"
          : "bg-gray-900/95 backdrop-blur"
      }`}
    >
      <div className="container mx-auto px-4 py-5">
        <div className="flex justify-between items-center">

          {/* LOGO */}
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Emino_shop
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8">

            {["Accueil", "Produits", "Promotions", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white hover:text-blue-400 transition-colors relative group font-medium"
                >
                  {item}

                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full" />
                </a>
              )
            )}

            <button
              onClick={onLoginClick}
              className="text-white hover:text-blue-400 font-medium transition-colors"
            >
              Connexion
            </button>

            <button
              onClick={onRegisterClick}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md"
            >
              S'inscrire
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {(cart as any).totalPrice > 0 && (
              <span className="hidden sm:block text-sm font-semibold text-white">
                {(cart as any).totalPrice?.toFixed(2)} €
              </span>
            )}

            <CartIcon onClick={onCartClick} />

            {/* MOBILE BUTTON */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    menuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 pb-4 border-t border-gray-700 space-y-4">

            {["Accueil", "Produits", "Promotions", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  onClick={() => setMenuOpen(false)}
                  className="block text-white hover:text-blue-400 font-medium transition-colors"
                >
                  {item}
                </a>
              )
            )}

            <button
              onClick={() => {
                onLoginClick()
                setMenuOpen(false)
              }}
              className="block w-full text-left text-white hover:text-blue-400 font-medium transition-colors"
            >
              Connexion
            </button>

            <button
              onClick={() => {
                onRegisterClick()
                setMenuOpen(false)
              }}
              className="block w-full px-5 py-2 bg-blue-600 text-white rounded-lg text-center font-medium hover:bg-blue-700 transition-colors"
            >
              S'inscrire
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

// ========== FILTERS ==========
function Filters({ categories, onFilterChange, onSortChange }: { categories: string[]; onFilterChange: (c: string) => void; onSortChange: (s: string) => void }) {
  const [selected, setSelected] = useState("")
  const handleCat = (cat: string) => { setSelected(cat); onFilterChange(cat) }
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => handleCat("")} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${selected === "" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>Tous</button>
        {categories.map((cat) => (
          <button key={cat} onClick={() => handleCat(cat)} className={`px-4 py-2 rounded-lg text-sm font-medium transition capitalize ${selected === cat ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{cat}</button>
        ))}
      </div>
      <select onChange={(e) => onSortChange(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
        <option value="">Trier par</option>
        <option value="price-asc">Prix croissant</option>
        <option value="price-desc">Prix décroissant</option>
        <option value="name-asc">Nom A-Z</option>
        <option value="name-desc">Nom Z-A</option>
      </select>
    </div>
  )
}

// ========== PRODUCT CARD ==========
function ProductCard({ product, onAddToCart, isLoading }: { product: ProductWithRating; onAddToCart: (p: ProductWithRating) => void; isLoading: boolean }) {
  const [hovered, setHovered] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const hasPromo = product.id % 2 === 0
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col relative"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {hasPromo && (
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">-20%</span>
        </div>
      )}
      <div className="h-52 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden flex items-center justify-center">
        {!imgLoaded && <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />}
        <img src={product.image} alt={product.title}
          className={`w-full h-full object-contain p-4 transition-transform duration-500 ${hovered ? "scale-110" : "scale-100"} ${imgLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImgLoaded(true)}
          onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/300?text=Image"; setImgLoaded(true) }}
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        {product.category && <span className="text-xs text-blue-600 font-semibold uppercase tracking-wider mb-1">{product.category}</span>}
        <h3 className="text-base font-semibold text-gray-800 mb-2 line-clamp-2 flex-1 hover:text-blue-600 transition-colors">{product.title}</h3>
        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`h-4 w-4 ${i < Math.floor(product.rating!.rate) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-xs text-gray-400 ml-1">({product.rating.count})</span>
          </div>
        )}
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-2xl font-bold text-gray-900">{product.price.toFixed(2)} €</span>
            {hasPromo && <span className="text-sm text-gray-400 line-through ml-2">{(product.price * 1.25).toFixed(2)} €</span>}
          </div>
          <button onClick={() => onAddToCart(product)} disabled={isLoading}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl transition-all disabled:opacity-50 shadow-md hover:shadow-lg active:scale-95">
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
            <span className="text-sm font-medium">{isLoading ? "Ajout..." : "Ajouter"}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

// ========== SKELETON CARD ==========
function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 animate-pulse">
      <div className="h-52 bg-gray-200 rounded-xl mb-4" />
      <div className="h-3 bg-gray-200 rounded w-1/4 mb-3" />
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
      <div className="flex justify-between items-center">
        <div className="h-6 bg-gray-200 rounded w-1/3" />
        <div className="h-9 bg-gray-200 rounded-xl w-24" />
      </div>
    </div>
  )
}

// ========== QUICK CART MODAL ==========
function QuickCartModal({
  isOpen,
  onClose,
  onLoginClick,
  onRegisterClick,
}: {
  isOpen: boolean
  onClose: () => void
  onLoginClick: () => void
  onRegisterClick: () => void
}) {
  const { cart, updateQuantity, removeFromCart } = useCart()
  const { isAuthenticated, user } = useAuth()
  const [showAuthAlert, setShowAuthAlert] = useState(false)
  const totalPrice = (cart as any).totalPrice ?? cart.items.reduce((s, i) => s + i.price * i.quantity, 0)

  // Un client peut commander seulement s'il est connecté ET a le rôle USER
  const canCheckout = isAuthenticated && user?.role === "USER"

  if (!isOpen) return null

  return (
    <>
      {/* Alerte "Connexion requise" - par-dessus le panier */}
      {showAuthAlert && (
        <div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden">
            {/* Header orange/rouge */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-center text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold">Connexion requise</h2>
              <p className="text-white/80 text-sm mt-1">Pour passer une commande, vous devez être connecté</p>
            </div>
            {/* Boutons */}
            <div className="p-6 space-y-3">
              <button
                onClick={() => { setShowAuthAlert(false); onClose(); onLoginClick() }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Se connecter
              </button>
              <button
                onClick={() => { setShowAuthAlert(false); onClose(); onRegisterClick() }}
                className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Créer un compte
              </button>
              <button
                onClick={() => setShowAuthAlert(false)}
                className="w-full text-center text-gray-500 hover:text-gray-700 text-sm py-2"
              >
                ← Retour au panier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Panier */}
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="p-5 border-b flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-900">
            Mon Panier <span className="text-gray-400 font-normal text-base">({cart.totalItems})</span>
          </h3>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="overflow-y-auto flex-1 p-4">
          {cart.items.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-gray-500 font-medium">Votre panier est vide</p>
              <button onClick={onClose} className="mt-4 text-blue-600 hover:underline text-sm">Continuer les achats</button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain bg-white rounded-lg p-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1">{item.title}</h4>
                    <p className="text-blue-600 font-bold text-sm">{item.price.toFixed(2)} €</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 flex items-center justify-center text-sm font-bold">-</button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 flex items-center justify-center text-sm font-bold">+</button>
                      <button onClick={() => removeFromCart(item.id)} className="ml-auto text-red-400 hover:text-red-600 transition-colors">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="p-5 border-t bg-gray-50">
            <div className="flex justify-between mb-4">
              <span className="font-semibold text-gray-700">Total</span>
              <span className="text-2xl font-bold text-blue-600">{totalPrice.toFixed(2)} €</span>
            </div>

            {canCheckout ? (
              /* Connecté en tant que USER → checkout direct */
              <Link
                to="/user/checkout"
                onClick={onClose}
                className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl text-center font-semibold hover:shadow-lg transition-all"
              >
                Passer la commande →
              </Link>
            ) : (
              /* Non connecté ou mauvais rôle → afficher l'alerte */
              <button
                onClick={() => setShowAuthAlert(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Passer la commande →
              </button>
            )}

            <button onClick={onClose} className="block w-full text-center text-gray-500 hover:text-gray-700 text-sm mt-3">
              Continuer les achats
            </button>
          </div>
        )}
      </div>
    </div>
    </>
  )
}

// ========== MAIN CONTENT ==========
function LandingContent() {
  const [products, setProducts] = useState<ProductWithRating[]>([])
  const [filteredProducts, setFilteredProducts] = useState<ProductWithRating[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<ToastState | null>(null)
  const [addingId, setAddingId] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [sortBy, setSortBy] = useState("")
  const [cartOpen, setCartOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [email, setEmail] = useState("")
  const { addToCart } = useCart()

  useEffect(() => {
    const fetch_ = async () => {
      try {
        setLoading(true)
        const res = await fetch("https://fakestoreapi.com/products?limit=8")
        if (!res.ok) throw new Error()
        const data = await res.json()
        setProducts(data); setFilteredProducts(data)
      } catch {
        setProducts(localProducts); setFilteredProducts(localProducts)
      } finally { setLoading(false) }
    }
    fetch_()
  }, [])

  useEffect(() => {
    let result = [...products]
    if (selectedCategory) result = result.filter((p) => p.category === selectedCategory)
    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break
      case "price-desc": result.sort((a, b) => b.price - a.price); break
      case "name-asc": result.sort((a, b) => a.title.localeCompare(b.title)); break
      case "name-desc": result.sort((a, b) => b.title.localeCompare(a.title)); break
    }
    setFilteredProducts(result)
  }, [selectedCategory, sortBy, products])

  const handleAddToCart = useCallback((product: ProductWithRating) => {
    setAddingId(product.id)
    addToCart(product)
    setToast({ message: `"${product.title.slice(0, 28)}..." ajouté !`, type: "success" })
    setTimeout(() => setAddingId(null), 400)
  }, [addToCart])

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category).filter(Boolean))) as string[], [products])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        onCartClick={() => setCartOpen(true)} 
        onLoginClick={() => setLoginOpen(true)}
        onRegisterClick={() => setRegisterOpen(true)}
      />

      {/* Products */}
      <section id="products" className="container mx-auto px-4 pt-28 pb-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Nos Produits
              {!loading && <span className="text-base text-gray-400 font-normal ml-2">({filteredProducts.length})</span>}
            </h2>
          </div>
          <button onClick={() => setCartOpen(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition-colors font-medium shadow-md">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            Voir le panier
          </button>
        </div>

        {categories.length > 0 && <Filters categories={categories} onFilterChange={setSelectedCategory} onSortChange={setSortBy} />}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">Aucun produit trouvé</p>
            <button onClick={() => setSelectedCategory("")} className="mt-4 text-blue-600 hover:underline">Voir tous les produits</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((p) => <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} isLoading={addingId === p.id} />)}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-14">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-2">Restez informé</h3>
          <p className="text-gray-400 mb-6">Recevez nos offres exclusives et nouveautés directement dans votre boîte mail</p>
          <div className="max-w-md mx-auto flex gap-3">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={() => { if (email) { setToast({ message: "Inscription réussie !", type: "success" }); setEmail("") } }} className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition-colors">S'inscrire</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-3">Emino_shop</div>
              <p className="text-gray-400 text-sm">Votre boutique en ligne de confiance depuis 2024.</p>
            </div>
            {[
              { title: "Liens utiles", links: ["À propos", "Livraison", "Retours", "FAQ"] },
              { title: "Service client", links: ["Contact", "Support", "CGV", "Confidentialité"] },
              { title: "Compte", links: ["Connexion", "Inscription", "Mes commandes", "Profil"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold mb-4 text-gray-200">{col.title}</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {col.links.map((l) => <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            © 2024 Emino_shop — Tous droits réservés · Paiement sécurisé · Livraison gratuite dès 50€
          </div>
        </div>
      </footer>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <QuickCartModal 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        onLoginClick={() => {
          setCartOpen(false)
          setLoginOpen(true)
        }}
        onRegisterClick={() => {
          setCartOpen(false)
          setRegisterOpen(true)
        }}
      />
      <LoginModal 
        isOpen={loginOpen} 
        onClose={() => setLoginOpen(false)}
        onSwitchToRegister={() => {
          setLoginOpen(false)
          setRegisterOpen(true)
        }}
      />
      <RegisterModal 
        isOpen={registerOpen} 
        onClose={() => setRegisterOpen(false)}
        onSwitchToLogin={() => {
          setRegisterOpen(false)
          setLoginOpen(true)
        }}
      />
    </div>
  )
}

// ========== EXPORT ==========
export function LandingPage() {
  return (
    <CartProvider>
      <LandingContent />
    </CartProvider>
  )
}
