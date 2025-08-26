import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Cargar variables de entorno
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [react()],
    define: {
      // Hacer que las variables de entorno estén disponibles en la aplicación
      'process.env': env
    },
    build: {
      // Configuración para procesar el HTML con variables de entorno
      rollupOptions: {
        plugins: [
          {
            name: 'html-env',
            transformIndexHtml(html) {
              return html.replace(/%-(.*?)%>/g, (match, p1) => {
                return env[p1] || match
              })
            }
          }
        ]
      }
    }
  }
})