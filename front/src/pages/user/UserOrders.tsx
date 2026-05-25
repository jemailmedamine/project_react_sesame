/**
 * UserOrders.tsx
 * 
 * Page de gestion des commandes pour les clients.
 * 
 * FONCTIONNALITÉS:
 * - Affichage de la liste des commandes
 * - Statistiques des commandes (total, en cours, livrées)
 * - Détails étendus de chaque commande (accordéon)
 * - Suivi de commande avec numéro de tracking
 * - Annulation de commande (si statut = pending ou processing)
 * - Pagination
 * - Animations avec framer-motion
 * 
 * STATUTS DES COMMANDES:
 * - pending: En attente (peut être annulée)
 * - processing: En cours (peut être annulée)
 * - shipped: Expédiée (ne peut plus être annulée)
 * - delivered: Livrée (ne peut plus être annulée)
 * - cancelled: Annulée
 * 
 * @author Votre équipe
 * @version 1.0.3
 */

import { useState } from "react"
import { UserLayout } from "../../layouts/UserLayout"
import { Pagination } from "../../components/Pagination"
import { motion } from "framer-motion"
import { useToast } from "../../components/Toast"
import { ConfirmDialog } from "../../components/ConfirmDialog"

interface Order {
  id: string
  date: string
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  items: number
  tracking?: string
}

const mockOrders: Order[] = [
  { id: "ORD-2024-001", date: "2024-05-15", total: 89.99, status: "delivered", items: 3, tracking: "TRK123456789" },
  { id: "ORD-2024-002", date: "2024-05-10", total: 149.99, status: "shipped", items: 2, tracking: "TRK987654321" },
  { id: "ORD-2024-003", date: "2024-05-05", total: 59.99, status: "delivered", items: 1 },
  { id: "ORD-2024-004", date: "2024-04-28", total: 199.99, status: "cancelled", items: 4 },
  { id: "ORD-2024-005", date: "2024-04-20", total: 79.99, status: "delivered", items: 2 },
]

const statusConfig: Record<string, { label: string; color: string; icon: string }> = {
  pending: { label: "En attente", color: "bg-yellow-100 text-yellow-800", icon: "⏳" },
  processing: { label: "En cours", color: "bg-blue-100 text-blue-800", icon: "🔄" },
  shipped: { label: "Expédié", color: "bg-purple-100 text-purple-800", icon: "🚚" },
  delivered: { label: "Livré", color: "bg-green-100 text-green-800", icon: "✅" },
  cancelled: { label: "Annulé", color: "bg-red-100 text-red-800", icon: "❌" },
}

export function UserOrders() {
  const toast = useToast()
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [orderToCancel, setOrderToCancel] = useState<Order | null>(null)

  // Fonction pour annuler une commande
  const handleCancelOrder = (order: Order) => {
    setOrderToCancel(order)
  }

  // Confirmation de l'annulation
  const confirmCancelOrder = () => {
    if (!orderToCancel) return
    
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderToCancel.id ? { ...o, status: "cancelled" as const } : o
      )
    )
    
    toast.success(`Commande ${orderToCancel.id} annulée avec succès`)
    setOrderToCancel(null)
    setSelectedOrder(null)
  }

  // Vérifier si une commande peut être annulée
  const canCancelOrder = (status: Order["status"]) => {
    return status === "pending" || status === "processing"
  }

  return (
    <UserLayout>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-gray-900">Mes commandes</h1>
          <p className="text-gray-500 mt-1">Suivez l'état de vos commandes</p>
        </motion.div>

        {/* Stats summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "📦", value: mockOrders.length, label: "Total commandes" },
            { icon: "🚚", value: mockOrders.filter((o) => o.status === "shipped").length, label: "En cours" },
            { icon: "✅", value: mockOrders.filter((o) => o.status === "delivered").length, label: "Livrées" },
            { icon: "💰", value: "579,95 €", label: "Total dépensé" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-4">
          {orders.map((order, index) => {
            const status = statusConfig[order.status]
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                        <span className="text-xl">{status.icon}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(order.date).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">{order.items} article(s)</p>
                        <p className="text-xl font-bold text-gray-900">{order.total.toFixed(2)} €</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${status.color} flex items-center gap-1`}
                      >
                        <span>{status.icon}</span>
                        {status.label}
                      </span>
                      <button
                        onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <svg
                          className={`w-5 h-5 transition-transform ${
                            selectedOrder === order.id ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Détails étendus */}
                  {selectedOrder === order.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-gray-100"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Suivi de commande</h4>
                          {order.tracking ? (
                            <p className="text-sm text-gray-600">
                              Numéro de suivi : <span className="font-mono">{order.tracking}</span>
                            </p>
                          ) : (
                            <p className="text-sm text-gray-500">Suivi disponible sous 24h</p>
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Actions</h4>
                          <div className="flex gap-3">
                            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                              Voir les détails
                            </button>
                            {order.status === "delivered" && (
                              <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                                Laisser un avis
                              </button>
                            )}
                            {canCancelOrder(order.status) && (
                              <button 
                                onClick={() => handleCancelOrder(order)}
                                className="text-sm text-red-600 hover:text-red-700 font-medium"
                              >
                                Annuler la commande
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Progress bar for shipped orders */}
                {order.status === "shipped" && (
                  <div className="h-1 bg-gray-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "60%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <Pagination currentPage={currentPage} totalPages={3} onPageChange={setCurrentPage} />
        </motion.div>

        {/* Dialog de confirmation d'annulation */}
        <ConfirmDialog
          isOpen={orderToCancel !== null}
          onClose={() => setOrderToCancel(null)}
          onConfirm={confirmCancelOrder}
          title="Annuler la commande"
          message={`Êtes-vous sûr de vouloir annuler la commande ${orderToCancel?.id} ? Cette action est irréversible.`}
          confirmText="Annuler la commande"
          variant="danger"
        />
      </div>
    </UserLayout>
  )
}
