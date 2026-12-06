const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:3000',
    specPattern: 'src/cypress/integration/**/*.spec.js',
    supportFile: 'src/cypress/support/index.js',
    fixturesFolder: 'src/cypress/fixtures',
    watchForFileChanges: false,
  },
});
