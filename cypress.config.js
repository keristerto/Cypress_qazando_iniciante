const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'ruj4gs',
  allowCypressEnv: false,

  e2e: {
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
    charts: true,
    reportTitle: 'Projeto do curso de cypress',
    reportPageTitle: 'Projeto do curso de cypress',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
    baseUrl: "https://automationpratice.com.br/",
    defaultCommandTimeout: 5000,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});
