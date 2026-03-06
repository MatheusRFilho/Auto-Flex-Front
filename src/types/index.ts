export interface Product {
  id: number
  name: string
  price: number
}

export interface RawMaterial {
  id: number
  name: string
  stockQuantity: number
}

export interface Ingredient {
  id: number
  rawMaterialId: number
  rawMaterialName: string
  quantity: number
}

export interface ProductionItem {
  productId: number
  productName: string
  productPrice: number
  quantity: number
  subtotal: number
}

export interface ProductionSuggestion {
  items: ProductionItem[]
  totalValue: number
}

export interface ApiError {
  error: string
}
