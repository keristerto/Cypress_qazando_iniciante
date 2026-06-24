import { faker } from '@faker-js/faker'
import home_page from '../support/pages/home_page'
import register_page from '../support/pages/register_page'

const screens = ['desktop', 'iphone-6', 'ipad-2']

screens.forEach(element => {
  describe('Cadastro de usuário', () => {
    beforeEach(() => {
      if(element != 'desktop'){
        cy.viewport(element)
      }
      home_page.acessRegisterPage()
  })

  it.skip('Validar campo nome vazio', () => {
    register_page.saveRegister()
    register_page.checkMessage('O campo nome deve ser prenchido')

     })

  it.skip('Validar campo e-mail vazio', () => {
    const name = faker.person.fullName()

    register_page.fillname(name)
    register_page.saveRegister()

    register_page.checkMessage('O campo e-mail deve ser prenchido corretamente')
  })

  it('Cadastrar usuário com dados válidos', () => {
    const name = faker.person.fullName()
    const email = faker.internet.email()
    const password = faker.internet.password()

    register_page.fillname(name)
    register_page.fillemail(email)
    register_page.fillpassword(password)

    register_page.saveRegister()
    register_page.checkRegisterSuccess(name)
   
  }
  )
})
})