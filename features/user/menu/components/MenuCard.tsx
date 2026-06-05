
// features/user/menu/components/MenuCard.tsx
"use client"

import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import type { MenuItem } from "../types"

interface MenuCardProps {
  item: MenuItem
  onSelect: (item: MenuItem) => void
}

// Bắt buộc phải có từ khóa "export function" để đồng bộ Named Import với MenuContainer
export function MenuCard({ item, onSelect }: MenuCardProps) {
  return (
    <div 
      onClick={() => onSelect(item)}
      className="group flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200 bg-white p-0 transition-all duration-200 hover:shadow-sm cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full bg-gray-50">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-102"
          priority
        />
        {/* Nhãn giá góc phải hiển thị số nguyên sang trọng */}
        <div className="absolute right-3 top-3 bg-white/95 backdrop-blur-xs rounded-sm px-2 py-1 text-xs font-semibold text-gray-900 shadow-xs">
          ${item.price.toFixed(0)}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-1.5 text-left">
          <h3 className="text-base font-bold text-gray-900 tracking-tight">{item.name}</h3>
          <p className="text-xs text-gray-500 font-light leading-relaxed line-clamp-3 min-h-[3.375rem]">
            {item.description}
          </p>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation() // Ngăn chặn sự kiện click lan ra thẻ cha
            onSelect(item)
          }}
          className="w-full bg-black hover:bg-gray-900 text-white font-medium text-xs py-3 px-4 rounded-md transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          Add to Cart
        </button>
      </div>
    </div>
  )
};