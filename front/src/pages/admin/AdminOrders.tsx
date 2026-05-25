import { useState } from "react"
import { BackOfficeLayout } from "../../layouts/BackOfficeLayout"
import { Pagination } from "../../components/Pagination"
import { Modal, ModalBody, ModalFooter } from "../../components/Modal"
import { useToast } from "../../components/Toast"

interface Order {
  id: string
  customer: string
  email: string
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  date: string
  items: number
}

const initialOrders: Order[] = [
  { id: "ORD-001", customer: "Marie Dupont", email: "marie@example.com", total: 89.99, status: "delivered", date: "2024-05-15", items: 3 },
  { id: "ORD-002", customer: "Jean Martin", email: "jean@example.com", total: 149.99, status: "shipped", date: "2024-05-14", items: 2 },
  { id: "ORD-003", customer: "Sophie Bernard", email: "sophie@example.com", total: 59.99, status: "processing", date: "2024-05-13", items: 1 },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "En attente", color: "bg-yellow-100 text-yellow-800" },
  processing: { label: "En cours", color: "bg-blue-100 text-blue-800" },
  shipped: { label: "Expédié", color: "bg-purple-100 text-purple-800" },
  delivered: { label: "Livré", color: "bg-green-100 text-green-800" },
  cancelled: { label: "Annulé", color: "bg-red-100 text-red-800" },
}

const ITEMS_PER_PAGE = 5

export function AdminOrders() {
  const toast = useToast()
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [viewOrder, setViewOrder] = useState<Order | null>(null)
  const [editStatusOrder, setEditStatusOrder] = useState<Order | null>(null)
  const [newStatus, setNewStatus] = useState<Order["status"]>("pending")

  const filtered = orders.filter((o) => {
    const matchSearch = o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus = selectedStatus === "all" || o.status === selectedStatus
    return matchSearch && matchStatus
  })

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const openEditStatus = (order: Order) => {
    setEditStatusOrder(order)
    setNewStatus(order.status)
  }

  const handleUpdateStatus = () => {
    if (!editStatusOrder) return
    setOrders((prev) => prev.map((o) => o.id === editStatusOrder.id ? { ...o, status: newStatus } : o))
    toast.success(`Statut de ${editStatusOrder.id} mis à jour`)
    setEditStatusOrder(null)
  }

  return (
    <BackOfficeLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des commandes</h1>
          <p className="text-gray-500 mt-1">{filtered.length} commande(s)</p>
        </div>

        {/* Stats rapides */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {Object.entries(statusConfig).map(([key, cfg]) => {
            const count = orders.filter((o) => o.status === key).length
            return (
              <button key={key} onClick={() => { setSelectedStatus(key); setCurrentPage(1) }}
                className={`p-3 rounded-lg text-center transition-all border-2 ${selectedStatus === key ? "border-blue-500 bg-blue-50" : "border-transparent bg-white shadow-sm hover:shadow-md"}`}>
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <p className={`text-xs font-medium mt-1 px-2 py-0.5 rounded-full inline-block ${cfg.color}`}>{cfg.label}</p>
              </button>
            )
          })}
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" placeholder="Rechercher par commande, client..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1) }} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <select value={selectedStatus} onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1) }} className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option value="all">Tous les statuts</option>
            {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {["Commande", "Client", "Articles", "Total", "Statut", "Date", "Actions"].map((h) => (
                    <th key={h} className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${h === "Actions" ? "text-right" : "text-left"}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginated.length === 0 ? (
                  <tr><td colSpan={7} className="px-6 py-12 text-center text-gray-500">Aucune commande trouvée</td></tr>
                ) : paginated.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-blue-600">{order.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="font-medium text-gray-900">{order.customer}</p>
                      <p className="text-sm text-gray-500">{order.email}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{order.items}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{order.total.toFixed(2)} €</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[order.status].color}`}>{statusConfig[order.status].label}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(order.date).toLocaleDateString("fr-FR")}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button onClick={() => setViewOrder(order)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Voir détails">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </button>
                      <button onClick={() => openEditStatus(order)} className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Modifier statut">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} className="p-4" />}
        </div>
      </div>

      {/* View Modal */}
      <Modal isOpen={viewOrder !== null} onClose={() => setViewOrder(null)} title={`Commande ${viewOrder?.id}`} size="lg">
        {viewOrder && (
          <>
            <ModalBody className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-sm text-gray-500">Client</p><p className="font-medium">{viewOrder.customer}</p></div>
                <div><p className="text-sm text-gray-500">Email</p><p className="font-medium">{viewOrder.email}</p></div>
                <div><p className="text-sm text-gray-500">Date</p><p className="font-medium">{new Date(viewOrder.date).toLocaleDateString("fr-FR")}</p></div>
                <div><p className="text-sm text-gray-500">Statut</p><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[viewOrder.status].color}`}>{statusConfig[viewOrder.status].label}</span></div>
              </div>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-500 mb-2">Articles commandés</p>
                {[...Array(viewOrder.items)].map((_, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-700">Article {i + 1}</span>
                    <span className="text-sm font-medium">{(viewOrder.total / viewOrder.items).toFixed(2)} €</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-3">
                <span>Total</span><span className="text-blue-600">{viewOrder.total.toFixed(2)} €</span>
              </div>
            </ModalBody>
            <ModalFooter>
              <button onClick={() => setViewOrder(null)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">Fermer</button>
            </ModalFooter>
          </>
        )}
      </Modal>

      {/* Edit Status Modal */}
      <Modal isOpen={editStatusOrder !== null} onClose={() => setEditStatusOrder(null)} title="Modifier le statut" size="sm">
        <ModalBody>
          <p className="text-sm text-gray-600 mb-3">Commande : <strong>{editStatusOrder?.id}</strong></p>
          <select value={newStatus} onChange={(e) => setNewStatus(e.target.value as Order["status"])} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </ModalBody>
        <ModalFooter>
          <button onClick={() => setEditStatusOrder(null)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">Annuler</button>
          <button onClick={handleUpdateStatus} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Mettre à jour</button>
        </ModalFooter>
      </Modal>
    </BackOfficeLayout>
  )
}
