/**
 * ProtectedRoute.tsx
 * 
 * Composant de protection des routes avec gestion des rôles.
 * 
 * FONCTIONNALITÉS:
 * - Protège les routes nécessitant une authentification
 * - Vérifie les rôles autorisés pour accéder à une route
 * - Redirige automatiquement selon le statut d'authentification et le rôle
 * 
 * REDIRECTIONS:
 * - Non authentifié + route protégée → Page d'accueil (/)
 * - Authentifié + page publique → Dashboard selon rôle
 * - Rôle non autorisé → Dashboard selon rôle actuel
 * 
 * EXEMPLE D'UTILISATION:
 * ```tsx
 * // Route publique
 * <ProtectedRoute requireAuth={false}>
 *   <LandingPage />
 * </ProtectedRoute>
 * 
 * // Route admin uniquement
 * <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
 *   <AdminDashboard />
 * </ProtectedRoute>
 * ```
 * 
 * @author Votre équipe
 * @version 1.0.0
 */

import { type ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import type { UserRole } from "../lib/utils"

/** Props du composant ProtectedRoute */
interface Props {
  children: ReactNode           // Contenu à afficher si autorisé
  allowedRoles?: UserRole[]     // Rôles autorisés (optionnel)
  requireAuth?: boolean         // Authentification requise (défaut: true)
}

/**
 * Composant ProtectedRoute
 * 
 * Protège les routes et gère les redirections selon l'authentification et les rôles.
 */
export function ProtectedRoute({
  children,
  allowedRoles,
  requireAuth = true,
}: Props) {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  // Redirection vers la page d'accueil si l'authentification est requise mais non satisfaite
  // L'utilisateur pourra ouvrir le modal de connexion depuis la page d'accueil
  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />
  }

  // Redirection vers le tableau de bord utilisateur si déjà connecté sur les pages d'authentification
  if (!requireAuth && isAuthenticated && user) {
    const redirectPath =
      user.role === "SUPER_ADMIN"
        ? "/admin/dashboard"
        : user.role === "ADMIN"
        ? "/backoffice/dashboard"
        : "/user/products" // CLIENT → Liste des produits
    return <Navigate to={redirectPath} replace />
  }

  // Vérification des rôles autorisés si spécifiés
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // Redirection vers le tableau de bord approprié selon le rôle
    const redirectPath =
      user.role === "SUPER_ADMIN"
        ? "/admin/dashboard"
        : user.role === "ADMIN"
        ? "/backoffice/dashboard"
        : "/user/products" // CLIENT → Liste des produits
    return <Navigate to={redirectPath} replace />
  }

  return <>{children}</>
}