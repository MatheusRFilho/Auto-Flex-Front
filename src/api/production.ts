import type { ProductionSuggestion } from '../types'
import api from './axios'

export async function fetchProductionSuggestion(): Promise<ProductionSuggestion> {
  const { data } = await api.get<ProductionSuggestion>('/production/suggestion')
  return data
}
