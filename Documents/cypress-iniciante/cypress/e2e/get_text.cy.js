describe('Get Texts', () => {

  it('Obter textos de um elemento', () => {

    cy.visit('/')

    cy.get('.top_header_left > p')
      .then((element) => {
        console.log(element.text())
        element.hide(
            
        )
      })

  })

})