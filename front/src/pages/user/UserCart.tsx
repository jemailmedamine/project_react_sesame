import { useState } from "react"
import { Link } from "react-router-dom"
import { UserLayout } from "../../layouts/UserLayout"
import { motion, AnimatePresence } from "framer-motion"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
  discount?: number
}

const mockCartItems: CartItem[] = [
  { id: "1", name: "iPhone 15 Pro", price: 1099.99, quantity: 1, image: "", discount: 10 },
  { id: "2", name: "Casque Sony WH-1000XM5", price: 399.99, quantity: 2, image: "", discount: 15 },
  { id: "3", name: "Apple Watch Ultra 2", price: 899.99, quantity: 1, image: "", discount: 0 },
]

export function UserCart() {
  const [cartItems, setCartItems] = useState(mockCartItems)
  const [promoCode, setPromoCode] = useState("")
  const [promoApplied, setPromoApplied] = useState(false)

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => {
    const itemPrice = item.discount ? item.price * (1 - item.discount / 100) : item.price
    return sum + itemPrice * item.quantity
  }, 0)

  const discount = promoApplied ? subtotal * 0.1 : 0
  const shipping = subtotal > 100 ? 0 : 5.99
  const total = subtotal - discount + shipping

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === "SALE10") {
      setPromoApplied(true)
    }
  }

  return (
    <UserLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mon panier</h1>
            <p className="text-gray-500 mt-1">{cartItems.length} article(s)</p>
          </div>
          <Link to="/user/products" className="text-blue-600 hover:text-blue-700 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Continuer mes achats
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-16 text-center"
          >
            <svg className="w-32 h-32 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Votre panier est vide</h2>
            <p className="text-gray-500 mb-6">Découvrez nos produits et ajoutez-les à votre panier.</p>
            <Link to="/user/products" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
              Voir les produits
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {cartItems.map((item, index) => {
                  const itemPrice = item.discount ? item.price * (1 - item.discount / 100) : item.price
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        {/* Image */}
                        <div className="w-28 h-28 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center relative">
                          {item.discount && item.discount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                              -{item.discount}%
                            </span>
                          )}
                          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                        </div>

                        {/* Info produit */}
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-lg">{item.name}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <p className="text-2xl font-bold text-gray-900">{(itemPrice * item.quantity).toFixed(2)} €</p>
                            {item.discount && item.discount > 0 && (
                              <p className="text-sm text-gray-400 line-through">{(item.price * item.quantity).toFixed(2)} €</p>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{itemPrice.toFixed(2)} € / unité</p>
                        </div>

                        {/* Quantité et suppression */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white transition-colors"
                            >
                              -
                            </button>
                            <span className="w-10 text-center font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Résumé commande */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Résumé de la commande</h2>
                <div className="space-y-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Sous-total</span>
                    <span className="font-semibold">{subtotal.toFixed(2)} €</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-green-600">
                      <span>Réduction (10%)</span>
                      <span>-{discount.toFixed(2)} €</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Livraison</span>
                    {shipping === 0 ? (
                      <span className="text-green-600 font-semibold">Gratuite</span>
                    ) : (
                      <span>{shipping.toFixed(2)} €</span>
                    )}
                  </div>
                  {subtotal < 100 && (
                    <div className="bg-blue-50 rounded-xl p-3">
                      <p className="text-sm text-blue-700">
                        Plus que {(100 - subtotal).toFixed(2)} € pour la livraison gratuite !
                      </p>
                      <div className="mt-2 h-2 bg-blue-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((subtotal / 100) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                      <span>Total</span>
                      <span>{total.toFixed(2)} €</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">TVA incluse</p>
                  </div>
                </div>

                {/* Code promo */}
                <div className="mt-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Code promo"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                      disabled={promoApplied}
                    />
                    <button
                      onClick={applyPromoCode}
                      disabled={promoApplied}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition disabled:opacity-50"
                    >
                      Appliquer
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-sm text-green-600 mt-2">Code promo appliqué !</p>
                  )}
                </div>

                <Link
                  to="/user/checkout"
                  className="w-full mt-6 block text-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
                >
                  Passer la commande
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </UserLayout>
  )
}
