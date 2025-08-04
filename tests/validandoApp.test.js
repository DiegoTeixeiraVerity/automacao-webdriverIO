import AppScreens from '../screens/appScreens/homeScreen.js'
import { assert } from "chai"
describe('Forms', async function () {

    it('Confere as labels que aparecem na tela "Forms".', async function () {
        await AppScreens.clickBtnForms()
        assert.equal(await AppScreens.getTextLblTitleFormComponents(), 'Form components')
        assert.equal(await AppScreens.getTextLblInputField(), 'Input field:')
        assert.equal(await AppScreens.getTextLblSwitch(), 'Switch:')
        assert.equal(await AppScreens.getTextBtnActive(), 'Active')
        assert.equal(await AppScreens.getTextBtnInactive(), 'Inactive')
        assert.equal(await AppScreens.getTextLblButtons(), 'Buttons')
    })

    it('Preenche o campo "Input field" e verifica a label "Click to turn the switch ON".', async function () {
        await AppScreens.clickBtnForms()
        assert.equal(await AppScreens.getTextLblYouHaveTyped(), 'You have typed:')
        assert.equal(await AppScreens.getTextLblSwitchOn(), 'Click to turn the switch ON')
    })

    it('Ativa o Feature Toggle e valida a label "Click to turn the switch OFF".', async function () {
        await AppScreens.clickBtnFeatureToggle()
        assert.equal(await AppScreens.getTextLblSwitchOff(), 'Click to turn the switch OFF')
    })
    
    it('Confirma as labels visíveis na tela "Home".', async function () {
        assert.equal(await AppScreens.getAttributeBtnHome(), 'Home', 'A label "Home" do menu de serviços não foi exibida!')
        assert.isFalse(await AppScreens.isDisplayedImgIo(), 'A imagem "I/O" da tela da "home" não foi exibida!')
        assert.isFalse(await AppScreens.isDisplayedImgAndroid(), 'A imagem "Android" da tela da "home" não foi exibida!')
    })
    
    it('Testa o clique no botão "Home".', async function () {
        await AppScreens.clickBtnLogin()
        await AppScreens.clickBtnHome()
    })
    
    it('Verifica se o botão "Login" está visível e funcional.', async function () {
        await AppScreens.clickBtnLogin()
        assert.equal(await AppScreens.getAttributeBtnLogin(), 'Login')
    })
    
    it('Exibe mensagens de erro ao enviar campos vazios no formulário de login.', async function () {
        await AppScreens.clickBtnLoginForm()
        assert.equal(await AppScreens.getTextLblInformativeMessageEmail(), 'Please enter a valid email address')
        assert.equal(await AppScreens.getTextLblInformativeMessagePassword(), 'Please enter at least 8 characters')
    })
    
    it('Confere as labels da seção "Login" dentro da tela principal de login.', async function () {
        await AppScreens.clickBtnLogin()
        assert.equal(await AppScreens.getAttributeBtnLogin(), 'Login')
        assert.equal(await AppScreens.getTextLblTitleLoginSignUpForm(), 'Login / Sign up Form')
        assert.equal(await AppScreens.getTextLblSubTitleLogin(1), 'Login')
        assert.equal(await AppScreens.getTextLblDescriptionLogin(), 'When the device has Touch/FaceID (iOS) or FingerPrint enabled a biometrics button will be shown to use and test the login.')
    })
    
    it('Realiza o preenchimento dos campos de email e senha e submete o login.', async function () {
        await AppScreens.addValueInpEmailLogin('DiegoQA@gmail.com')
        await AppScreens.addValueInpPasswordLogin('DiegoQASenior')
        await AppScreens.clickBtnLoginForm()
        await AppScreens.clickBtnOk()
    })
    
    it('Testa a funcionalidade da seção "Sign Up" dentro da tela de login.', async function () {
        assert.equal(await AppScreens.getTextLblSubTitleSignUp(), 'Sign up')
        await AppScreens.clickBtnSubTitleSignUp()
        await AppScreens.addValueInpEmailSignUp('DiegoQASenior@gmail.com')
        await AppScreens.addValueInpPasswordSignUp('DiegoQASenior')
        await AppScreens.addValueInpConfirmPasswordSignUp('DiegoQASenior')
    })
})
