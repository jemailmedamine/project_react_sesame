import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import { ToastProvider } from "./components/Toast"
import { ErrorBoundary } from "./components/ErrorBoundary"
import { ProtectedRoute } from "./components/ProtectedRoute"

// Frontoffice Pages
import { LandingPage } from "./pages/frontoffice/LandingPage"
import { ForgotPassword } from "./pages/frontoffice/ForgotPassword"
import { PricingPage } from "./pages/frontoffice/PricingPage"
import { ClientPortal } from "./pages/frontoffice/ClientPortal"
import { VerifyEmail } from "./pages/frontoffice/VerifyEmail"
import { ResendVerification } from "./pages/frontoffice/ResendVerification"
import { TestEmail } from "./pages/frontoffice/TestEmail"

// Backoffice Pages
import { Dashboard as BackOfficeDashboard } from "./pages/backoffice/Dashboard"
import { Clients } from "./pages/backoffice/Clients"
import { Settings } from "./pages/backoffice/Settings"
import { ManagerOrders } from "./pages/backoffice/ManagerOrders"

// Admin Pages
import { AdminDashboard } from "./pages/admin/AdminDashboard"
import { AdminUsers } from "./pages/admin/AdminUsers"
import { AdminProducts } from "./pages/admin/AdminProducts"
import { AdminOrders } from "./pages/admin/AdminOrders"
import { AdminCategories } from "./pages/admin/AdminCategories"
import { AdminSuppliers } from "./pages/admin/AdminSuppliers"

// User Pages
import { UserProfile } from "./pages/user/UserProfile"
import { UserProducts } from "./pages/user/UserProducts"
import { UserCart } from "./pages/user/UserCart"
import { UserOrders } from "./pages/user/UserOrders"
import { UserCheckout } from "./pages/user/UserCheckout"

// Other Pages
import { NotFound } from "./pages/NotFound"

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes - Frontoffice */}
      <Route
        path="/"
        element={
          <ProtectedRoute requireAuth={false}>
            <LandingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <ProtectedRoute requireAuth={false}>
            <ForgotPassword />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pricing"
        element={
          <ProtectedRoute requireAuth={false}>
            <PricingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client-portal"
        element={
          <ProtectedRoute requireAuth={false}>
            <ClientPortal />
          </ProtectedRoute>
        }
      />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/resend-verification" element={<ResendVerification />} />
      <Route path="/test-email" element={<TestEmail />} />

      {/* Admin Routes - SUPER_ADMIN only */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <AdminUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <AdminProducts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <AdminOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <AdminCategories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/suppliers"
        element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <AdminSuppliers />
          </ProtectedRoute>
        }
      />

      {/* Backoffice Routes - ADMIN only */}
      <Route
        path="/backoffice/dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <BackOfficeDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/backoffice/orders"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <ManagerOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/backoffice/clients"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <Clients />
          </ProtectedRoute>
        }
      />
      <Route
        path="/backoffice/settings"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* User Routes - USER role */}
      <Route
        path="/user/profile"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/products"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserProducts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/cart"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserCart />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/orders"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/checkout"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserCheckout />
          </ProtectedRoute>
        }
      />

      {/* Default redirect */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <AppRoutes />
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  )
}