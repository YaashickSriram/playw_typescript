import { defineConfig, devices } from "playwright/test";
import ENV from './src/configs/env'

const isCI = !!process.env.CI

export default defineConfig({

  testDir : './tests',
  outputDir : 'reports/test-results',
  globalSetup : '',

  forbidOnly : true,

  fullyParallel : true,
  workers : isCI ? 4 : undefined,
  retries : isCI ? 2 : 0,

  timeout : 60_000,
  expect : {timeout : 30_000},

  use : {
    baseURL : ENV.BASE_URL,
    trace : isCI ? 'retain-on-failure' : 'on-first-retry',
    screenshot : 'only-on-failure',
    video : 'retain-on-failure',
    actionTimeout : 15_000,
    navigationTimeout : 30_000
  },

  projects : [
    {
      name : 'ui-chrome',
      testDir : "./tests/ui",
      dependencies : ['setup'],
      use : {...devices['Desktop Chrome']}
    },
    {
      name : 'e2e',
      testDir : "./tests/e2e",
      dependencies : ['setup'],
      use : {...devices['Desktop Chrome']}
    },
    { name : 'api', testDir : './tests/api', dependencies : ['setup']},
    {name: 'unit', testDir : './tests/unit'}
  ],

  reporter : [
    ['list'],
    ['json'],
    ['html', {outputFolder : "reports/html", open : 'never'}],
    ['junit', { outputFile : "reports/junit/results.xml" }],
    ['allure-playwright', {resultsDir : "reports/allure-results", detail : true}]
  ]
})