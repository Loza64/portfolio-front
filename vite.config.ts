import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import Generouted from '@generouted/react-router/plugin'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig(({ mode }) => {
  if (!URL.canParse(loadEnv(mode, process.cwd()).VITE_API_SERVICE ?? '')) {
    throw new Error(
      'VITE_API_SERVICE falta en .env o no es una URL completa, con http:// o https://'
    )
  }

  return {
    plugins: [react(), Generouted(), tsconfigPaths()],
    server: { port: 4200 },
  }
})
