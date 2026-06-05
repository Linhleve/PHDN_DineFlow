// features/user/menu/components/MenuContainer.tsx
"use client"

import Image from "next/image" 
import { Search, SlidersHorizontal } from "lucide-react"
import { useMenuCart } from "@/features/user/menu/hooks/useMenuCart"
import { MenuCard } from "@/features/user/menu/components/MenuCard"
import { DishModal } from "@/features/user/menu/components/DishModal";

export function MenuContainer() {
  // Giữ nguyên toàn bộ code bên dưới...
  const {
    filteredMenu,
    selectedCategory,
    setSelectedCategory,
    cart,
    addToCart,
    selectedProduct,
    setSelectedProduct,
  } = useMenuCart()

  const categories = [
    "All",
    "Appetizers",
    "Main Courses",
    "Sides",
    "Desserts",
    "Drinks",
  ]

  return (
    <div className="w-full bg-white space-y-0">
      {/* 1. LUXURY HERO OVERLAY (Ảnh mờ đầu thực đơn cao cấp) */}
      <div className="relative w-full h-[40vh] flex flex-col items-center justify-center text-center bg-black px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-40 mix-blend-luminosity scale-105">
          <Image
            src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=1600"
            alt="Chef Crafting Experience"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 space-y-3 max-w-xl mx-auto text-white">
          <h1 className="text-4xl md:text-5xl font-normal tracking-tight font-serif">
            Our Menu
          </h1>
          <p className="text-xs md:text-sm text-gray-300 font-light max-w-md mx-auto leading-relaxed">
            Experience a symphony of flavors crafted with the finest seasonal
            ingredients by our world-renowned chefs.
          </p>
        </div>
      </div>

      {/* 2. CHIPS NAVBAR TỐI GIẢN PHẲNG (Căn giữa, Đen-Trắng tương phản) */}
      <div className="w-full border-b border-gray-100 bg-white sticky top-[64px] z-30 py-4 px-4">
        <div className="max-w-5xl mx-auto flex justify-center gap-2 overflow-x-auto scrollbar-none">
          {categories.map((cat) => {
            const isSelected =
              selectedCategory === cat ||
              (cat === "All" && selectedCategory === "Appetizers")
            return (
              <button
                key={cat}
                onClick={() =>
                  setSelectedCategory(cat === "All" ? "Appetizers" : cat)
                }
                className={`px-5 py-2 text-xs font-semibold rounded-md transition-all duration-150 shrink-0 ${
                  isSelected
                    ? "bg-black text-white shadow-xs"
                    : "bg-white text-gray-600 hover:text-black hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. GRID SẢN PHẨM KHÔNG GIAN LỚN (3 Cột thông thoáng chuẩn Desktop) */}
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 w-full">
          {filteredMenu.map((item) => (
            <MenuCard key={item.id} item={item} onSelect={setSelectedProduct} />
          ))}
        </div>
      </div>

      {/* Tương tác Popup */}
      <DishModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={addToCart}
      />
    </div>
  )
}
