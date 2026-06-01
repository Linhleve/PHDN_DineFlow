import { AdminSidebar } from "@/features/admin/components/admin-sidebar"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      {/* Sidebar fixed ở bên trái, luôn hiển thị */}
      <AdminSidebar />

      {/* Nội dung trang, đẩy sang phải để tránh sidebar */}
      <main className="ml-[200px] min-h-screen overflow-auto">
        {children}
      </main>
    </div>
  )
}
