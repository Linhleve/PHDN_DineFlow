"use client"

import { useState } from "react"
import { ChevronDown, Pencil, Plus, Search, Trash2 } from "lucide-react"

import { cn } from "@/lib/utils"

import { DishData, DishDialog } from "./dish-dialog"

// ─── Types ────────────────────────────────────────────────────────────────────

interface Dish {
  id: number
  name: string
  description: string
  price: number
  category: string
  inStock: boolean
  image: string
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const DISHES: Dish[] = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Classic cheese & basil",
    price: 12.99,
    category: "Pizza",
    inStock: true,
    image: "🍕",
  },
  {
    id: 2,
    name: "Caesar Salad",
    description: "Romaine, parmesan, croutons",
    price: 9.5,
    category: "Salad",
    inStock: false,
    image: "🥗",
  },
  {
    id: 3,
    name: "Truffle Pasta",
    description: "Black truffle cream sauce",
    price: 18.0,
    category: "Pasta",
    inStock: true,
    image: "🍝",
  },
  {
    id: 4,
    name: "Gourmet Beef Burger",
    description: "Brioche bun, cheddar, bacon",
    price: 14.5,
    category: "Main Course",
    inStock: true,
    image: "🍔",
  },
  {
    id: 5,
    name: "Chocolate Lava Cake",
    description: "Molten center, vanilla ice cream",
    price: 7.5,
    category: "Dessert",
    inStock: false,
    image: "🍫",
  },
  {
    id: 6,
    name: "Grilled Salmon",
    description: "With lemon butter & asparagus",
    price: 22.0,
    category: "Main Course",
    inStock: true,
    image: "🐟",
  },
  {
    id: 7,
    name: "Tiramisu",
    description: "Espresso soaked ladyfingers",
    price: 8.5,
    category: "Dessert",
    inStock: true,
    image: "🎂",
  },
  {
    id: 8,
    name: "Chicken Wings",
    description: "Crispy buffalo style, ranch dip",
    price: 11.0,
    category: "Main Course",
    inStock: false,
    image: "🍗",
  },
  {
    id: 9,
    name: "Tomato Bruschetta",
    description: "Fresh tomatoes on toasted bread",
    price: 6.5,
    category: "Salad",
    inStock: true,
    image: "🍅",
  },
  {
    id: 10,
    name: "Pepperoni Pizza",
    description: "Double pepperoni, mozzarella",
    price: 13.99,
    category: "Pizza",
    inStock: true,
    image: "🍕",
  },
]

const CATEGORIES = [
  "All Categories",
  "Pizza",
  "Salad",
  "Pasta",
  "Main Course",
  "Dessert",
]
const STATUSES = ["Any Status", "In Stock", "Out of Stock"]
const PAGE_SIZE = 10
const TOTAL_DISHES = 85

// ─── Toggle ──────────────────────────────────────────────────────────────────

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        checked ? "bg-emerald-500" : "bg-gray-300"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  )
}

// ─── Select Dropdown ──────────────────────────────────────────────────────────

function SelectDropdown({
  label,
  value,
  options,
  onChange,
  id,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
  id: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm transition-colors hover:border-gray-300 hover:bg-gray-50"
      >
        <span className="text-gray-400">{label}:</span>
        <span className="font-medium text-gray-800">{value}</span>
        <ChevronDown className="ml-1 h-4 w-4 text-gray-400" />
      </button>

      {open && (
        <div
          className="absolute left-0 z-20 mt-1 w-48 rounded-lg border border-gray-100 bg-white py-1 shadow-lg"
          onMouseLeave={() => setOpen(false)}
        >
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onChange(opt)
                setOpen(false)
              }}
              className={cn(
                "block w-full px-4 py-2 text-left text-sm transition-colors",
                opt === value
                  ? "bg-blue-50 font-medium text-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Category Badge ───────────────────────────────────────────────────────────

function CategoryBadge({ category }: { category: string }) {
  const colorMap: Record<string, string> = {
    Pizza: "bg-orange-50 text-orange-700 border-orange-200",
    Salad: "bg-green-50 text-green-700 border-green-200",
    Pasta: "bg-yellow-50 text-yellow-700 border-yellow-200",
    "Main Course": "bg-purple-50 text-purple-700 border-purple-200",
    Dessert: "bg-pink-50 text-pink-700 border-pink-200",
  }
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium",
        colorMap[category] ?? "bg-gray-50 text-gray-600 border-gray-200"
      )}
    >
      {category}
    </span>
  )
}

// ─── Dish Thumbnail ───────────────────────────────────────────────────────────

function DishThumbnail({ emoji, name }: { emoji: string; name: string }) {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-gray-100 bg-gradient-to-br from-gray-50 to-gray-100 text-2xl shadow-sm">
      {emoji}
    </div>
  )
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number
  totalPages: number
  onPageChange: (p: number) => void
}) {
  const getPages = () => {
    if (totalPages <= 5)
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    if (currentPage <= 3) return [1, 2, 3, "...", totalPages]
    if (currentPage >= totalPages - 2)
      return [1, "...", totalPages - 2, totalPages - 1, totalPages]
    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ]
  }

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      {getPages().map((page, i) =>
        page === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="px-2 py-2 text-sm text-gray-400"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(Number(page))}
            className={cn(
              "h-9 w-9 rounded-lg text-sm font-medium transition-colors",
              page === currentPage
                ? "bg-blue-500 text-white shadow-sm"
                : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            )}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function DishManagement() {
  const [dishes, setDishes] = useState<Dish[]>(DISHES)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All Categories")
  const [status, setStatus] = useState("Any Status")
  const [currentPage, setCurrentPage] = useState(1)

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedDishData, setSelectedDishData] = useState<DishData | null>(
    null
  )

  const totalPages = 9

  const handleAddClick = () => {
    setSelectedDishData(null)
    setIsDialogOpen(true)
  }

  const handleEditClick = (dish: Dish) => {
    setSelectedDishData({
      id: dish.id,
      name: dish.name,
      description: dish.description,
      price: dish.price,
      category: dish.category,
      inStock: dish.inStock,
      image: dish.image,
      vatType: "item",
      vatRate: 20,
      vatAmount: dish.price * 0.2,
    })
    setIsDialogOpen(true)
  }

  const handleDeleteClick = (id: number) => {
    if (confirm("Are you sure you want to delete this dish?")) {
      setDishes((prev) => prev.filter((d) => d.id !== id))
    }
  }

  const handleSaveDish = (data: DishData) => {
    if (data.id !== undefined) {
      // Edit
      setDishes((prev) =>
        prev.map((d) =>
          d.id === data.id
            ? {
                ...d,
                name: data.name,
                description: data.description,
                price: data.price,
                category: data.category,
                inStock: data.inStock,
                image: data.image,
              }
            : d
        )
      )
    } else {
      // Add new
      const newDish: Dish = {
        id: Math.max(...dishes.map((d) => d.id), 0) + 1,
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
        inStock: data.inStock,
        image: data.image,
      }
      setDishes((prev) => [newDish, ...prev])
    }
  }

  const filteredDishes = dishes.filter((d) => {
    const matchesSearch =
      search === "" || d.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      category === "All Categories" || d.category === category
    const matchesStatus =
      status === "Any Status" ||
      (status === "In Stock" && d.inStock) ||
      (status === "Out of Stock" && !d.inStock)
    return matchesSearch && matchesCategory && matchesStatus
  })

  const toggleStock = (id: number, value: boolean) => {
    setDishes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, inStock: value } : d))
    )
  }

  return (
    <div className="flex-1 bg-[#f0f2f5] p-8">
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dish Management</h1>
        <button
          id="add-new-dish-btn"
          onClick={handleAddClick}
          className="flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-600 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add New Dish
        </button>
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-4">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              id="dish-search-input"
              type="text"
              placeholder="Search dishes by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Filters */}
          <SelectDropdown
            id="category-filter"
            label="Category"
            value={category}
            options={CATEGORIES}
            onChange={setCategory}
          />
          <SelectDropdown
            id="status-filter"
            label="Status"
            value={status}
            options={STATUSES}
            onChange={setStatus}
          />
        </div>

        {/* Table header */}
        <div className="grid grid-cols-[1fr_2.5fr_1.2fr_1.5fr_1.8fr_1fr] border-b border-gray-100 bg-gray-50/60 px-6 py-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Thumbnail
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Dish Name
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Price
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Category
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Stock Status
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">
            Actions
          </span>
        </div>

        {/* Rows */}
        {filteredDishes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-4xl">🍽️</span>
            <p className="mt-3 text-sm font-medium text-gray-500">
              No dishes found
            </p>
            <p className="text-xs text-gray-400">Try adjusting your filters</p>
          </div>
        ) : (
          filteredDishes.map((dish, index) => (
            <div
              key={dish.id}
              className={cn(
                "grid grid-cols-[1fr_2.5fr_1.2fr_1.5fr_1.8fr_1fr] items-center px-6 py-4 transition-colors duration-100 hover:bg-gray-50/70",
                index !== filteredDishes.length - 1 &&
                  "border-b border-gray-100"
              )}
            >
              {/* Thumbnail */}
              <DishThumbnail emoji={dish.image} name={dish.name} />

              {/* Name + description */}
              <div className="min-w-0 pr-4">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {dish.name}
                </p>
                <p className="truncate text-xs text-gray-500">
                  {dish.description}
                </p>
              </div>

              {/* Price */}
              <span className="text-sm font-medium text-gray-800">
                ${dish.price.toFixed(2)}
              </span>

              {/* Category */}
              <CategoryBadge category={dish.category} />

              {/* Stock Status */}
              <div className="flex items-center gap-2.5">
                <Toggle
                  checked={dish.inStock}
                  onChange={(v) => toggleStock(dish.id, v)}
                />
                <span
                  className={cn(
                    "text-sm font-medium",
                    dish.inStock ? "text-emerald-600" : "text-gray-400"
                  )}
                >
                  {dish.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2">
                <button
                  id={`edit-dish-${dish.id}`}
                  title="Edit dish"
                  onClick={() => handleEditClick(dish)}
                  className="rounded-lg border border-gray-200 p-2 text-gray-500 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  id={`delete-dish-${dish.id}`}
                  title="Delete dish"
                  onClick={() => handleDeleteClick(dish.id)}
                  className="rounded-lg border border-gray-200 p-2 text-gray-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 px-6 py-4">
          <p className="text-sm text-gray-500">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–
            {Math.min(currentPage * PAGE_SIZE, TOTAL_DISHES)} of {TOTAL_DISHES}{" "}
            dishes
          </p>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Dish Dialog Form */}
      <DishDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSave={handleSaveDish}
        initialData={selectedDishData}
        categories={CATEGORIES}
      />
    </div>
  )
}
