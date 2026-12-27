/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_SERVICE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
