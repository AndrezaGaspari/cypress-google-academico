describe('Suíte de testes Google Acadêmico', () => {

  it('Pesquisar tema e validar resultados', () => {

    // acessar site
    cy.visit('https://scholar.google.com.br')

    // digitar tema
    cy.get('input[name="q"]')
      .should('be.visible')
      .type('Prototipagem')

    // clicar em pesquisar
    cy.get('button[type="submit"]')
      .click()

    // validar resultados exibidos
    cy.get('#gs_res_ccl_mid')
      .should('be.visible')

    // screenshot com nome personalizado
    cy.screenshot('Pesquisa-Prototipagem-Google-Academico')

  })

})