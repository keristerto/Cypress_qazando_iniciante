const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'ruj4gs',
  allowCypressEnv: false,

  e2e: {
    baseUrl: "https://automationpratice.com.br/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
      this.defaultCommandTimeout=7000,
      this.viewportWidth=335
      this.viewportHeight=900

    },
  },
});
