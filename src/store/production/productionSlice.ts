import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchProductionSuggestion } from '../../api/production'
import type { ProductionSuggestion } from '../../types'

interface ProductionState {
  suggestion: ProductionSuggestion | null
  loading: boolean
  error: string | null
}

const initialState: ProductionState = {
  suggestion: null,
  loading: false,
  error: null,
}

export const fetchSuggestion = createAsyncThunk('production/fetchSuggestion', async () => {
  return fetchProductionSuggestion()
})

const productionSlice = createSlice({
  name: 'production',
  initialState,
  reducers: {
    clearSuggestion(state) {
      state.suggestion = null
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuggestion.pending, (state) => {
        state.loading = true
        state.error = null
        state.suggestion = null
      })
      .addCase(fetchSuggestion.fulfilled, (state, action) => {
        state.loading = false
        state.suggestion = action.payload
      })
      .addCase(fetchSuggestion.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Erro ao calcular sugestão.'
      })
  },
})

export const { clearSuggestion } = productionSlice.actions
export default productionSlice.reducer
