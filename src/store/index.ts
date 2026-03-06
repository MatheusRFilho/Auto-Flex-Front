import { configureStore } from '@reduxjs/toolkit'
import ingredientsReducer from './ingredients/ingredientsSlice'
import productionReducer from './production/productionSlice'
import productsReducer from './products/productsSlice'
import rawMaterialsReducer from './rawMaterials/rawMaterialsSlice'
import toastReducer from './toast/toastSlice'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    rawMaterials: rawMaterialsReducer,
    ingredients: ingredientsReducer,
    production: productionReducer,
    toast: toastReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
