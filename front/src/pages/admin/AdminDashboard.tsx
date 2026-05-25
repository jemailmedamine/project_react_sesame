import { BackOfficeLayout } from "../../layouts/BackOfficeLayout"

export function AdminDashboard() {
  return (
    <BackOfficeLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-500 mt-1">
            Vue d&apos;ensemble de la plateforme
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Utilisateurs totaux"
            value="1,234"
            trend="+12%"
            trendUp={true}
            icon="users"
          />
          <StatCard
            title="Revenus mensuels"
            value="45,678 €"
            trend="+8%"
            trendUp={true}
            icon="money"
          />
          <StatCard
            title="Commandes en attente"
            value="89"
            trend="-5%"
            trendUp={false}
            icon="orders"
          />
          <StatCard
            title="Produits actifs"
            value="456"
            trend="+3%"
            trendUp={true}
            icon="products"
          />
        </div>

        {/* Graphiques et activité récente */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activité récente */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Activité récente
            </h2>
            <div className="space-y-4">
              <ActivityItem
                action="Nouvel utilisateur inscrit"
                time="Il y a 5 minutes"
                icon="user"
              />
              <ActivityItem
                action="Nouvelle commande reçue"
                time="Il y a 15 minutes"
                icon="order"
              />
              <ActivityItem
                action="Paiement confirmé"
                time="Il y a 30 minutes"
                icon="payment"
              />
              <ActivityItem
                action="Produit ajouté"
                time="Il y a 1 heure"
                icon="product"
              />
            </div>
          </div>

          {/* Statut des commandes */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Statut des commandes
            </h2>
            <div className="space-y-4">
              <OrderStatus
                status="Complétées"
                count={234}
                percentage={65}
                color="green"
              />
              <OrderStatus
                status="En cours"
                count={89}
                percentage={25}
                color="blue"
              />
              <OrderStatus
                status="En attente"
                count={45}
                percentage={10}
                color="yellow"
              />
            </div>
          </div>
        </div>
      </div>
    </BackOfficeLayout>
  )
}

function StatCard({
  title,
  value,
  trend,
  trendUp,
  icon,
}: {
  title: string
  value: string
  trend: string
  trendUp: boolean
  icon: string
}) {
  const icons: Record<string, string> = {
    users:
      "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    money:
      "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    orders:
      "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
    products:
      "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div
          className={`p-3 rounded-full ${
            trendUp ? "bg-green-100" : "bg-red-100"
          }`}
        >
          <svg
            className={`w-6 h-6 ${trendUp ? "text-green-600" : "text-red-600"}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={icons[icon]}
            />
          </svg>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1">
        <span
          className={`text-sm font-medium ${
            trendUp ? "text-green-600" : "text-red-600"
          }`}
        >
          {trend}
        </span>
        <span className="text-sm text-gray-500">ce mois</span>
      </div>
    </div>
  )
}

function ActivityItem({
  action,
  time,
  icon,
}: {
  action: string
  time: string
  icon: string
}) {
  const icons: Record<string, string> = {
    user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    order:
      "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
    payment:
      "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
    product:
      "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  }

  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
        <svg
          className="w-5 h-5 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={icons[icon]}
          />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{action}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </div>
  )
}

function OrderStatus({
  status,
  count,
  percentage,
  color,
}: {
  status: string
  count: number
  percentage: number
  color: string
}) {
  const colorMap: Record<string, string> = {
    green: "bg-green-500",
    blue: "bg-blue-500",
    yellow: "bg-yellow-500",
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-600">{status}</span>
        <span className="text-sm font-medium text-gray-900">{count}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${colorMap[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}