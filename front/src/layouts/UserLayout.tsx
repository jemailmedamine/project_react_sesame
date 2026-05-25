import { type ReactNode, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useMobile } from "../hooks/use-mobile"

interface Props {
  children: ReactNode
}

const navigationItems = [
  { name: "Produits", href: "/user/products", icon: "product" },
  { name: "Profil", href: "/user/profile", icon: "profile" },
  { name: "Panier", href: "/user/cart", icon: "cart" },
  { name: "Commandes", href: "/user/orders", icon: "orders" },
  { name: "Paiement", href: "/user/checkout", icon: "checkout" },
]

const icons: Record<string, string> = {
  home: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  profile: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  product: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  cart: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
  orders: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
  checkout: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  menu: "M4 6h16M4 12h16M4 18h16",
}

export function UserLayout({ children }: Props) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const isMobile = useMobile()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState(false)

  const handleLogout = () => {
    if (window.confirm("Êtes-vous sûr de vouloir vous déconnecter?")) {
      logout()
    }
  }

  const closeSidebar = () => setIsSidebarOpen(false)

  const NavLinks = ({ onClick, collapsed }: { onClick?: () => void; collapsed?: boolean }) => (
    <>
      {navigationItems.map((item) => {
        const isActive = location.pathname === item.href
        return (
          <Link
            key={item.name}
            to={item.href}
            onClick={onClick}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive ? "bg-gray-700 text-white font-semibold" : "text-gray-300 hover:bg-gray-700 hover:text-white"
            } ${collapsed ? "justify-center" : ""}`}
            title={collapsed ? item.name : undefined}
          >
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons[item.icon]} />
            </svg>
            {!collapsed && <span className="font-medium">{item.name}</span>}
          </Link>
        )
      })}
    </>
  )

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <header className="bg-gray-800 shadow-sm z-40 flex-shrink-0">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              {isMobile ? (
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700"
                  aria-label="Menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons.menu} />
                  </svg>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsDesktopSidebarCollapsed(!isDesktopSidebarCollapsed)}
                  className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
                  aria-label={isDesktopSidebarCollapsed ? "Ouvrir le menu" : "Fermer le menu"}
                  title={isDesktopSidebarCollapsed ? "Ouvrir le menu" : "Fermer le menu"}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons.menu} />
                  </svg>
                </button>
              )}
              <Link to="/user/products" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">U</span>
                </div>
                <span className="font-semibold text-white hidden sm:block">Mon Compte</span>
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/user/cart" className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg relative" aria-label="Panier">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons.cart} />
                </svg>
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </Link>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">{user?.name?.charAt(0).toUpperCase()}</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-white leading-tight">{user?.name}</p>
                  <p className="text-xs text-gray-400">{user?.email}</p>
                </div>
              </div>

              <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" aria-label="Déconnexion" title="Déconnexion">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {isMobile && isSidebarOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 z-40" onClick={closeSidebar} aria-hidden="true" />
            <aside className="fixed top-0 left-0 bottom-0 w-64 bg-gray-800 z-50 shadow-xl flex flex-col">
              <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                <h2 className="font-semibold text-white">Menu</h2>
                <button onClick={closeSidebar} className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg" aria-label="Fermer">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                <NavLinks onClick={closeSidebar} />
              </nav>
            </aside>
          </>
        )}

        {/* Sidebar Desktop */}
        {!isMobile && (
          <aside 
            className={`flex-shrink-0 bg-gray-800 shadow-sm overflow-y-auto transition-all duration-300 ${
              isDesktopSidebarCollapsed ? "w-20" : "w-64"
            }`}
          >
            <nav className="p-4 space-y-1">
              <NavLinks collapsed={isDesktopSidebarCollapsed} />
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
