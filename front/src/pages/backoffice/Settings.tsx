import { useState } from "react"
import { BackOfficeLayout } from "../../layouts/BackOfficeLayout"
import { useToast } from "../../components/Toast"

export function Settings() {
  const toast = useToast()
  const [activeTab, setActiveTab] = useState<"general" | "notifications" | "security">("general")
  const [isSaving, setIsSaving] = useState(false)

  const [generalForm, setGeneralForm] = useState({ companyName: "Ma Société", email: "contact@masociete.com", phone: "+33 1 23 45 67 89", address: "123 Rue Principale, Paris" })
  const [notifications, setNotifications] = useState({ newOrders: true, payments: true, stockAlerts: true, weeklyReports: false })
  const [securityForm, setSecurityForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" })
  const [securityErrors, setSecurityErrors] = useState<Record<string, string>>({})
  const [twoFactor, setTwoFactor] = useState(false)

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    await new Promise((r) => setTimeout(r, 1000))
    setIsSaving(false)
    toast.success("Paramètres enregistrés")
  }

  const handleSaveSecurity = async (e: React.FormEvent) => {
    e.preventDefault()
    const errors: Record<string, string> = {}
    if (!securityForm.currentPassword) errors.currentPassword = "Mot de passe actuel requis"
    if (!securityForm.newPassword) errors.newPassword = "Nouveau mot de passe requis"
    else if (securityForm.newPassword.length < 8) errors.newPassword = "Minimum 8 caractères"
    if (securityForm.newPassword !== securityForm.confirmPassword) errors.confirmPassword = "Les mots de passe ne correspondent pas"
    if (Object.keys(errors).length > 0) { setSecurityErrors(errors); return }
    setIsSaving(true)
    await new Promise((r) => setTimeout(r, 1000))
    setIsSaving(false)
    setSecurityForm({ currentPassword: "", newPassword: "", confirmPassword: "" })
    setSecurityErrors({})
    toast.success("Mot de passe modifié")
  }

  const tabs = [
    { id: "general", label: "Général" },
    { id: "notifications", label: "Notifications" },
    { id: "security", label: "Sécurité" },
  ] as const

  return (
    <BackOfficeLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
          <p className="text-gray-500 mt-1">Gérez vos préférences et la configuration</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px overflow-x-auto">
              {tabs.map((tab) => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${activeTab === tab.id ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}`}>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "general" && (
              <form onSubmit={handleSaveGeneral} className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Informations de l&apos;entreprise</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom de l&apos;entreprise</label>
                    <input type="text" value={generalForm.companyName} onChange={(e) => setGeneralForm({ ...generalForm, companyName: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email de contact</label>
                    <input type="email" value={generalForm.email} onChange={(e) => setGeneralForm({ ...generalForm, email: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                    <input type="tel" value={generalForm.phone} onChange={(e) => setGeneralForm({ ...generalForm, phone: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                    <input type="text" value={generalForm.address} onChange={(e) => setGeneralForm({ ...generalForm, address: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                </div>
                <div className="flex justify-end pt-4 border-t border-gray-200">
                  <button type="submit" disabled={isSaving} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50">
                    {isSaving ? "Enregistrement..." : "Enregistrer"}
                  </button>
                </div>
              </form>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Préférences de notification</h3>
                <div className="space-y-4">
                  {[
                    { key: "newOrders" as const, label: "Nouvelles commandes", desc: "Recevoir une notification pour chaque nouvelle commande" },
                    { key: "payments" as const, label: "Paiements reçus", desc: "Être notifié quand un paiement est confirmé" },
                    { key: "stockAlerts" as const, label: "Alertes de stock", desc: "Alertes quand un produit est en rupture de stock" },
                    { key: "weeklyReports" as const, label: "Rapports hebdomadaires", desc: "Recevoir un résumé hebdomadaire par email" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                      <div>
                        <p className="font-medium text-gray-900">{item.label}</p>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                      <button type="button" onClick={() => { setNotifications((prev) => ({ ...prev, [item.key]: !prev[item.key] })); toast.info(`Notification "${item.label}" ${notifications[item.key] ? "désactivée" : "activée"}`) }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${notifications[item.key] ? "bg-blue-600" : "bg-gray-200"}`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications[item.key] ? "translate-x-6" : "translate-x-1"}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <form onSubmit={handleSaveSecurity} className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Sécurité du compte</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe actuel</label>
                    <input type="password" value={securityForm.currentPassword} onChange={(e) => setSecurityForm({ ...securityForm, currentPassword: e.target.value })} className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${securityErrors.currentPassword ? "border-red-300" : "border-gray-300"}`} placeholder="••••••••" />
                    {securityErrors.currentPassword && <p className="mt-1 text-sm text-red-600">{securityErrors.currentPassword}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe</label>
                    <input type="password" value={securityForm.newPassword} onChange={(e) => setSecurityForm({ ...securityForm, newPassword: e.target.value })} className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${securityErrors.newPassword ? "border-red-300" : "border-gray-300"}`} placeholder="Minimum 8 caractères" />
                    {securityErrors.newPassword && <p className="mt-1 text-sm text-red-600">{securityErrors.newPassword}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirmer le nouveau mot de passe</label>
                    <input type="password" value={securityForm.confirmPassword} onChange={(e) => setSecurityForm({ ...securityForm, confirmPassword: e.target.value })} className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${securityErrors.confirmPassword ? "border-red-300" : "border-gray-300"}`} placeholder="••••••••" />
                    {securityErrors.confirmPassword && <p className="mt-1 text-sm text-red-600">{securityErrors.confirmPassword}</p>}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button type="button" onClick={() => { setTwoFactor(!twoFactor); toast.info(`2FA ${twoFactor ? "désactivé" : "activé"}`) }}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${twoFactor ? "bg-blue-600" : "bg-gray-200"}`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${twoFactor ? "translate-x-6" : "translate-x-1"}`} />
                    </button>
                    <label className="text-sm text-gray-700">Authentification à deux facteurs (2FA)</label>
                  </div>
                </div>
                <div className="flex justify-end pt-4 border-t border-gray-200">
                  <button type="submit" disabled={isSaving} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50">
                    {isSaving ? "Enregistrement..." : "Changer le mot de passe"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </BackOfficeLayout>
  )
}