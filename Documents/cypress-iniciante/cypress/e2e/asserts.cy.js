describe('asserts', () => {

  it('validar si el login aparece', () => {
    cy.visit('/')

    cy.get('.header-logo')

    cy.get('.fa-user')
      .click()

    cy.get('.account_form >h3')
      .should('be.visible')
      
    cy.get('.account_form >h3')
      .should('contain', 'Login')

       cy.get('.account_form >h3')
        .then((element) => {
          expect(element.text()).equal('Login')
        })

  })

})