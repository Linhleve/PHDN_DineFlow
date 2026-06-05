"use client"

import { useState } from "react"
import Image from "next/image"
import { Minus, Plus, X } from "lucide-react"

import type { CartItem, MenuItem } from "../types"

interface DishModalProps {
  product: MenuItem | null
  onClose: () => void
  onAdd: (item: CartItem) => void
}

export function DishModal({ product, onClose, onAdd }: DishModalProps) {
  const [size, setSize] = useState<"Small" | "Medium" | "Large">("Medium")
  const [toppings, setToppings] = useState<{ name: string; price: number }[]>(
    []
  )
  const [note, setNote] = useState("")
  const [quantity, setQuantity] = useState(1)

  if (!product) return null

  const sizePrices = { Small: -2.0, Medium: 0.0, Large: 2.0 }
  const availableToppings = [
    { name: "Extra Cheese", price: 1.5 },
    { name: "Crispy Bacon", price: 2.0 },
  ]

  const toggleTopping = (topping: { name: string; price: number }) => {
    if (toppings.find((t) => t.name === topping.name)) {
      setToppings(toppings.filter((t) => t.name !== topping.name))
    } else {
      setToppings([...toppings, topping])
    }
  }

  const currentSinglePrice =
    product.price + sizePrices[size] + toppings.reduce((s, t) => s + t.price, 0)

  const handleConfirm = () => {
    onAdd({
      id: `${product.id}-${size}-${Date.now()}`,
      product,
      options: { size, sizePrice: sizePrices[size], toppings, note, quantity },
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-1.5 text-gray-700 hover:bg-gray-200"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-square w-full bg-gray-100 md:h-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 h-[500px] overflow-y-auto">
            <div>
              <h2 className="text-2xl font-black text-gray-900">
                {product.name}
              </h2>

              {/* Select Size */}
              <div className="mt-4">
                <span className="text-sm font-bold text-gray-900 block">
                  Select Size
                </span>
                <div className="mt-2 space-y-2">
                  {(["Small", "Medium", "Large"] as const).map((s) => (
                    <label
                      key={s}
                      className="flex items-center gap-3 text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="size"
                        checked={size === s}
                        onChange={() => setSize(s)}
                        className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
                      />
                      {s} (${(product.price + sizePrices[s]).toFixed(2)})
                    </label>
                  ))}
                </div>
              </div>

              {/* Toppings */}
              <div className="mt-5">
                <span className="text-sm font-bold text-gray-900 block">
                  Customize Toppings (Optional)
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {availableToppings.map((t) => (
                    <label
                      key={t.name}
                      className="flex items-center gap-2 rounded-lg border p-2 text-xs font-semibold cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={!!toppings.find((top) => top.name === t.name)}
                        onChange={() => toggleTopping(t)}
                        className="rounded text-orange-600 focus:ring-orange-500"
                      />
                      {t.name} (+${t.price.toFixed(2)})
                    </label>
                  ))}
                </div>
              </div>

              {/* Kitchen Notes */}
              <div className="mt-5">
                <span className="text-sm font-bold text-gray-900 block">
                  Special Requests (Kitchen Notes)
                </span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., No onions, extra sauce..."
                  className="mt-2 w-full rounded-xl border p-3 text-xs focus:border-orange-500 focus:ring-orange-500"
                  rows={3}
                />
              </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-6 flex items-center justify-between border-t pt-4">
              <div className="flex items-center border rounded-xl bg-gray-50 p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 hover:bg-white rounded-lg"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 text-sm font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1.5 hover:bg-white rounded-lg"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={handleConfirm}
                className="flex-1 ml-4 rounded-xl bg-orange-600 py-3 text-sm font-bold text-white shadow-md hover:bg-orange-700"
              >
                Add to Cart - ${(currentSinglePrice * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
