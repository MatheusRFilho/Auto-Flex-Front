import { configureStore } from '@reduxjs/toolkit'
import productsReducer, {
  fetchProducts,
  addProduct,
  editProduct,
  removeProduct,
} from './productsSlice'
import type { Product } from '../../types'

function makeStore() {
  return configureStore({ reducer: { products: productsReducer } })
}

const mockProducts: Product[] = [
  { id: 1, name: 'Cadeira', price: 500 },
  { id: 2, name: 'Mesa', price: 800 },
]

describe('productsSlice', () => {
  describe('estado inicial', () => {
    it('possui list vazia, loading false e error null', () => {
      const store = makeStore()
      const state = store.getState().products
      expect(state.list).to.deep.equal([])
      expect(state.loading).to.be.false
      expect(state.error).to.be.null
    })
  })

  describe('fetchProducts', () => {
    it('define loading=true quando pending', () => {
      const store = makeStore()
      store.dispatch({ type: fetchProducts.pending.type })
      const state = store.getState().products
      expect(state.loading).to.be.true
      expect(state.error).to.be.null
    })

    it('popula a lista quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchProducts.fulfilled.type, payload: mockProducts })
      const state = store.getState().products
      expect(state.loading).to.be.false
      expect(state.list).to.deep.equal(mockProducts)
    })

    it('define error quando rejected', () => {
      const store = makeStore()
      store.dispatch({
        type: fetchProducts.rejected.type,
        error: { message: 'Erro de rede' },
      })
      const state = store.getState().products
      expect(state.loading).to.be.false
      expect(state.error).to.equal('Erro de rede')
    })
  })

  describe('addProduct', () => {
    it('adiciona produto à lista quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchProducts.fulfilled.type, payload: mockProducts })
      const newProduct: Product = { id: 3, name: 'Sofá', price: 1500 }
      store.dispatch({ type: addProduct.fulfilled.type, payload: newProduct })
      const state = store.getState().products
      expect(state.list).to.have.length(3)
      expect(state.list[2]).to.deep.equal(newProduct)
    })
  })

  describe('editProduct', () => {
    it('atualiza produto existente quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchProducts.fulfilled.type, payload: mockProducts })
      const updated: Product = { id: 1, name: 'Cadeira Premium', price: 750 }
      store.dispatch({ type: editProduct.fulfilled.type, payload: updated })
      const state = store.getState().products
      expect(state.list[0]).to.deep.equal(updated)
      expect(state.list).to.have.length(2)
    })
  })

  describe('removeProduct', () => {
    it('remove produto da lista quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchProducts.fulfilled.type, payload: mockProducts })
      store.dispatch({ type: removeProduct.fulfilled.type, payload: 1 })
      const state = store.getState().products
      expect(state.list).to.have.length(1)
      expect(state.list[0].id).to.equal(2)
    })
  })
})
