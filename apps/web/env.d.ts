/**
 * Types for variables exposed to the client via .env files / process.env.
 * https://quasar.dev/quasar-cli-vite/handling-import-meta-env#type-inference
 */
interface ImportMetaEnv {
  readonly QCLI_API_BASE_URL?: string;
}
