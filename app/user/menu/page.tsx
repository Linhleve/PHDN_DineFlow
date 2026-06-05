// app/user/menu/page.tsx
import { Metadata } from "next"
import { MenuContainer } from "@/features/user/menu/components/MenuContainer"

export const metadata: Metadata = {
  title: "Our Menu | DineFlow Gourmet",
  description: "Khám phá thực đơn 12 món tinh hoa ẩm thực sang trọng.",
}

export default function UserMenuPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nhúng trực tiếp khối tầng giao diện tương tác Menu đã hoàn thiện */}
      <MenuContainer />
    </main>
  )
};