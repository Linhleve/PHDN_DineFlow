"use client"

import { useState } from "react"
import { MoreHorizontal, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

import { CategoryData, CategoryDialog } from "./category-dialog"

interface Category {
  id: number
  name: string
  itemCount: number
  available: boolean
  image: string
  bgColor: string
}

const initialCategories: Category[] = [
  {
    id: 1,
    name: "Appetizers",
    itemCount: 15,
    available: true,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80",
    bgColor: "bg-orange-100",
  },
  {
    id: 2,
    name: "Main Courses",
    itemCount: 42,
    available: true,
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=150&q=80",
    bgColor: "bg-pink-100",
  },
  {
    id: 3,
    name: "Beverages",
    itemCount: 30,
    available: true,
    image:
      "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=150&q=80",
    bgColor: "bg-green-100",
  },
  {
    id: 4,
    name: "Desserts",
    itemCount: 12,
    available: false,
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=150&q=80",
    bgColor: "bg-red-100",
  },
  {
    id: 5,
    name: "Lunch Specials",
    itemCount: 8,
    available: false,
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=150&q=80",
    bgColor: "bg-yellow-100",
  },
]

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
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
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

export function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [openMenu, setOpenMenu] = useState<number | null>(null)

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedCategoryData, setSelectedCategoryData] =
    useState<CategoryData | null>(null)

  const toggleAvailability = (id: number, value: boolean) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, available: value } : cat))
    )
  }

  const handleAddClick = () => {
    setSelectedCategoryData(null)
    setIsDialogOpen(true)
  }

  const handleEditClick = (cat: Category) => {
    setSelectedCategoryData({
      id: cat.id,
      name: cat.name,
      image: cat.image,
      bgColor: cat.bgColor,
      available: cat.available,
    })
    setIsDialogOpen(true)
    setOpenMenu(null)
  }

  const handleDeleteClick = (id: number) => {
    if (confirm("Are you sure you want to delete this category?")) {
      setCategories((prev) => prev.filter((cat) => cat.id !== id))
    }
    setOpenMenu(null)
  }

  const handleSaveCategory = (data: CategoryData) => {
    if (data.id !== undefined) {
      // Edit
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === data.id
            ? {
                ...cat,
                name: data.name,
                image: data.image,
                bgColor: data.bgColor,
                available: data.available,
              }
            : cat
        )
      )
    } else {
      // Add
      const newCat: Category = {
        id: Math.max(...categories.map((cat) => cat.id), 0) + 1,
        name: data.name,
        image: data.image,
        bgColor: data.bgColor,
        available: data.available,
        itemCount: 0, // New category starts with 0 items
      }
      setCategories((prev) => [...prev, newCat])
    }
  }

  return (
    <div className="flex-1 bg-[#f0f2f5] p-8">
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">
          Category Management
        </h1>
        <button
          id="add-new-category-btn"
          onClick={handleAddClick}
          className="flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-600 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add New Category
        </button>
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Table header */}
        <div className="grid grid-cols-[1.2fr_2fr_1.5fr_1.5fr_1fr] border-b border-gray-100 bg-gray-50/60 px-6 py-3 items-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Thumbnail
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Category Name
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Number of Items
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Availability
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">
            Actions
          </span>
        </div>

        {/* Rows */}
        {categories.map((category, index) => (
          <div
            key={category.id}
            className={cn(
              "grid grid-cols-[1.2fr_2fr_1.5fr_1.5fr_1fr] items-center px-6 py-4 transition-colors duration-100 hover:bg-gray-50/70",
              index !== categories.length - 1 && "border-b border-gray-100"
            )}
          >
            {/* Thumbnail */}
            <div>
              <div className="flex h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gray-200 shadow-sm bg-gray-50">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=150&q=80"
                  }}
                />
              </div>
            </div>

            {/* Category name */}
            <span className="text-sm font-medium text-gray-900">
              {category.name}
            </span>

            {/* Item count */}
            <span className="text-sm text-gray-600">
              {category.itemCount} items
            </span>

            {/* Availability toggle */}
            <div className="flex items-center gap-3">
              <Toggle
                checked={category.available}
                onChange={(v) => toggleAvailability(category.id, v)}
              />
              <span
                className={cn(
                  "text-sm font-medium",
                  category.available ? "text-gray-700" : "text-gray-500"
                )}
              >
                {category.available ? "On" : "Off"}
              </span>
            </div>

            {/* Actions */}
            <div className="relative flex justify-end">
              <button
                id={`category-action-${category.id}`}
                onClick={() =>
                  setOpenMenu(openMenu === category.id ? null : category.id)
                }
                className="rounded-md p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
              >
                <MoreHorizontal className="h-5 w-5" />
              </button>

              {openMenu === category.id && (
                <div
                  className={cn(
                    "absolute right-0 z-20 w-40 rounded-lg border border-gray-100 bg-white py-1 shadow-lg",
                    index >= categories.length - 2
                      ? "bottom-full mb-1"
                      : "top-full mt-1"
                  )}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    onClick={() => handleEditClick(category)}
                    className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(category.id)}
                    className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Category Dialog Form */}
      <CategoryDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSave={handleSaveCategory}
        initialData={selectedCategoryData}
      />
    </div>
  )
}
