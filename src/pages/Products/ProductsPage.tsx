import { useEffect, useState } from 'react'
import DataTable, { type Column } from '../../components/Table/DataTable'
import Modal from '../../components/Modal/Modal'
import InputField from '../../components/Form/InputField'
import SelectField from '../../components/Form/SelectField'
import { useAppDispatch, useAppSelector, useToast } from '../../store/hooks'
import { fetchProducts, addProduct, editProduct, removeProduct } from '../../store/products/productsSlice'
import { fetchRawMaterials } from '../../store/rawMaterials/rawMaterialsSlice'
import {
  fetchIngredients,
  createIngredient,
  changeIngredient,
  deleteIngredient,
} from '../../store/ingredients/ingredientsSlice'
import type { Product, Ingredient } from '../../types'
import { formatCurrency, formatQuantity } from '../../utils/formatters'

interface ProductFormData {
  name: string
  price: string
}

export default function ProductsPage() {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const { list: products, loading } = useAppSelector((s) => s.products)
  const { list: rawMaterials } = useAppSelector((s) => s.rawMaterials)
  const ingredientsByProduct = useAppSelector((s) => s.ingredients.byProductId)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form, setForm] = useState<ProductFormData>({ name: '', price: '' })
  const [formErrors, setFormErrors] = useState<Partial<ProductFormData>>({})

  const [deleteConfirm, setDeleteConfirm] = useState<Product | null>(null)

  const [newIngredientRawId, setNewIngredientRawId] = useState('')
  const [newIngredientQty, setNewIngredientQty] = useState('')
  const [editingIngredient, setEditingIngredient] = useState<{ id: number; quantity: string } | null>(null)

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchRawMaterials())
  }, [dispatch])

  function openCreate() {
    setEditingProduct(null)
    setForm({ name: '', price: '' })
    setFormErrors({})
    setNewIngredientRawId('')
    setNewIngredientQty('')
    setEditingIngredient(null)
    setModalOpen(true)
  }

  function openEdit(product: Product) {
    setEditingProduct(product)
    setForm({ name: product.name, price: String(product.price) })
    setFormErrors({})
    setNewIngredientRawId('')
    setNewIngredientQty('')
    setEditingIngredient(null)
    dispatch(fetchIngredients(product.id))
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingProduct(null)
  }

  function validateForm(): boolean {
    const errors: Partial<ProductFormData> = {}
    if (!form.name.trim()) errors.name = 'Nome é obrigatório.'
    const price = parseFloat(form.price)
    if (!form.price || isNaN(price) || price < 0) errors.price = 'Preço inválido.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateForm()) return
    const payload = { name: form.name.trim(), price: parseFloat(form.price) }
    try {
      if (editingProduct) {
        await dispatch(editProduct({ id: editingProduct.id, payload })).unwrap()
        toast.success('Produto atualizado com sucesso!')
      } else {
        await dispatch(addProduct(payload)).unwrap()
        toast.success('Produto criado com sucesso!')
      }
      closeModal()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar produto.')
    }
  }

  async function handleDelete(product: Product) {
    try {
      await dispatch(removeProduct(product.id)).unwrap()
      toast.success('Produto excluído com sucesso!')
      setDeleteConfirm(null)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao excluir produto.')
    }
  }

  async function handleAddIngredient(e: React.FormEvent) {
    e.preventDefault()
    if (!editingProduct || !newIngredientRawId || !newIngredientQty) return
    const qty = parseFloat(newIngredientQty)
    if (isNaN(qty) || qty <= 0) return
    try {
      await dispatch(
        createIngredient({
          productId: editingProduct.id,
          rawMaterialId: parseInt(newIngredientRawId),
          quantity: qty,
        }),
      ).unwrap()
      toast.success('Ingrediente adicionado!')
      setNewIngredientRawId('')
      setNewIngredientQty('')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao adicionar ingrediente.')
    }
  }

  async function handleUpdateIngredient(ingredient: Ingredient) {
    if (!editingProduct || !editingIngredient) return
    const qty = parseFloat(editingIngredient.quantity)
    if (isNaN(qty) || qty <= 0) return
    try {
      await dispatch(
        changeIngredient({
          productId: editingProduct.id,
          ingredientId: ingredient.id,
          quantity: qty,
        }),
      ).unwrap()
      toast.success('Quantidade atualizada!')
      setEditingIngredient(null)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao atualizar ingrediente.')
    }
  }

  async function handleRemoveIngredient(ingredientId: number) {
    if (!editingProduct) return
    try {
      await dispatch(
        deleteIngredient({ productId: editingProduct.id, ingredientId }),
      ).unwrap()
      toast.success('Ingrediente removido!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao remover ingrediente.')
    }
  }

  const productIngredients = editingProduct
    ? (ingredientsByProduct[editingProduct.id] ?? [])
    : []

  const rawMaterialOptions = rawMaterials.map((r) => ({
    value: r.id,
    label: `${r.name} (estoque: ${formatQuantity(r.stockQuantity)})`,
  }))

  const columns: Column<Product>[] = [
    { key: 'id', header: '#' },
    { key: 'name', header: 'Nome' },
    {
      key: 'price',
      header: 'Preço',
      render: (row) => formatCurrency(row.price),
    },
    {
      key: 'actions',
      header: 'Ações',
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => openEdit(row)}
            className="px-3 py-1 text-xs font-medium rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
          >
            Editar
          </button>
          <button
            onClick={() => setDeleteConfirm(row)}
            className="px-3 py-1 text-xs font-medium rounded-md bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
          >
            Excluir
          </button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Produtos</h1>
          <p className="text-sm text-gray-500 mt-1">Gerencie o catálogo de produtos</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Novo Produto
        </button>
      </div>

      <DataTable
        columns={columns}
        data={products}
        loading={loading}
        getRowKey={(r) => r.id}
        emptyMessage="Nenhum produto cadastrado."
      />

      {/* Modal criar/editar */}
      <Modal
        open={modalOpen}
        title={editingProduct ? `Editar: ${editingProduct.name}` : 'Novo Produto'}
        onClose={closeModal}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputField
            label="Nome"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={formErrors.name}
            placeholder="Ex: Cadeira Executiva"
          />
          <InputField
            label="Preço (R$)"
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            error={formErrors.price}
            placeholder="0,00"
          />
          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {editingProduct ? 'Salvar Alterações' : 'Criar Produto'}
            </button>
          </div>
        </form>

        {/* Seção de ingredientes (somente em edição) */}
        {editingProduct && (
          <div className="mt-6 border-t border-gray-200 pt-6">
            <h3 className="text-base font-semibold text-gray-700 mb-4">
              Ingredientes / Matérias-Primas
            </h3>

            {productIngredients.length > 0 ? (
              <div className="overflow-x-auto rounded-lg border border-gray-200 mb-4">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase">
                        Matéria-Prima
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase">
                        Quantidade
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {productIngredients.map((ing) => (
                      <tr key={ing.id} className="hover:bg-gray-50">
                        <td className="px-3 py-2 text-gray-700">{ing.rawMaterialName}</td>
                        <td className="px-3 py-2 text-gray-700">
                          {editingIngredient?.id === ing.id ? (
                            <input
                              type="number"
                              step="0.0001"
                              min="0"
                              className="w-24 border border-gray-300 rounded px-2 py-1 text-sm"
                              value={editingIngredient.quantity}
                              onChange={(e) =>
                                setEditingIngredient({ id: ing.id, quantity: e.target.value })
                              }
                            />
                          ) : (
                            formatQuantity(ing.quantity)
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex gap-2">
                            {editingIngredient?.id === ing.id ? (
                              <>
                                <button
                                  onClick={() => handleUpdateIngredient(ing)}
                                  className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200"
                                >
                                  Salvar
                                </button>
                                <button
                                  onClick={() => setEditingIngredient(null)}
                                  className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
                                >
                                  Cancelar
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() =>
                                    setEditingIngredient({
                                      id: ing.id,
                                      quantity: String(ing.quantity),
                                    })
                                  }
                                  className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                                >
                                  Editar
                                </button>
                                <button
                                  onClick={() => handleRemoveIngredient(ing.id)}
                                  className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200"
                                >
                                  Remover
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-gray-400 mb-4">Nenhum ingrediente cadastrado ainda.</p>
            )}

            <form onSubmit={handleAddIngredient} className="flex flex-wrap gap-3 items-end">
              <div className="flex-1 min-w-40">
                <SelectField
                  label="Matéria-Prima"
                  options={rawMaterialOptions}
                  value={newIngredientRawId}
                  onChange={(e) => setNewIngredientRawId(e.target.value)}
                />
              </div>
              <div className="w-32">
                <InputField
                  label="Quantidade"
                  type="number"
                  step="0.0001"
                  min="0"
                  value={newIngredientQty}
                  onChange={(e) => setNewIngredientQty(e.target.value)}
                  placeholder="0"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
              >
                + Adicionar
              </button>
            </form>
          </div>
        )}
      </Modal>

      {/* Modal de confirmação de exclusão */}
      <Modal
        open={deleteConfirm !== null}
        title="Confirmar Exclusão"
        onClose={() => setDeleteConfirm(null)}
        size="md"
      >
        <p className="text-gray-700 mb-6">
          Tem certeza que deseja excluir o produto{' '}
          <strong>{deleteConfirm?.name}</strong>? Esta ação não pode ser desfeita.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setDeleteConfirm(null)}
            className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Cancelar
          </button>
          <button
            onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            className="px-4 py-2 text-sm text-white bg-red-600 rounded-lg hover:bg-red-700"
          >
            Excluir
          </button>
        </div>
      </Modal>
    </div>
  )
}
