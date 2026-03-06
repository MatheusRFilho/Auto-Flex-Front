import type { Ingredient } from '../types'
import api from './axios'

export async function fetchIngredientsByProduct(productId: number): Promise<Ingredient[]> {
  const { data } = await api.get<Ingredient[]>(`/products/${productId}/ingredients`)
  return data
}

export async function addIngredient(
  productId: number,
  payload: { rawMaterialId: number; quantity: number },
): Promise<Ingredient> {
  const { data } = await api.post<Ingredient>(`/products/${productId}/ingredients`, payload)
  return data
}

export async function updateIngredient(
  productId: number,
  ingredientId: number,
  payload: { quantity: number },
): Promise<Ingredient> {
  const { data } = await api.put<Ingredient>(
    `/products/${productId}/ingredients/${ingredientId}`,
    payload,
  )
  return data
}

export async function removeIngredient(productId: number, ingredientId: number): Promise<void> {
  await api.delete(`/products/${productId}/ingredients/${ingredientId}`)
}
