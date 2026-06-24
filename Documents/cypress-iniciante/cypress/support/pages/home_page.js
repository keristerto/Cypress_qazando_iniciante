export default{
    acessRegisterPage(){
      cy.visit('/')
      cy.get('.fa-user').click()
      cy.get('#createAccount').click()
      cy.get('#user')
        .should('be.visible')

    }
}