describe('Interações', () => {

  it('digitar em um campo', () => {

    cy.visit('/')

    cy.get('.header-logo')

    cy.get('.form-control')
      .type('kterto@gmail.com{enter}')

  })

  it('clicar em um botão', () => {

    cy.visit('/')

    cy.get('.header-logo')

    cy.get('.fa-user')
      .click()

    // duplo clique
    // cy.get('.fa-user').dblclick()

    // clique direito
    // cy.get('.fa-user').rightclick()

  })

  it('selectar um item em um dropdown', () => {
    cy.visit('/')
    cy.get('.header-logo')
    cy.get('.footer_one_widget')
      .contains('Checkout View Two')
      .click()
    cy.get('#country')
      .select('Colombia')

  })

  it.only('Checkbox y radiobutton', () => {
    cy.visit('/')
    cy.get('.header-logo')
    cy.get('.footer_one_widget')
      .contains('Checkout View One')
      .click()
    cy.get('#materialUnchecked')
      .check()
      .uncheck()
    cy.get('#css')
      .check()
  })

})