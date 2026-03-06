import DataTable, { type Column } from './DataTable'
import type { Product } from '../../types'

const mockProducts: Product[] = [
  { id: 1, name: 'Cadeira Executiva', price: 850 },
  { id: 2, name: 'Mesa de Escritório', price: 1200 },
]

const columns: Column<Product>[] = [
  { key: 'id', header: '#' },
  { key: 'name', header: 'Nome' },
  { key: 'price', header: 'Preço', render: (row) => `R$ ${row.price.toFixed(2)}` },
]

describe('DataTable', () => {
  it('renderiza cabeçalhos das colunas', () => {
    cy.mount(
      <DataTable columns={columns} data={mockProducts} getRowKey={(r) => r.id} />,
    )
    cy.contains('th', '#').should('be.visible')
    cy.contains('th', 'Nome').should('be.visible')
    cy.contains('th', 'Preço').should('be.visible')
  })

  it('renderiza linhas com os dados corretos', () => {
    cy.mount(
      <DataTable columns={columns} data={mockProducts} getRowKey={(r) => r.id} />,
    )
    cy.contains('Cadeira Executiva').should('be.visible')
    cy.contains('Mesa de Escritório').should('be.visible')
    cy.contains('R$ 850.00').should('be.visible')
    cy.contains('R$ 1200.00').should('be.visible')
  })

  it('exibe mensagem quando não há dados', () => {
    cy.mount(
      <DataTable
        columns={columns}
        data={[]}
        getRowKey={(r) => r.id}
        emptyMessage="Nenhum produto encontrado."
      />,
    )
    cy.contains('Nenhum produto encontrado.').should('be.visible')
  })

  it('exibe spinner de carregamento quando loading=true', () => {
    cy.mount(
      <DataTable
        columns={columns}
        data={[]}
        loading
        getRowKey={(r) => r.id}
      />,
    )
    cy.contains('Carregando...').should('be.visible')
    cy.get('table').should('not.exist')
  })
})
