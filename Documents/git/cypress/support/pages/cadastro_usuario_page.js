import { faker } from '@faker-js/faker'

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
export default{
    clicarCadastrar(){
        cy.get('#btnRegister')
            .click()
    },
    validarMensagemErro(mensagem){
        cy.get('.errorLabel')
            .then((element) => {
                expect(element).to.be.visible
                expect(element).to.have.text(mensagem)
            })
        },
    checkRegisterSuccess(name) {
        cy.get(elements.messages.sucessTitle)// configurado o timeout para aguardar a mensagem de sucesso aparecer (Cypress.config.js)
            .should('have.text', 'Cadastro realizado!')

        cy.get(elements.messages.sucessSubtitle, { timeout: 5000 })
            .should('have.text', `Bem-vindo ${name}`)
}  ,

    preencherCampoNome(nome){
        cy.get('#user')
            .type(nome)
         },
    preencherCampoEmail(email){
        cy.get('#email')
            .type(email)
         },
    preencherCampoSenha(senha){
        cy.get('#password')
            .type(senha)
    }
  
}
