import { useState } from "react"
import { Link } from "react-router-dom"
import { UserLayout } from "../../layouts/UserLayout"
import { motion, AnimatePresence } from "framer-motion"
import { useToast } from "../../components/Toast"

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  rating: number
  reviews: number
  discount?: number
  isNew?: boolean
}

const mockProducts: Product[] = [
  { id: "1", name: "iPhone 15 Pro", description: "Le nouveau smartphone révolutionnaire avec puce A17 Pro", price: 1099.99, category: "Electronique", rating: 4.9, reviews: 234, discount: 10, isNew: true },
  { id: "2", name: "Casque Sony WH-1000XM5", description: "Réduction de bruit active supérieure", price: 399.99, category: "Audio", rating: 4.8, reviews: 185, discount: 15 },
  { id: "3", name: "Montre Samsung Galaxy Watch 6", description: "Suivi santé avancé et design élégant", price: 329.99, category: "Accessoires", rating: 4.7, reviews: 120, isNew: true },
  { id: "4", name: "MacBook Pro M3", description: "Performance extrême pour les pros", price: 1999.99, category: "Electronique", rating: 4.9, reviews: 456, discount: 5 },
  { id: "5", name: "Apple Watch Ultra 2", description: "La montre la plus robuste d'Apple", price: 899.99, category: "Accessoires", rating: 4.8, reviews: 89, isNew: true },
  { id: "6", name: 'iPad Pro 12.9"', description: "Écran Liquid Retina XDR puissant", price: 1299.99, category: "Electronique", rating: 4.9, reviews: 234 },
  { id: "7", name: "Enceinte JBL Flip 6", description: "Son puissant et résistant à l'eau", price: 149.99, category: "Audio", rating: 4.6, reviews: 567, discount: 20 },
  { id: "8", name: "Station d'accueil USB-C", description: "Hub 7-en-1 pour connectivité complète", price: 79.99, category: "Accessoires", rating: 4.5, reviews: 342 },
]

function ProductCard({ product, addedToCart, onAddToCart, viewMode }: {
  product: Product
  addedToCart: string | null
  onAddToCart: (id: string) => void
  viewMode: "grid" | "list"
}) {
  const isAdded = addedToCart === product.id
  const discountedPrice = product.discount ? product.price * (1 - product.discount / 100) : product.price

  if (viewMode === "list") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex gap-4 p-4 items-center"
      >
        <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          <img src={`https://picsum.photos/id/${product.id}/200/200`} alt={product.name} className="w-full h-full object-cover" />
          {product.discount && <span className="absolute top-1 left-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">-{product.discount}%</span>}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{product.category}</span>
            {product.isNew && <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">NOUVEAU</span>}
          </div>
          <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
          <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
          <div className="flex items-center gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-xs text-gray-500 ml-1">{product.rating} ({product.reviews})</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3 flex-shrink-0">
          <div className="text-right">
            <span className="text-xl font-bold text-gray-900">{discountedPrice.toFixed(2)} €</span>
            {product.discount && <p className="text-sm text-gray-400 line-through">{product.price.toFixed(2)} €</p>}
          </div>
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => onAddToCart(product.id)}
            className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${isAdded ? "bg-green-500 text-white" : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"}`}>
            {isAdded ? "✓ Ajouté !" : "+ Ajouter"}
          </motion.button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      whileHover={{ y: -6 }}
      className="group relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        {product.isNew && <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded-full">NOUVEAU</span>}
        {product.discount && <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">-{product.discount}%</span>}
      </div>

      {/* Wishlist */}
      <button className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img src={`https://picsum.photos/id/${product.id}/400/400`} alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        <button className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white text-gray-900 px-4 py-1.5 rounded-full text-xs font-medium shadow-lg hover:bg-gray-100 whitespace-nowrap">
          Aperçu rapide
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">{product.category}</span>
        <Link to={`/user/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 mt-2 text-base hover:text-blue-600 transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>

        {/* Stars */}
        <div className="flex items-center gap-1.5 mt-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews} avis)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-xl font-bold text-gray-900">{discountedPrice.toFixed(2)} €</span>
            {product.discount && <span className="text-sm text-gray-400 line-through ml-2">{product.price.toFixed(2)} €</span>}
          </div>
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => onAddToCart(product.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${isAdded ? "bg-green-500 text-white" : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"}`}>
            {isAdded ? (
              <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Ajouté !</>
            ) : (
              <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Ajouter</>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export function UserProducts() {
  const toast = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("popular")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [addedToCart, setAddedToCart] = useState<string | null>(null)

  const categories = ["all", ...new Set(mockProducts.map((p) => p.category))]

  const filteredProducts = mockProducts
    .filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchCat = selectedCategory === "all" || p.category === selectedCategory
      return matchSearch && matchCat
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc": return a.price - b.price
        case "price-desc": return b.price - a.price
        case "rating": return b.rating - a.rating
        default: return 0
      }
    })

  const handleAddToCart = (productId: string) => {
    const product = mockProducts.find((p) => p.id === productId)
    setAddedToCart(productId)
    toast.success(`${product?.name ?? "Produit"} ajouté au panier !`)
    setTimeout(() => setAddedToCart(null), 2000)
  }

  return (
    <UserLayout>
      <div className="space-y-6">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 px-8 py-10 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Découvrez nos produits</h1>
            <p className="text-lg opacity-90">Des centaines de produits à prix imbattables</p>
          </div>
          <div className="absolute right-8 bottom-0 opacity-20 hidden md:block">
            <svg className="w-40 h-40" fill="white" viewBox="0 0 24 24">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-5 sticky top-0 z-20">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input type="text" placeholder="Rechercher un produit..." value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm font-medium transition-all duration-200 ${selectedCategory === cat ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  {cat === "all" ? "Tous" : cat}
                </button>
              ))}
            </div>

            {/* Sort + View */}
            <div className="flex gap-3 flex-shrink-0">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-sm">
                <option value="popular">Les plus populaires</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="rating">Meilleures notes</option>
              </select>
              <div className="flex gap-1 border border-gray-200 rounded-xl p-1">
                <button onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition ${viewMode === "grid" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-gray-600"}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition ${viewMode === "list" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-gray-600"}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="flex justify-between items-center">
          <p className="text-gray-600 text-sm">
            <span className="font-semibold text-gray-900">{filteredProducts.length}</span> produit(s) trouvé(s)
          </p>
          {searchTerm && (
            <button onClick={() => setSearchTerm("")} className="text-sm text-blue-600 hover:text-blue-700 hover:underline">
              Effacer la recherche
            </button>
          )}
        </div>

        {/* Products Grid/List */}
        <AnimatePresence mode="wait">
          {filteredProducts.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="text-center py-16 bg-white rounded-2xl shadow-sm">
              <svg className="w-20 h-20 text-gray-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Aucun produit trouvé</h2>
              <p className="text-gray-500 mb-4">Essayez de modifier vos critères de recherche.</p>
              <button onClick={() => { setSearchTerm(""); setSelectedCategory("all") }}
                className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                Réinitialiser les filtres
              </button>
            </motion.div>
          ) : (
            <motion.div key={viewMode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} addedToCart={addedToCart} onAddToCart={handleAddToCart} viewMode={viewMode} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </UserLayout>
  )
}
