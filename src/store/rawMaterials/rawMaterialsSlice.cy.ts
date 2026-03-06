import { configureStore } from '@reduxjs/toolkit'
import rawMaterialsReducer, {
  fetchRawMaterials,
  addRawMaterial,
  editRawMaterial,
  removeRawMaterial,
} from './rawMaterialsSlice'
import type { RawMaterial } from '../../types'

function makeStore() {
  return configureStore({ reducer: { rawMaterials: rawMaterialsReducer } })
}

const mockRawMaterials: RawMaterial[] = [
  { id: 1, name: 'Madeira', stockQuantity: 200 },
  { id: 2, name: 'Parafuso', stockQuantity: 1000 },
]

describe('rawMaterialsSlice', () => {
  describe('estado inicial', () => {
    it('possui list vazia, loading false e error null', () => {
      const store = makeStore()
      const state = store.getState().rawMaterials
      expect(state.list).to.deep.equal([])
      expect(state.loading).to.be.false
      expect(state.error).to.be.null
    })
  })

  describe('fetchRawMaterials', () => {
    it('define loading=true quando pending', () => {
      const store = makeStore()
      store.dispatch({ type: fetchRawMaterials.pending.type })
      const state = store.getState().rawMaterials
      expect(state.loading).to.be.true
    })

    it('popula lista quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchRawMaterials.fulfilled.type, payload: mockRawMaterials })
      const state = store.getState().rawMaterials
      expect(state.loading).to.be.false
      expect(state.list).to.deep.equal(mockRawMaterials)
    })

    it('define error quando rejected', () => {
      const store = makeStore()
      store.dispatch({
        type: fetchRawMaterials.rejected.type,
        error: { message: 'Falha ao buscar matérias-primas' },
      })
      const state = store.getState().rawMaterials
      expect(state.loading).to.be.false
      expect(state.error).to.equal('Falha ao buscar matérias-primas')
    })
  })

  describe('addRawMaterial', () => {
    it('adiciona item à lista quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchRawMaterials.fulfilled.type, payload: mockRawMaterials })
      const newItem: RawMaterial = { id: 3, name: 'Tinta', stockQuantity: 50 }
      store.dispatch({ type: addRawMaterial.fulfilled.type, payload: newItem })
      const state = store.getState().rawMaterials
      expect(state.list).to.have.length(3)
      expect(state.list[2]).to.deep.equal(newItem)
    })
  })

  describe('editRawMaterial', () => {
    it('atualiza item existente quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchRawMaterials.fulfilled.type, payload: mockRawMaterials })
      const updated: RawMaterial = { id: 1, name: 'Madeira Tratada', stockQuantity: 150 }
      store.dispatch({ type: editRawMaterial.fulfilled.type, payload: updated })
      const state = store.getState().rawMaterials
      expect(state.list[0]).to.deep.equal(updated)
    })
  })

  describe('removeRawMaterial', () => {
    it('remove item da lista quando fulfilled', () => {
      const store = makeStore()
      store.dispatch({ type: fetchRawMaterials.fulfilled.type, payload: mockRawMaterials })
      store.dispatch({ type: removeRawMaterial.fulfilled.type, payload: 2 })
      const state = store.getState().rawMaterials
      expect(state.list).to.have.length(1)
      expect(state.list[0].id).to.equal(1)
    })
  })
})
