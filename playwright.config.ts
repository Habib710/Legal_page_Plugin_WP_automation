import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: 'http://habibtest.local',
    headless: false, 
    storageState: 'storageState.json',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});