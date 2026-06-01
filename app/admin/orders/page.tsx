import { OrderManagement } from "@/features/admin/components/order-management"

export const metadata = {
  title: "Order Management | DineFlow Admin",
  description: "Track and manage all customer orders in real time.",
}

export default function AdminOrdersPage() {
  return <OrderManagement />
}
