"use client"

import React, { useEffect, useRef, useState } from "react"
import { Link2, Trash2, UploadCloud, X } from "lucide-react"

import { cn } from "@/lib/utils"

export interface DishData {
  id?: number
  name: string
  description: string
  price: number
  category: string
  inStock: boolean
  image: string
  vatType: "global" | "item"
  vatRate: number
  vatAmount: number
}

interface DishDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: DishData) => void
  initialData?: DishData | null
  categories: string[]
}

export function DishDialog({
  isOpen,
  onClose,
  onSave,
  initialData,
  categories,
}: DishDialogProps) {
  const [name, setName] = useState("")
  const [price, setPrice] = useState<number | "">("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [inStock, setInStock] = useState(true)
  const [image, setImage] = useState("")
  const [vatType, setVatType] = useState<"global" | "item">("item")
  const [vatRate, setVatRate] = useState<number | "">(20)
  const [vatAmount, setVatAmount] = useState<number>(0)
  const [urlInput, setUrlInput] = useState("")
  const [showUrlField, setShowUrlField] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  // Sync state with initialData when open
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setName(initialData.name || "")
        setPrice(initialData.price ?? "")
        setDescription(initialData.description || "")
        setCategory(initialData.category || categories[1] || "")
        setInStock(initialData.inStock ?? true)
        setImage(initialData.image || "")
        setVatType(initialData.vatType || "item")
        setVatRate(initialData.vatRate ?? 20)
        if (initialData.image && initialData.image.startsWith("http")) {
          setUrlInput(initialData.image)
        } else {
          setUrlInput("")
        }
      } else {
        setName("")
        setPrice("")
        setDescription("")
        setCategory(categories[1] || "")
        setInStock(true)
        setImage("")
        setVatType("item")
        setVatRate(20)
        setUrlInput("")
        setShowUrlField(false)
      }
    }
  }, [isOpen, initialData, categories])

  // Calculate VAT Amount dynamically
  useEffect(() => {
    const currentPrice = typeof price === "number" ? price : 0
    let currentVatRate = 0

    if (vatType === "global") {
      currentVatRate = 10 // Global VAT rate default is 10%
    } else {
      currentVatRate = typeof vatRate === "number" ? vatRate : 0
    }

    const calculatedVat = (currentPrice * currentVatRate) / 100
    setVatAmount(Number(calculatedVat.toFixed(2)))
  }, [price, vatType, vatRate])

  if (!isOpen) return null

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Simulate file upload by creating a local URL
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

    const finalPrice = typeof price === "number" ? price : 0
    const finalVatRate =
      vatType === "global" ? 10 : typeof vatRate === "number" ? vatRate : 0

    onSave({
      id: initialData?.id,
      name,
      description,
      price: finalPrice,
      category,
      inStock,
      image:
        image ||
        "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=150&q=80", // Fallback premium image if no image
      vatType,
      vatRate: finalVatRate,
      vatAmount,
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
      <div className="relative z-10 w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? "Edit Dish Details" : "Add Dish Details"}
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
          {/* Row 1: Dish Name & Price */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">
                Dish Name
              </label>
              <input
                type="text"
                required
                placeholder="Spicy Thai Green Curry"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">
                Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="14.99"
                value={price}
                onChange={(e) => {
                  const val = e.target.value
                  setPrice(val === "" ? "" : parseFloat(val))
                }}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Row 2: Category selection */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              {categories
                .filter((cat) => cat !== "All Categories")
                .map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>

          {/* Row 3: Description */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Aromatic green curry stew with chicken, bamboo shoots, eggplant, and basil."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
            />
          </div>

          {/* Row 4: Image Drag & Drop Uploader */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-700">
                Dish Image
              </label>
              <button
                type="button"
                onClick={() => setShowUrlField(!showUrlField)}
                className="text-xs font-semibold text-blue-500 hover:underline flex items-center gap-1"
              >
                <Link2 className="h-3 w-3" />
                {showUrlField ? "Use upload" : "Enter Image URL"}
              </button>
            </div>

            {showUrlField ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste direct image link (e.g. https://images.unsplash.com/...)"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={handleUrlSubmit}
                  className="rounded-lg bg-slate-800 hover:bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors"
                >
                  Apply
                </button>
              </div>
            ) : (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleBrowseClick}
                className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-6 px-4 hover:bg-slate-50 transition-colors cursor-pointer group"
              >
                <UploadCloud className="h-10 w-10 text-slate-400 group-hover:text-blue-500 transition-colors mb-2" />
                <p className="text-sm text-slate-600">
                  Drag & Drop image files here or{" "}
                  <span className="text-blue-500 font-semibold group-hover:underline">
                    browse
                  </span>
                </p>
                <button
                  type="button"
                  className="mt-3 rounded-lg border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
                >
                  Choose File
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>
            )}

            {/* Thumbnail Preview Area */}
            {image && (
              <div className="relative mt-2 inline-block">
                <div className="h-20 w-20 overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-gray-50 flex items-center justify-center text-3xl">
                  {image.startsWith("blob:") || image.startsWith("http") ? (
                    <img
                      src={image}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    image // Fallback for emoji
                  )}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemoveImage()
                  }}
                  className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white hover:bg-red-600 shadow-md transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Row 5: VAT Settings */}
          <div className="border-t border-gray-100 pt-4 space-y-3">
            <h3 className="text-sm font-bold text-gray-900">VAT Settings</h3>

            {/* Radio Group */}
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 font-medium select-none">
                <input
                  type="radio"
                  name="vatType"
                  value="global"
                  checked={vatType === "global"}
                  onChange={() => setVatType("global")}
                  className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                Global VAT (10%)
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 font-medium select-none">
                <input
                  type="radio"
                  name="vatType"
                  value="item"
                  checked={vatType === "item"}
                  onChange={() => setVatType("item")}
                  className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                Item-specific VAT
              </label>
            </div>

            {/* VAT Inputs */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">
                  VAT Rate (%)
                </label>
                <input
                  type="number"
                  placeholder="20"
                  disabled={vatType === "global"}
                  value={vatType === "global" ? 10 : vatRate}
                  onChange={(e) => {
                    const val = e.target.value
                    setVatRate(val === "" ? "" : parseFloat(val))
                  }}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500">
                  VAT Amount ($)
                </label>
                <input
                  type="text"
                  readOnly
                  value={vatAmount.toFixed(2)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-500 outline-none select-none cursor-not-allowed"
                />
              </div>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-200 bg-white px-4.5 py-2 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-600 active:scale-95"
          >
            {initialData ? "Save Dish" : "Add Dish"}
          </button>
        </div>
      </div>
    </div>
  )
}
