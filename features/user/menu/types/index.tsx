
// features/user/menu/types/index.tsx
export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  image: string
  isAvailable: boolean
  description: string
  isSignature?: boolean
  isGlutenFree?: boolean
  serves?: string
  weight?: string
}

export interface CartOption {
  cookingPreference?: "Rare" | "Medium-Rare" | "Medium" | "Well-Done"
  sideDish?: string
  size?: "Small" | "Medium" | "Large"
  sizePrice?: number
  toppings?: { name: string; price: number }[]
  note: string
  quantity: number
}

export interface CartItem {
  id: string
  product: MenuItem
  options: CartOption
};