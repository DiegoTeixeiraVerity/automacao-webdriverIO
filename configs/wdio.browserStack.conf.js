export const config = {

    specs: [
        '../tests/validandoApp.test.js'
    ],

    exclude: [],
    maxInstances: 1,
    capabilities: [{
        'appium:platformName': 'Android',
        'appium:platformVersion': '16.0',
        'appium:deviceName': 'Pixel 6',
        'appium:automationName': 'UIAutomator2',
        'appium:app': 'bs://99a38da754106ef05c2307038b93f01487d6db9a'
    }],

    logLevel: 'error',
    waitforTimeout: 18000,
    connectionRetryCount: 3,
    services: ['browserstack'],
    type: "module",
    framework: 'mocha', 
        mochaOpts: {
            require: ['@babel/register'],
            timeout: 60000
    }
}