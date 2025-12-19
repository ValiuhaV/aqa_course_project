import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,

    reporter: [['html', { outputFolder: process.env.PLAYWRIGHT_HTML_REPORT || 'playwright-report', open: 'never' }]],

    use: {
        trace: 'on-first-retry',
        baseURL: process.env.UI_URL || 'https://new.fophelp.pro',
        headless: process.env.CI ? true : false
    },

    projects: [
        {
            name: 'api',
            testDir: 'tests/api',
            workers: 1,
            use: { ...devices['Desktop Chrome'] }
        },
        {
            name: 'ui',
            testDir: 'tests/ui',
            use: { ...devices['Desktop Chrome'] }
        },
        {
            name: 'integration',
            testDir: 'tests/integration',
            workers: 1,
            use: { ...devices['Desktop Chrome'] }
        }
    ]
});
