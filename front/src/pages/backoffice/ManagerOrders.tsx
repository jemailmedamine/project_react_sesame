import { useState } from "react"
import { BackOfficeLayout } from "../../layouts/BackOfficeLayout"
import { Modal, ModalBody, ModalFooter } from "../../components/Modal"
import { useToast } from "../../components/Toast"
import { ConfirmDialog } from "../../components/ConfirmDialog"

interface Order {
  id: string
  customer: string
  email: string
  phone: string
  address: string
  total: number
  status: "pending" | "approved" | "rejected" | "processing" | "delivered"
  date: string
  items: OrderItem[]
  notes?: string
}

interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
}

const initialOrders: Order[] = [
  {
    id: "ORD-2024-001",
    customer: "Marie Dupont",
    email: "marie.dupont@example.com",
    phone: "+33 6 12 34 56 78",
    address: "15 Rue de la Paix, 75001 Paris",
    total: 289.99,
    status: "pending",
    date: "2024-05-23T10:30:00",
    items: [
      { id: "1", name: "Laptop Dell XPS 13", quantity: 1, price: 199.99 },
      { id: "2", name: "Souris sans fil", quantity: 2, price: 45.00 },
    ],
    notes: "Livraison urgente demandée"
  },
  {
    id: "ORD-2024-002",
    customer: "Jean Martin",
    email: "jean.martin@example.com",
    phone: "+33 6 98 76 54 32",
    address: "42 Avenue des Champs-Élysées, 75008 Paris",
    total: 549.99,
    status: "pending",
    date: "2024-05-23T09:15:00",
    items: [
      { id: "3", name: "iPhone 15 Pro", quantity: 1, price: 549.99 },
    ],
  },
  {
    id: "ORD-2024-003",
    customer: "Sophie Bernard",
    email: "sophie.bernard@example.com",
    phone: "+33 6 45 67 89 01",
    address: "8 Boulevard Saint-Germain, 75005 Paris",
    total: 159.99,
    status: "pending",
    date: "2024-05-23T08:45:00",
    items: [
      { id: "4", name: "Casque Bluetooth", quantity: 1, price: 89.99 },
      { id: "5", name: "Clavier mécanique", quantity: 1, price: 70.00 },
    ],
    notes: "Client fidèle - priorité"
  },
  
  

]

const statusConfig = {
  pending: { label: "En attente", color: "bg-yellow-100 text-yellow-800", icon: "⏳" },
  approved: { label: "Approuvée", color: "bg-green-100 text-green-800", icon: "✅" },
  rejected: { label: "Rejetée", color: "bg-red-100 text-red-800", icon: "❌" },
  processing: { label: "En cours", color: "bg-blue-100 text-blue-800", icon: "🔄" },
  delivered: { label: "Livrée", color: "bg-purple-100 text-purple-800", icon: "📦" },
}

export function ManagerOrders() {
  const toast = useToast()
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [filterStatus, setFilterStatus] = useState<"all" | Order["status"]>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [confirmAction, setConfirmAction] = useState<{ order: Order; action: "approve" | "reject" } | null>(null)
  const [rejectReason, setRejectReason] = useState("")

  const filteredOrders = orders.filter((order) => {
    const matchStatus = filterStatus === "all" || order.status === filterStatus
    const matchSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase())
    return matchStatus && matchSearch
  })

  const pendingCount = orders.filter((o) => o.status === "pending").length
  const approvedCount = orders.filter((o) => o.status === "approved").length
  const rejectedCount = orders.filter((o) => o.status === "rejected").length

  const handleApprove = (order: Order) => {
    setConfirmAction({ order, action: "approve" })
  }

  const handleReject = (order: Order) => {
    setConfirmAction({ order, action: "reject" })
  }

  const confirmApprove = () => {
    if (!confirmAction) return
    setOrders((prev) =>
      prev.map((o) => (o.id === confirmAction.order.id ? { ...o, status: "approved" as const } : o))
    )
    toast.success(`✅ Commande ${confirmAction.order.id} approuvée`)
    setConfirmAction(null)
    setSelectedOrder(null)
  }

  const confirmReject = () => {
    if (!confirmAction) return
    setOrders((prev) =>
      prev.map((o) =>
        o.id === confirmAction.order.id
          ? { ...o, status: "rejected" as const, notes: rejectReason || o.notes }
          : o
      )
    )
    toast.error(`❌ Commande ${confirmAction.order.id} rejetée`)
    setConfirmAction(null)
    setRejectReason("")
    setSelectedOrder(null)
  }

  return (
    <BackOfficeLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des commandes</h1>
          <p className="text-gray-500 mt-1">Gérez et validez les commandes clients</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">En attente</p>
                <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
              </div>
              <span className="text-3xl">⏳</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approuvées</p>
                <p className="text-2xl font-bold text-gray-900">{approvedCount}</p>
              </div>
              <span className="text-3xl">✅</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rejetées</p>
                <p className="text-2xl font-bold text-gray-900">{rejectedCount}</p>
              </div>
              <span className="text-3xl">❌</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Rechercher par ID, client, email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="approved">Approuvées</option>
              <option value="rejected">Rejetées</option>
              <option value="processing">En cours</option>
              <option value="delivered">Livrées</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Commande
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      Aucune commande trouvée
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-blue-600">{order.id}</div>
                        <div className="text-xs text-gray-500">{order.items.length} article(s)</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{order.customer}</div>
                        <div className="text-sm text-gray-500">{order.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(order.date).toLocaleDateString("fr-FR")}
                        <div className="text-xs text-gray-400">
                          {new Date(order.date).toLocaleTimeString("fr-FR", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-semibold text-gray-900">{order.total.toFixed(2)} €</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                            statusConfig[order.status].color
                          }`}
                        >
                          {statusConfig[order.status].icon} {statusConfig[order.status].label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                            title="Voir détails"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </button>
                          {order.status === "pending" && (
                            <>
                              <button
                                onClick={() => handleReject(order)}
                                className="px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                title="Rejeter"
                              >
                                Rejeter
                              </button>
                              <button
                                onClick={() => handleApprove(order)}
                                className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                title="Approuver"
                              >
                                Approuver
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      <Modal
        isOpen={selectedOrder !== null}
        onClose={() => setSelectedOrder(null)}
        title={`Détails - ${selectedOrder?.id}`}
        size="lg"
      >
        {selectedOrder && (
          <>
            <ModalBody className="space-y-4">
              {/* Status Badge */}
              <div className="flex items-center justify-center">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    statusConfig[selectedOrder.status].color
                  }`}
                >
                  {statusConfig[selectedOrder.status].icon} {statusConfig[selectedOrder.status].label}
                </span>
              </div>

              {/* Customer Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Informations client</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="text-gray-500 w-24">Nom:</span>
                    <span className="font-medium text-gray-900">{selectedOrder.customer}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-24">Email:</span>
                    <span className="font-medium text-gray-900">{selectedOrder.email}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-24">Téléphone:</span>
                    <span className="font-medium text-gray-900">{selectedOrder.phone}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-24">Adresse:</span>
                    <span className="font-medium text-gray-900">{selectedOrder.address}</span>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Articles commandés</h3>
                <div className="space-y-2">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">Quantité: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-gray-900">{(item.price * item.quantity).toFixed(2)} €</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-gray-200">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-blue-600">{selectedOrder.total.toFixed(2)} €</span>
              </div>

              {/* Notes */}
              {selectedOrder.notes && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-yellow-900 mb-1">Notes</p>
                  <p className="text-sm text-yellow-800">{selectedOrder.notes}</p>
                </div>
              )}

              {/* Date */}
              <div className="text-center text-sm text-gray-500">
                Commande passée le {new Date(selectedOrder.date).toLocaleString("fr-FR")}
              </div>
            </ModalBody>
            <ModalFooter>
              {selectedOrder.status === "pending" ? (
                <>
                  <button
                    onClick={() => {
                      handleReject(selectedOrder)
                    }}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                  >
                    Rejeter
                  </button>
                  <button
                    onClick={() => {
                      handleApprove(selectedOrder)
                    }}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                  >
                    Approuver
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Fermer
                </button>
              )}
            </ModalFooter>
          </>
        )}
      </Modal>

      {/* Confirm Approve Dialog */}
      <ConfirmDialog
        isOpen={confirmAction?.action === "approve"}
        onClose={() => setConfirmAction(null)}
        onConfirm={confirmApprove}
        title="Approuver la commande"
        message={`Êtes-vous sûr de vouloir approuver la commande ${confirmAction?.order.id} ?`}
        confirmText="Approuver"
        variant="info"
      />

      {/* Reject Dialog with Reason */}
      <Modal
        isOpen={confirmAction?.action === "reject"}
        onClose={() => {
          setConfirmAction(null)
          setRejectReason("")
        }}
        title="Rejeter la commande"
        size="sm"
      >
        <ModalBody>
          <p className="text-sm text-gray-600 mb-4">
            Commande: <strong>{confirmAction?.order.id}</strong>
          </p>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Raison du rejet (optionnel)
          </label>
          <textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="Ex: Stock insuffisant, adresse invalide..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            rows={3}
          />
        </ModalBody>
        <ModalFooter>
          <button
            onClick={() => {
              setConfirmAction(null)
              setRejectReason("")
            }}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={confirmReject}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
          >
            Confirmer le rejet
          </button>
        </ModalFooter>
      </Modal>
    </BackOfficeLayout>
  )
}
