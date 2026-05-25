import { useState } from "react"
import { BackOfficeLayout } from "../../layouts/BackOfficeLayout"
import { Modal, ModalBody, ModalFooter } from "../../components/Modal"
import { ConfirmDialog } from "../../components/ConfirmDialog"
import { useToast } from "../../components/Toast"

interface Category {
  id: string
  name: string
  slug: string
  description: string
  productCount: number
  status: "active" | "inactive"
}

const initialCategories: Category[] = [
  { id: "1", name: "Électronique", slug: "electronique", description: "Produits électroniques et gadgets", productCount: 45, status: "active" },
  { id: "2", name: "Vêtements", slug: "vetements", description: "Mode et habillement", productCount: 120, status: "active" },
  { id: "3", name: "Accessoires", slug: "accessoires", description: "Accessoires divers", productCount: 78, status: "active" },
  { id: "4", name: "Alimentation", slug: "alimentation", description: "Produits alimentaires", productCount: 32, status: "inactive" },
  { id: "5", name: "Sports", slug: "sports", description: "Équipements sportifs", productCount: 56, status: "active" },
]

const ICON_PATH = "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"

export function AdminCategories() {
  const toast = useToast()
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [searchTerm, setSearchTerm] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingCat, setEditingCat] = useState<Category | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [form, setForm] = useState({ name: "", slug: "", description: "", status: "active" as Category["status"] })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.slug.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const openCreate = () => {
    setEditingCat(null)
    setForm({ name: "", slug: "", description: "", status: "active" })
    setFormErrors({})
    setIsFormOpen(true)
  }

  const openEdit = (cat: Category) => {
    setEditingCat(cat)
    setForm({ name: cat.name, slug: cat.slug, description: cat.description, status: cat.status })
    setFormErrors({})
    setIsFormOpen(true)
  }

  const validate = () => {
    const errors: Record<string, string> = {}
    if (!form.name.trim()) errors.name = "Le nom est requis"
    if (!form.slug.trim()) errors.slug = "Le slug est requis"
    else if (!/^[a-z0-9-]+$/.test(form.slug)) errors.slug = "Slug invalide (lettres minuscules, chiffres, tirets)"
    return errors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors = validate()
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return }
    if (editingCat) {
      setCategories((prev) => prev.map((c) => c.id === editingCat.id ? { ...c, ...form } : c))
      toast.success("Catégorie modifiée")
    } else {
      setCategories((prev) => [...prev, { id: Date.now().toString(), ...form, productCount: 0 }])
      toast.success("Catégorie créée")
    }
    setIsFormOpen(false)
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)
    await new Promise((r) => setTimeout(r, 800))
    setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id))
    toast.success(`"${deleteTarget.name}" supprimée`)
    setDeleteTarget(null)
    setIsDeleting(false)
  }

  return (
    <BackOfficeLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestion des catégories</h1>
            <p className="text-gray-500 mt-1">{filtered.length} catégorie(s)</p>
          </div>
          <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Ajouter
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" placeholder="Rechercher une catégorie..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center text-gray-500">Aucune catégorie trouvée</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cat) => (
              <div key={cat.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={ICON_PATH} /></svg>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${cat.status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}>
                    {cat.status === "active" ? "Active" : "Inactive"}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{cat.name}</h3>
                <p className="mt-1 text-xs text-gray-400 font-mono">/{cat.slug}</p>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">{cat.description || "Aucune description"}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-gray-500 font-medium">{cat.productCount} produits</span>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(cat)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50" title="Modifier">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button onClick={() => setDeleteTarget(cat)} className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50" title="Supprimer">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editingCat ? "Modifier la catégorie" : "Nouvelle catégorie"}>
        <form onSubmit={handleSubmit}>
          <ModalBody className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom <span className="text-red-500">*</span></label>
              <input type="text" value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") }) }} className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${formErrors.name ? "border-red-300" : "border-gray-300"}`} placeholder="Nom de la catégorie" />
              {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Slug <span className="text-red-500">*</span></label>
              <input type="text" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm ${formErrors.slug ? "border-red-300" : "border-gray-300"}`} placeholder="nom-de-la-categorie" />
              {formErrors.slug && <p className="mt-1 text-sm text-red-600">{formErrors.slug}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Description de la catégorie..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Category["status"] })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </ModalBody>
          <ModalFooter>
            <button type="button" onClick={() => setIsFormOpen(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">Annuler</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">{editingCat ? "Enregistrer" : "Créer"}</button>
          </ModalFooter>
        </form>
      </Modal>

      <ConfirmDialog isOpen={deleteTarget !== null} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} title="Supprimer la catégorie" message={`Supprimer "${deleteTarget?.name}" ? Les produits associés ne seront pas supprimés.`} confirmText="Supprimer" isLoading={isDeleting} />
    </BackOfficeLayout>
  )
}
