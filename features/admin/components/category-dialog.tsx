"use client"

import React, { useEffect, useRef, useState } from "react"
import { Link2, Trash2, UploadCloud, X } from "lucide-react"

import { cn } from "@/lib/utils"

export interface CategoryData {
  id?: number
  name: string
  image: string
  bgColor: string
  available: boolean
}

interface CategoryDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: CategoryData) => void
  initialData?: CategoryData | null
}

const PRESETS = [
  {
    label: "Pizza & Starters",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80",
  },
  {
    label: "Sushi & Mains",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=150&q=80",
  },
  {
    label: "Salads & Veggies",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80",
  },
  {
    label: "Fruits & Berries",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=150&q=80",
  },
  {
    label: "Ramen & Soup",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=150&q=80",
  },
  {
    label: "Burger & Fast Food",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=150&q=80",
  },
  {
    label: "Bakery & Desserts",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=150&q=80",
  },
  {
    label: "Drinks & Cocktails",
    image:
      "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=150&q=80",
  },
]

export function CategoryDialog({
  isOpen,
  onClose,
  onSave,
  initialData,
}: CategoryDialogProps) {
  const [name, setName] = useState("")
  const [image, setImage] = useState("")
  const [bgColor, setBgColor] = useState("bg-orange-100")
  const [available, setAvailable] = useState(true)
  const [urlInput, setUrlInput] = useState("")
  const [showUrlField, setShowUrlField] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setName(initialData.name || "")
        setImage(initialData.image || "")
        setBgColor(initialData.bgColor || "bg-orange-100")
        setAvailable(initialData.available ?? true)
        if (initialData.image && initialData.image.startsWith("http")) {
          setUrlInput(initialData.image)
        } else {
          setUrlInput("")
        }
      } else {
        setName("")
        setImage(
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80"
        )
        setBgColor("bg-orange-100")
        setAvailable(true)
        setUrlInput("")
        setShowUrlField(false)
      }
    }
  }, [isOpen, initialData])

  if (!isOpen) return null

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImage(url)
      setUrlInput("")
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImage(url)
      setUrlInput("")
    }
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const handleRemoveImage = () => {
    setImage("")
    setUrlInput("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      setImage(urlInput.trim())
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    onSave({
      id: initialData?.id,
      name,
      image:
        image ||
        "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=150&q=80",
      bgColor,
      available,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-lg transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? "Edit Category Details" : "Add Category Details"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
        >
          {/* Category Name */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">
              Category Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Appetizers, Desserts, Pasta"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Category Image Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-700">
                Category Image
              </label>
              <button
                type="button"
                onClick={() => setShowUrlField(!showUrlField)}
                className="text-xs font-semibold text-blue-500 hover:underline flex items-center gap-1"
              >
                <Link2 className="h-3 w-3" />
                {showUrlField ? "Use upload / presets" : "Enter Image URL"}
              </button>
            </div>

            {/* Custom Image URL Field */}
            {showUrlField ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste direct image link (e.g. https://images.unsplash.com/...)"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={handleUrlSubmit}
                  className="rounded-lg bg-slate-800 hover:bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors"
                >
                  Apply
                </button>
              </div>
            ) : (
              /* Drag & Drop File Box */
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleBrowseClick}
                className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-4 px-4 hover:bg-slate-50 transition-colors cursor-pointer group"
              >
                <UploadCloud className="h-8 w-8 text-slate-400 group-hover:text-blue-500 transition-colors mb-1" />
                <p className="text-xs text-slate-600">
                  Drag image here or{" "}
                  <span className="text-blue-500 font-semibold group-hover:underline">
                    browse
                  </span>
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>
            )}

            {/* Selected Preview & Presets Container */}
            <div className="flex gap-4 items-start">
              {/* Selected Preview */}
              <div className="relative shrink-0">
                <div className="h-16 w-16 overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-gray-50 flex items-center justify-center">
                  {image ? (
                    <img
                      src={image}
                      alt="Category Preview"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=150&q=80"
                      }}
                    />
                  ) : (
                    <span className="text-xs text-gray-400">No Image</span>
                  )}
                </div>
                {image && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleRemoveImage()
                    }}
                    className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white hover:bg-red-600 shadow-md transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              {/* Presets Grid */}
              <div className="flex-1 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Or choose a preset category image
                </p>
                <div className="grid grid-cols-4 gap-1.5 max-h-[110px] overflow-y-auto p-1 bg-gray-50/50 border border-gray-100 rounded-lg">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      title={preset.label}
                      onClick={() => {
                        setImage(preset.image)
                        setUrlInput("")
                      }}
                      className={cn(
                        "relative h-10 w-full overflow-hidden rounded-md border transition-all active:scale-95",
                        image === preset.image
                          ? "ring-2 ring-blue-500 border-transparent scale-95 shadow-sm"
                          : "border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <img
                        src={preset.image}
                        alt={preset.label}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <span className="text-[8px] text-white font-bold leading-tight text-center px-1 truncate w-full">
                          {preset.label.split(" ")[0]}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Availability Toggle */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <div>
              <span className="text-sm font-semibold text-gray-800">
                Status
              </span>
              <p className="text-xs text-gray-400">
                Enable or disable this category
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={available}
              onClick={() => setAvailable(!available)}
              className={cn(
                "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none",
                available ? "bg-emerald-500" : "bg-gray-300"
              )}
            >
              <span
                className={cn(
                  "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200",
                  available ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-600 active:scale-95"
          >
            {initialData ? "Save Changes" : "Add Category"}
          </button>
        </div>
      </div>
    </div>
  )
}
