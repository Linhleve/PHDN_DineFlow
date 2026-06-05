// features/user/menu/hooks/useMenuCart.tsx
"use client"

import { useEffect, useState } from "react"
import { MOCK_MENU } from "@/features/user/menu/constants/mock" // Đã sửa thành alias chuẩn để nạp đúng file ảnh mới
import type { CartItem, MenuItem } from "@/features/user/menu/types"

export function useMenuCart() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Appetizers")
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem("dineflow_cart")
    if (saved) setCart(JSON.parse(saved))
  }, [])

  const addToCart = (item: CartItem) => {
    const updated = [...cart, item]
    setCart(updated)
    localStorage.setItem("dineflow_cart", JSON.stringify(updated))
  }

  const filteredMenu = MOCK_MENU.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      selectedCategory === "Specials" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

 // features/user/menu/hooks/useMenuCart.tsx (Đoạn tính tổng tiền giỏ hàng)
  const cartTotal = cart.reduce((sum, item) => {
    const base = item.product.price + (item.options.sizePrice || 0)
    // Đã thêm định nghĩa kiểu số (: number) cho s và t để sửa lỗi ẩn kiểu any
    const toppingsSum = (item.options.toppings || []).reduce((s: number, t: { price: number }) => s + t.price, 0)
    return sum + (base + toppingsSum) * item.options.quantity
  }, 0)

  return {
    filteredMenu,
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    cart,
    cartTotal,
    addToCart,
    selectedProduct,
    setSelectedProduct,
  }
}
