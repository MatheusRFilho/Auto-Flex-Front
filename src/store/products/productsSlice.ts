import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  createProduct,
  deleteProduct,
  fetchAllProducts,
  updateProduct,
} from '../../api/products'
import type { Product } from '../../types'

interface ProductsState {
  list: Product[]
  loading: boolean
  error: string | null
}

const initialState: ProductsState = {
  list: [],
  loading: false,
  error: null,
}

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  return fetchAllProducts()
})

export const addProduct = createAsyncThunk(
  'products/create',
  async (payload: Omit<Product, 'id'>) => {
    return createProduct(payload)
  },
)

export const editProduct = createAsyncThunk(
  'products/update',
  async ({ id, payload }: { id: number; payload: Omit<Product, 'id'> }) => {
    return updateProduct(id, payload)
  },
)

export const removeProduct = createAsyncThunk('products/delete', async (id: number) => {
  await deleteProduct(id)
  return id
})

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Erro ao carregar produtos.'
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.list.push(action.payload)
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao criar produto.'
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        const index = state.list.findIndex((p) => p.id === action.payload.id)
        if (index !== -1) state.list[index] = action.payload
      })
      .addCase(editProduct.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao atualizar produto.'
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.list = state.list.filter((p) => p.id !== action.payload)
      })
      .addCase(removeProduct.rejected, (state, action) => {
        state.error = action.error.message ?? 'Erro ao excluir produto.'
      })
  },
})

export default productsSlice.reducer
