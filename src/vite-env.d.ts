/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CREATOR_ADDRESS: string
  readonly VITE_USDC_BASE_ADDRESS: string
  readonly VITE_ENCRYPTION_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
