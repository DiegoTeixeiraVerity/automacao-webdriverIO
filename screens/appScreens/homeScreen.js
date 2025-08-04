class AppScreens {

    async getTextLblTitleFormComponents() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Form components"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Form components"]').getText()
    }

    async getTextLblInputField() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Input field:"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Input field:"]').getText()
    }

    async addValueInpField(value) {
        await (driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="text-input"]')
            : $('//XCUIElementTypeTextField[@name="text-input"]')).addValue(value)
    }

    async getTextLblYouHaveTyped() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="You have typed:"]').getText()
            : $('//XCUIElementTypeStaticText[@name="You have typed:"]').getText()
    }

    async getTextLblSwitch() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Switch:"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Switch:"]').getText()
    }

    async clickBtnFeatureToggle() {
        await (driver.isAndroid
            ? $('//android.widget.Switch[@content-desc="switch"]')
            : $('//XCUIElementTypeSwitch[@name="switch"]')).click()
    }

    async getTextLblSwitchOn() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Click to turn the switch ON"]').getText()
            : $('//XCUIElementTypeStaticText[@label="Click to turn the switch ON"]').getText()
    }

    async getTextLblSwitchOff() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Click to turn the switch OFF"]').getText()
            : $('//XCUIElementTypeStaticText[@label="Click to turn the switch OFF"]').getText()
    }

    async getTextLblButtons() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Buttons"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Buttons"]').getText()
    }

    async getTextBtnActive() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Active"]').getText()
            : $('//XCUIElementTypeOther[@name="Active"]').getText()
    }

    async clickBtnActive() {
        await (driver.isAndroid
            ? $('//android.widget.TextView[@text="Active"]')
            : $('//XCUIElementTypeOther[@name="Active"]')).click()
    }

    async getTextBtnInactive() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Inactive"]').getText()
            : $('//XCUIElementTypeOther[@name="Inactive"]').getText()
    }

    async clickBtnInactive() {
        await (driver.isAndroid
            ? $('//android.widget.TextView[@text="Inactive"]')
            : $('//XCUIElementTypeOther[@name="Inactive"]')).click()
    }

    async isDisplayedImgDemoApp() {
        return driver.isAndroid
            ? $('//android.widget.ScrollView[@content-desc="Home-screen"]/android.view.ViewGroup/android.widget.ImageView[1]').isDisplayed()
            : $('//XCUIElementTypeOther[@name="WEBDRIVER Demo app for the appium-boilerplate"]/XCUIElementTypeOther[1]/XCUIElementTypeImage').isDisplayed()
    }

    async getTextLblWebdriver() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="WEBDRIVER"]').getText()
            : $('//XCUIElementTypeStaticText[@name="WEBDRIVER"]').getText()
    }

    async isDisplayedImgIo() {
        return driver.isAndroid
            ? $('//android.widget.ScrollView[@content-desc="Home-screen"]/android.view.ViewGroup/android.widget.ImageView[2]').isDisplayed()
            : $('//XCUIElementTypeOther[@name="WEBDRIVER"]/XCUIElementTypeOther/XCUIElementTypeImage').isDisplayed()
    }

    async getTextLblDemoApp() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Demo app for the appium-boilerplate"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Demo app for the appium-boilerplate"]').getText()
    }

    async isDisplayedImgApple() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="󰀵"]').isDisplayed()
            : $('//XCUIElementTypeStaticText[@name="󰀵"]').isDisplayed()
    }

    async isDisplayedImgAndroid() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="󰀲"]').isDisplayed()
            : $('//XCUIElementTypeStaticText[@name="󰀲"]').isDisplayed()
    }

    async getTextLblSupport() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Support"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Support"]').getText()
    }

    async getTextLblTitleLoginSignUpForm() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Login / Sign up Form"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Login / Sign up Form"]').getText()
    }

    async getTextLblSubTitleLogin(position) {
        return driver.isAndroid
            ? $(`//android.widget.TextView[@text="Login"][${position}]`).getText()
            : $$('//XCUIElementTypeStaticText[@name="Login"]')[position - 1].getText()
    }

    async addValueInpEmailLogin(value) {
        await (driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-email"]')
            : $('//XCUIElementTypeTextField[@name="input-email"]')).addValue(value)
    }

    async getTextInpEmailLogin() {
        return driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-email"]').getText()
            : $('//XCUIElementTypeTextField[@name="input-email"]').getText()
    }

    async addValueInpPasswordLogin(value) {
        await (driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-password"]')
            : $('//XCUIElementTypeSecureTextField[@name="input-password"]')).addValue(value)
    }

    async getTextInpPasswordLogin() {
        return driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-password"]').getText()
            : $('//XCUIElementTypeSecureTextField[@name="input-password"]').getText()
    }

    async getTextLblDescriptionLogin() {
        return driver.isAndroid
            ? $('//android.widget.TextView[contains(@text, "When the device")]').getText()
            : $('//XCUIElementTypeStaticText[contains(@name, "When the device")]').getText()
    }

    async clickBtnLoginForm() {
        await (driver.isAndroid
            ? $('//android.view.ViewGroup[@content-desc="button-LOGIN"]/android.view.ViewGroup')
            : $('(//XCUIElementTypeOther[@name="LOGIN"])[2]')).click()
    }

    async clickBtnOk() {
        if (driver.isAndroid) {
            await $('//android.widget.Button[@text="OK"]').click()
        } else {
            console.log('O botão OK não será clicado no iOS.')
        }
    }

    async getTextLblInformativeMessageEmail() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Please enter a valid email address"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Please enter a valid email address"]').getText()
    }

    async getTextLblInformativeMessagePassword() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Please enter at least 8 characters"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Please enter at least 8 characters"]').getText()
    }

    async getTextLblSubTitleSignUp() {
        return driver.isAndroid
            ? $('//android.widget.TextView[@text="Sign up"]').getText()
            : $('//XCUIElementTypeStaticText[@name="Sign up"]').getText()
    }

    async clickBtnSubTitleSignUp() {
        await (driver.isAndroid
            ? $('//android.widget.TextView[@text="Sign up"]')
            : $('//XCUIElementTypeStaticText[@name="Sign up"]')).click()
    }

    async addValueInpEmailSignUp(email) {
        await (driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-email"]')
            : $('//XCUIElementTypeTextField[@name="input-email"]')).addValue(email)
    }

    async getTextInpEmailSignUp() {
        return this.getTextInpEmailLogin()
    }

    async addValueInpPasswordSignUp(password) {
        await (driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-password"]')
            : $('//XCUIElementTypeSecureTextField[@name="input-password"]')).addValue(password)
    }

    async getTextInpPasswordSignUp() {
        return this.getTextInpPasswordLogin()
    }

    async addValueInpConfirmPasswordSignUp(password) {
        await (driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-repeat-password"]')
            : $('//XCUIElementTypeSecureTextField[@name="input-repeat-password"]')).addValue(password)
    }

    async getTextInpConfirmPasswordSignUp() {
        return driver.isAndroid
            ? $('//android.widget.EditText[@content-desc="input-repeat-password"]').getText()
            : $('//XCUIElementTypeSecureTextField[@name="input-repeat-password"]').getText()
    }

    async getTextBtnSignUp() {
        return driver.isAndroid
            ? $('//android.view.ViewGroup[@content-desc="button-SIGN UP"]/android.view.ViewGroup').getText()
            : $('(//XCUIElementTypeOther[@name="SIGN UP"])[2]').getText()
    }

    async clickBtnSignUp() {
        await (driver.isAndroid
            ? $('//android.view.ViewGroup[@content-desc="button-SIGN UP"]/android.view.ViewGroup')
            : $('(//XCUIElementTypeOther[@name="SIGN UP"])[2]')).click()
    }

    async getAttributeBtnHome() {
        return driver.isAndroid
            ? $('//android.view.View[@content-desc="Home"]').getAttribute('content-desc')
            : $('//XCUIElementTypeButton[@name="Home"]').getAttribute('label')
    }

    async getAttributeBtnLogin() {
        return driver.isAndroid
            ? $('//android.view.View[@content-desc="Login"]').getAttribute('content-desc')
            : $('//XCUIElementTypeButton[@name="Login"]').getAttribute('label')
    }

    async getAttributeBtnWebview() {
        return driver.isAndroid
            ? $('//android.view.View[@content-desc="Webview"]').getAttribute('content-desc')
            : $('//XCUIElementTypeButton[@name="Webview"]').getAttribute('label')
    }

    async getAttributeBtnForms() {
        return driver.isAndroid
            ? $('//android.view.View[@content-desc="Forms"]').getAttribute('content-desc')
            : $('//XCUIElementTypeButton[@name="Forms"]').getAttribute('label')
    }

    async getAttributeBtnSwipe() {
        return driver.isAndroid
            ? $('//android.view.View[@content-desc="Swipe"]').getAttribute('content-desc')
            : $('//XCUIElementTypeButton[@name="Swipe"]').getAttribute('label')
    }

    async getAttributeBtnDrag() {
        return driver.isAndroid
            ? $('//android.view.View[@content-desc="Drag"]').getAttribute('content-desc')
            : $('//XCUIElementTypeButton[@name="Drag"]').getAttribute('label')
    }

    async clickBtnHome() {
        await (driver.isAndroid
            ? $('//android.view.View[@content-desc="Home"]')
            : $('//XCUIElementTypeButton[@name="Home"]')).click()
    }

    async clickBtnLogin() {
        await (driver.isAndroid
            ? $('//android.view.View[@content-desc="Login"]')
            : $('//XCUIElementTypeButton[@name="Login"]')).click()
    }

    async clickBtnWebview() {
        await (driver.isAndroid
            ? $('//android.view.View[@content-desc="Webview"]')
            : $('//XCUIElementTypeButton[@name="Webview"]')).click()
    }

    async clickBtnForms() {
        await (driver.isAndroid
            ? $('//android.view.View[@content-desc="Forms"]')
            : $('//XCUIElementTypeButton[@name="Forms"]')).click()
    }

    async clickBtnSwipe() {
        await (driver.isAndroid
            ? $('//android.view.View[@content-desc="Swipe"]')
            : $('//XCUIElementTypeButton[@name="Swipe"]')).click()
    }

    async clickBtnDrag() {
        await (driver.isAndroid
            ? $('//android.view.View[@content-desc="Drag"]')
            : $('//XCUIElementTypeButton[@name="Drag"]')).click()
    }

    async isSelectedBtnHome() {
        return driver.isAndroid
            ? $('//android.view.View[@content-desc="Home"]').isSelected()
            : $('//XCUIElementTypeButton[@name="Home"]').isSelected()
    }

    async isSelectedBtnLogin() {
        return driver.isAndroid
            ? $('//android.view.ViewGroup[@content-desc="button-LOGIN"]/android.view.ViewGroup').isSelected()
            : $('(//XCUIElementTypeOther[@name="LOGIN"])[2]').isSelected()
    }
}

export default new AppScreens()