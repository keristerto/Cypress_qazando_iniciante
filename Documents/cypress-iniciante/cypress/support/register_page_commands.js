const elements={
  buttons:{
    register:'#btnRegister'
},
fields:{
  name:'#user',
  email:'#email',
  password:'#password',

},
messages:{
  errorLabel:'#errorLabel' ,
  sucessTitle:'.swal2-title',
  sucessSubtitle:'#swal2-html-container'

}
}

// Açoes /métodos/ Funcoes
Cypress.Commands.add('saveRegister', () => {
  cy.get(elements.buttons.register).click()
})

Cypress.Commands.add('fillname', (name) => {
  cy.get(elements.fields.name).type(name)
})

Cypress.Commands.add('fillemail', (email) => {
  cy.get(elements.fields.email).type(email)
})

Cypress.Commands.add('fillpassword', (password) => {
  cy.get(elements.fields.password).type(password)
})

Cypress.Commands.add('checkMessage', (message) => {
  cy.get(elements.messages.errorLabel).should('have.text', message)
})

Cypress.Commands.add('checkRegisterSuccess', (name) => {
  cy.get(elements.messages.sucessTitle)// configurado o timeout para aguardar a mensagem de sucesso aparecer (Cypress.config.js)
    .should('have.text', 'Cadastro realizado!')

  cy.get(elements.messages.sucessSubtitle, { timeout: 5000 })
    .should('have.text', `Bem-vindo ${name}`)
})