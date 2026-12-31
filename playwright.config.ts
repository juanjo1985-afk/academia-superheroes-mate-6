import { defineConfig } from '@playwright/test';

/**
 * Dispositivos emulados pedidos por Juanjo (31 dic 2026):
 * - Huawei Mate 8 (principal): pantalla física 1080×1920; viewport CSS
 *   aproximado 360×640 con DPR 3, Chrome Android.
 * - iPhone 14: 390×844 CSS, DPR 3, WebKit (Safari iOS).
 * - Samsung Tab 10: modelo ambiguo; se asume una Galaxy Tab de 10"
 *   con viewport CSS aproximado 800×1280 y DPR 2, Chrome Android.
 * Es emulación de viewport/motor, no prueba en dispositivo físico.
 */
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 600_000,
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'huawei-mate-8',
      use: {
        browserName: 'chromium',
        viewport: { width: 360, height: 640 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        userAgent:
          'Mozilla/5.0 (Linux; Android 6.0.1; HUAWEI NXT-L29) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
      },
    },
    {
      name: 'iphone-14',
      use: {
        browserName: 'webkit',
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        userAgent:
          'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      },
    },
    {
      name: 'samsung-tab-10',
      use: {
        browserName: 'chromium',
        viewport: { width: 800, height: 1280 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        userAgent:
          'Mozilla/5.0 (Linux; Android 13; SM-X200) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    },
  ],
  webServer: {
    command: 'npm run preview -- --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
