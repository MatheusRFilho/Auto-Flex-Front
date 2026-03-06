import type { RawMaterial } from '../types'
import api from './axios'

export async function fetchAllRawMaterials(): Promise<RawMaterial[]> {
  const { data } = await api.get<RawMaterial[]>('/raw-materials')
  return data
}

export async function fetchRawMaterialById(id: number): Promise<RawMaterial> {
  const { data } = await api.get<RawMaterial>(`/raw-materials/${id}`)
  return data
}

export async function createRawMaterial(payload: Omit<RawMaterial, 'id'>): Promise<RawMaterial> {
  const { data } = await api.post<RawMaterial>('/raw-materials', payload)
  return data
}

export async function updateRawMaterial(id: number, payload: Omit<RawMaterial, 'id'>): Promise<RawMaterial> {
  const { data } = await api.put<RawMaterial>(`/raw-materials/${id}`, payload)
  return data
}

export async function deleteRawMaterial(id: number): Promise<void> {
  await api.delete(`/raw-materials/${id}`)
}
