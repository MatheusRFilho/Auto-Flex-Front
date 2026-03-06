import InputField from './InputField'

describe('InputField', () => {
  it('renderiza label e input corretamente', () => {
    cy.mount(<InputField label="Nome do Produto" value="" onChange={() => {}} />)
    cy.contains('label', 'Nome do Produto').should('be.visible')
    cy.get('input').should('exist')
  })

  it('exibe mensagem de erro quando passada', () => {
    cy.mount(
      <InputField
        label="Preço"
        value=""
        onChange={() => {}}
        error="Preço é obrigatório."
      />,
    )
    cy.contains('Preço é obrigatório.').should('be.visible')
    cy.get('input').should('have.class', 'border-red-400')
  })

  it('não exibe mensagem de erro quando não há erro', () => {
    cy.mount(<InputField label="Nome" value="Teste" onChange={() => {}} />)
    cy.get('p').should('not.exist')
  })

  it('permite digitar no campo', () => {
    const onChange = cy.stub().as('onChange')
    cy.mount(<InputField label="Nome" value="" onChange={onChange} />)
    cy.get('input').type('Produto A')
    cy.get('@onChange').should('have.been.called')
  })

  it('usa placeholder informado', () => {
    cy.mount(
      <InputField label="Estoque" value="" onChange={() => {}} placeholder="0,0000" />,
    )
    cy.get('input').should('have.attr', 'placeholder', '0,0000')
  })
})
