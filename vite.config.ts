import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vitejs.dev/config/
export default defineConfig({
  // === AÑADIR/VERIFICAR ESTA PROPIEDAD ===
  // Esto obliga a Vite a servir la aplicación desde la raíz.
  base: '/', 
  // ======================================
  plugins: [
    react(),
    tsconfigPaths() 
  ],
});