import { useEffect, useState } from 'react'
import DataTable, { type Column } from '../../components/Table/DataTable'
import Modal from '../../components/Modal/Modal'
import InputField from '../../components/Form/InputField'
import { useAppDispatch, useAppSelector, useToast } from '../../store/hooks'
import {
  fetchRawMaterials,
  addRawMaterial,
  editRawMaterial,
  removeRawMaterial,
} from '../../store/rawMaterials/rawMaterialsSlice'
import type { RawMaterial } from '../../types'
import { formatQuantity } from '../../utils/formatters'

interface RawMaterialFormData {
  name: string
  stockQuantity: string
}

export default function RawMaterialsPage() {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const { list, loading } = useAppSelector((s) => s.rawMaterials)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<RawMaterial | null>(null)
  const [form, setForm] = useState<RawMaterialFormData>({ name: '', stockQuantity: '' })
  const [formErrors, setFormErrors] = useState<Partial<RawMaterialFormData>>({})
  const [deleteConfirm, setDeleteConfirm] = useState<RawMaterial | null>(null)

  useEffect(() => {
    dispatch(fetchRawMaterials())
  }, [dispatch])

  function openCreate() {
    setEditingItem(null)
    setForm({ name: '', stockQuantity: '' })
    setFormErrors({})
    setModalOpen(true)
  }

  function openEdit(item: RawMaterial) {
    setEditingItem(item)
    setForm({ name: item.name, stockQuantity: String(item.stockQuantity) })
    setFormErrors({})
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingItem(null)
  }

  function validateForm(): boolean {
    const errors: Partial<RawMaterialFormData> = {}
    if (!form.name.trim()) errors.name = 'Nome é obrigatório.'
    const qty = parseFloat(form.stockQuantity)
    if (!form.stockQuantity || isNaN(qty) || qty < 0)
      errors.stockQuantity = 'Quantidade inválida.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateForm()) return
    const payload = {
      name: form.name.trim(),
      stockQuantity: parseFloat(form.stockQuantity),
    }
    try {
      if (editingItem) {
        await dispatch(editRawMaterial({ id: editingItem.id, payload })).unwrap()
        toast.success('Matéria-prima atualizada com sucesso!')
      } else {
        await dispatch(addRawMaterial(payload)).unwrap()
        toast.success('Matéria-prima criada com sucesso!')
      }
      closeModal()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar matéria-prima.')
    }
  }

  async function handleDelete(item: RawMaterial) {
    try {
      await dispatch(removeRawMaterial(item.id)).unwrap()
      toast.success('Matéria-prima excluída com sucesso!')
      setDeleteConfirm(null)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao excluir matéria-prima.')
    }
  }

  const columns: Column<RawMaterial>[] = [
    { key: 'id', header: '#' },
    { key: 'name', header: 'Nome' },
    {
      key: 'stockQuantity',
      header: 'Estoque',
      render: (row) => formatQuantity(row.stockQuantity),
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
          <h1 className="text-2xl font-bold text-gray-800">Matérias-Primas</h1>
          <p className="text-sm text-gray-500 mt-1">Gerencie o estoque de matérias-primas</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Nova Matéria-Prima
        </button>
      </div>

      <DataTable
        columns={columns}
        data={list}
        loading={loading}
        getRowKey={(r) => r.id}
        emptyMessage="Nenhuma matéria-prima cadastrada."
      />

      <Modal
        open={modalOpen}
        title={editingItem ? `Editar: ${editingItem.name}` : 'Nova Matéria-Prima'}
        onClose={closeModal}
        size="md"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputField
            label="Nome"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={formErrors.name}
            placeholder="Ex: Madeira"
          />
          <InputField
            label="Quantidade em Estoque"
            type="number"
            step="0.0001"
            min="0"
            value={form.stockQuantity}
            onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
            error={formErrors.stockQuantity}
            placeholder="0"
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
              {editingItem ? 'Salvar Alterações' : 'Criar Matéria-Prima'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={deleteConfirm !== null}
        title="Confirmar Exclusão"
        onClose={() => setDeleteConfirm(null)}
        size="md"
      >
        <p className="text-gray-700 mb-6">
          Tem certeza que deseja excluir{' '}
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
