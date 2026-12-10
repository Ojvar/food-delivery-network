// Quasar CLI (Vite) configuration
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app';

// Origin of the API, allowed in the Content-Security-Policy connect-src (index.html).
const apiOrigin = new URL(process.env['QCLI_API_BASE_URL'] ?? 'http://localhost:3000').origin;

export default defineConfig(() => {
  return {
    boot: [],
    css: ['app.css'],
    htmlVariables: { apiOrigin },
    extras: ['roboto-font', 'material-icons'],

    build: {
      target: {},
      typescript: {
        strict: true,
        vueShim: true,
      },
      vueRouterMode: 'hash',
    },

    devServer: {
      port: 9000,
      open: false,
    },

    framework: {
      config: {},
      plugins: [],
    },

    animations: [],
  };
});
