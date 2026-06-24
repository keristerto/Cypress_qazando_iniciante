describe('Get elementos', () => {
it ('obter elementos', () => {
     //get() = selecionar elementos
    cy.visit('/')
        .get('.header-logo')

    //contains() - encontrar elementos por texto
    cy.get('#top_header').as('titulo')
        .contains('Login')

    //find() - serve para encontarr elementos y diminuimos o escopo de busca
    cy.get('#top_header')
        .find('.fa-user')

    // as() - alias

    cy.get('@titulo')
        .find('.fa-user')
        

})

})