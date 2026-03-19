import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'pdf-download-header',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.endsWith('.pdf')) {
            res.setHeader('Content-Disposition', 'attachment; filename="Rohan_Sangal_Resume.pdf"')
          }
          next()
        })
      },
    },
  ],
})
