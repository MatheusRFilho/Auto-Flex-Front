import { useAppDispatch, useAppSelector, useToast } from '../../store/hooks'
import { fetchSuggestion, clearSuggestion } from '../../store/production/productionSlice'
import DataTable, { type Column } from '../../components/Table/DataTable'
import type { ProductionItem } from '../../types'
import { formatCurrency, formatQuantity } from '../../utils/formatters'

export default function ProductionPage() {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const { suggestion, loading, error } = useAppSelector((s) => s.production)

  async function handleCalculate() {
    try {
      await dispatch(fetchSuggestion()).unwrap()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao calcular sugestão.')
    }
  }

  const columns: Column<ProductionItem>[] = [
    { key: 'productName', header: 'Produto' },
    {
      key: 'quantity',
      header: 'Quantidade Sugerida',
      render: (row) => formatQuantity(row.quantity),
    },
    {
      key: 'productPrice',
      header: 'Preço Unitário',
      render: (row) => formatCurrency(row.productPrice),
    },
    {
      key: 'subtotal',
      header: 'Subtotal',
      render: (row) => formatCurrency(row.subtotal),
    },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Sugestão de Produção</h1>
          <p className="text-sm text-gray-500 mt-1">
            Calcula quantos produtos podem ser fabricados com o estoque atual
          </p>
        </div>
        <div className="flex gap-3">
          {suggestion && (
            <button
              onClick={() => dispatch(clearSuggestion())}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Limpar
            </button>
          )}
          <button
            onClick={handleCalculate}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent inline-block" />
            )}
            Calcular Sugestão
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {!suggestion && !loading && !error && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-5xl mb-4">🏭</div>
          <h2 className="text-lg font-semibold text-gray-600 mb-2">
            Nenhuma sugestão calculada ainda
          </h2>
          <p className="text-sm text-gray-400 max-w-sm">
            Clique em &quot;Calcular Sugestão&quot; para verificar quais produtos podem ser
            produzidos com o estoque atual de matérias-primas.
          </p>
        </div>
      )}

      {suggestion && (
        <>
          {suggestion.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-5xl mb-4">😔</div>
              <h2 className="text-lg font-semibold text-gray-600 mb-2">
                Estoque insuficiente
              </h2>
              <p className="text-sm text-gray-400 max-w-sm">
                Não há matérias-primas suficientes para produzir nenhum produto no momento.
              </p>
            </div>
          ) : (
            <>
              {/* Card de destaque do total */}
              <div className="mb-6 rounded-xl bg-blue-600 text-white px-6 py-5 flex items-center justify-between shadow-lg">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Valor Total de Produção</p>
                  <p className="text-3xl font-bold mt-1">
                    {formatCurrency(suggestion.totalValue)}
                  </p>
                </div>
                <div className="text-5xl opacity-30">💰</div>
              </div>

              <DataTable
                columns={columns}
                data={suggestion.items}
                getRowKey={(row) => row.productId}
                emptyMessage="Nenhum item na sugestão."
              />
            </>
          )}
        </>
      )}
    </div>
  )
}
