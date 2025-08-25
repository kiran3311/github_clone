import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',  // Listen on all network interfaces (your IP)
    port: 5173,       // You can change the port if needed
    strictPort: true, // Ensures Vite fails if port 5173 is in use
  },
})
