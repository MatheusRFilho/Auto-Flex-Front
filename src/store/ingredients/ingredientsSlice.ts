import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  addIngredient,
  fetchIngredientsByProduct,
  removeIngredient,
  updateIngredient,
} from '../../api/ingredients'
import type { Ingredient } from '../../types'

interface IngredientsState {
  byProductId: Record<number, Ingredient[]>
  loading: boolean
  error: string | null
}

const initialState: IngredientsState = {
  byProductId: {},
  loading: false,
  error: null,
}

export const fetchIngredients = createAsyncThunk(
  'ingredients/fetchByProduct',
  async (productId: number) => {
    const list = await fetchIngredientsByProduct(productId)
    return { productId, list }
  },
)

export const createIngredient = createAsyncThunk(
  'ingredients/add',
  async ({
    productId,
    rawMaterialId,
    quantity,
  }: {
    productId: number
    rawMaterialId: number
    quantity: number
  }) => {
    const ingredient = await addIngredient(productId, { rawMaterialId, quantity })
    return { productId, ingredient }
  },
)

export const changeIngredient = createAsyncThunk(
  'ingredients/update',
  async ({
    productId,
    ingredientId,
    quantity,
  }: {
    productId: number
    ingredientId: number
    quantity: number
  }) => {
    const ingredient = await updateIngredient(productId, ingredientId, { quantity })
    return { productId, ingredient }
  },
)

export const deleteIngredient = createAsyncThunk(
  'ingredients/remove',
  async ({ productId, ingredientId }: { productId: number; ingredientId: number }) => {
    await removeIngredient(productId, ingredientId)
    return { productId, ingredientId }
  },
)

const ingredientsSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.loading = false
        state.byProductId[action.payload.productId] = action.payload.list
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Erro ao carregar ingredientes.'
      })
      .addCase(createIngredient.fulfilled, (state, action) => {
        const { productId, ingredient } = action.payload
        const list = state.byProductId[productId] ?? []
        state.byProductId[productId] = [...list, ingredient]
      })
      .addCase(createIngredient.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao adicionar ingrediente.'
      })
      .addCase(changeIngredient.fulfilled, (state, action) => {
        const { productId, ingredient } = action.payload
        const list = state.byProductId[productId] ?? []
        const index = list.findIndex((i) => i.id === ingredient.id)
        if (index !== -1) {
          state.byProductId[productId][index] = ingredient
        }
      })
      .addCase(changeIngredient.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao atualizar ingrediente.'
      })
      .addCase(deleteIngredient.fulfilled, (state, action) => {
        const { productId, ingredientId } = action.payload
        state.byProductId[productId] = (state.byProductId[productId] ?? []).filter(
          (i) => i.id !== ingredientId,
        )
      })
      .addCase(deleteIngredient.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao remover ingrediente.'
      })
  },
})

export default ingredientsSlice.reducer
