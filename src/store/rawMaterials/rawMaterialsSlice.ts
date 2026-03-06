import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  createRawMaterial,
  deleteRawMaterial,
  fetchAllRawMaterials,
  updateRawMaterial,
} from '../../api/rawMaterials'
import type { RawMaterial } from '../../types'

interface RawMaterialsState {
  list: RawMaterial[]
  loading: boolean
  error: string | null
}

const initialState: RawMaterialsState = {
  list: [],
  loading: false,
  error: null,
}

export const fetchRawMaterials = createAsyncThunk('rawMaterials/fetchAll', async () => {
  return fetchAllRawMaterials()
})

export const addRawMaterial = createAsyncThunk(
  'rawMaterials/create',
  async (payload: Omit<RawMaterial, 'id'>) => {
    return createRawMaterial(payload)
  },
)

export const editRawMaterial = createAsyncThunk(
  'rawMaterials/update',
  async ({ id, payload }: { id: number; payload: Omit<RawMaterial, 'id'> }) => {
    return updateRawMaterial(id, payload)
  },
)

export const removeRawMaterial = createAsyncThunk('rawMaterials/delete', async (id: number) => {
  await deleteRawMaterial(id)
  return id
})

const rawMaterialsSlice = createSlice({
  name: 'rawMaterials',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRawMaterials.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRawMaterials.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchRawMaterials.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Erro ao carregar matérias-primas.'
      })
      .addCase(addRawMaterial.fulfilled, (state, action) => {
        state.list.push(action.payload)
      })
      .addCase(addRawMaterial.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao criar matéria-prima.'
      })
      .addCase(editRawMaterial.fulfilled, (state, action) => {
        const index = state.list.findIndex((r) => r.id === action.payload.id)
        if (index !== -1) state.list[index] = action.payload
      })
      .addCase(editRawMaterial.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao atualizar matéria-prima.'
      })
      .addCase(removeRawMaterial.fulfilled, (state, action) => {
        state.list = state.list.filter((r) => r.id !== action.payload)
      })
      .addCase(removeRawMaterial.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao excluir matéria-prima.'
      })
  },
})

export default rawMaterialsSlice.reducer
