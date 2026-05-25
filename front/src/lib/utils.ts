import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount)
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date))
}

export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date))
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.slice(0, length) + "..." : str
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15)
}

export const USER_ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  USER: "USER",
} as const

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

export const ROLE_LABELS: Record<UserRole, string> = {
  [USER_ROLES.SUPER_ADMIN]: "Super Administrateur",
  [USER_ROLES.ADMIN]: "Administrateur",
  [USER_ROLES.USER]: "Utilisateur",
}

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  [USER_ROLES.SUPER_ADMIN]: ["all"],
  [USER_ROLES.ADMIN]: [
    "dashboard",
    "clients",
    "team",
    "expenses",
    "invoices",
    "reports",
    "settings",
  ],
  [USER_ROLES.USER]: [
    "profile",
    "orders",
    "cart",
    "checkout",
    "products",
  ],
}

export function hasPermission(
  userRole: UserRole,
  requiredPermission: string
): boolean {
  const permissions = ROLE_PERMISSIONS[userRole]
  return (
    permissions.includes("all") || permissions.includes(requiredPermission)
  )
}