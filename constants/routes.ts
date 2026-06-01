/**
 * Định nghĩa tất cả routes của DineFlow dưới dạng constants.
 * Dùng thay vì hard-code string "/menu", "/booking", ...
 *
 * Ví dụ sử dụng:
 *   import { ROUTES } from "@/constants/routes"
 *   <Link href={ROUTES.MENU}>Menu</Link>
 */

export const ROUTES = {
  // Public
  HOME: "/",
  MENU: "/menu",
  MENU_DETAIL: (id: string) => `/menu/${id}`,
  BOOKING: "/booking",
  ABOUT: "/about",
  CONTACT: "/contact",

  // Auth
  LOGIN: "/login",
  REGISTER: "/register",

  // Dashboard (admin)
  DASHBOARD: "/dashboard",
  DASHBOARD_ORDERS: "/dashboard/orders",
  DASHBOARD_MENU: "/dashboard/menu",
  DASHBOARD_TABLES: "/dashboard/tables",
  DASHBOARD_SETTINGS: "/dashboard/settings",
} as const

export type Route = (typeof ROUTES)[keyof typeof ROUTES]
