import commonPage from '../support/pages/common_page'
import cadastroUsuarioPage from '../support/pages/cadastro_usuario_page'
import { cy, faker } from '@faker-js/faker'

describe('Cadastro de Usuário', () => {

  beforeEach(() => {
    commonPage.acessarCadastroUsuario()
  })

  it('campo Nome Vazio', () => {
    cadastroUsuarioPage.clicarCadastrar()
    cadastroUsuarioPage.validarMensagemErro(
      'O campo nome deve ser prenchido'
    )
  })

  it('campo E-mail Vazio', () => {
    const nome = faker.person.fullName()

    cadastroUsuarioPage.preencherCampoNome(nome)
    cadastroUsuarioPage.clicarCadastrar()

    cadastroUsuarioPage.validarMensagemErro(
      'O campo e-mail deve ser prenchido corretamente'
    )
  })

  it('campo E-mail Inválido', () => {
    const nome = faker.person.fullName()

    cadastroUsuarioPage.preencherCampoNome(nome)
    cadastroUsuarioPage.preencherCampoEmail(faker.person.fullName())

    cadastroUsuarioPage.clicarCadastrar()

    cadastroUsuarioPage.validarMensagemErro(
      'O campo e-mail deve ser prenchido corretamente'
    )
  })

  it('campo senha vazio', () => {
    const nome = faker.person.fullName()
    const email = faker.internet.email()

    cadastroUsuarioPage.preencherCampoNome(nome)
    cadastroUsuarioPage.preencherCampoEmail(email)

    cadastroUsuarioPage.clicarCadastrar()

    cadastroUsuarioPage.validarMensagemErro(
      'O campo senha deve ter pelo menos 6 dígitos'
    )
  })

  it('campo senha inválida', () => {
    const nome = faker.person.fullName()
    const email = faker.internet.email()

    cadastroUsuarioPage.preencherCampoNome(nome)
    cadastroUsuarioPage.preencherCampoEmail(email)
    cadastroUsuarioPage.preencherCampoSenha('123')

    cadastroUsuarioPage.clicarCadastrar()

    cadastroUsuarioPage.validarMensagemErro(
      'O campo senha deve ter pelo menos 6 dígitos'
    )
  })

  it.only('Cadastro com Sucesso', async() => {
    const nome = await faker.person.fullName()

    cadastroUsuarioPage.preencherCampoNome(nome)
    cadastroUsuarioPage.preencherCampoEmail(faker.internet.email())
    cadastroUsuarioPage.preencherCampoSenha('123456')

    cadastroUsuarioPage.clicarCadastrar()

    cadastroUsuarioPage.checkRegisterSuccess(nome)
  })

})