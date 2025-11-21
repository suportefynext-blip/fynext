// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Garante que o Node.js saiba onde está o diretório atual
const __dirname = path.resolve();

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Mapeia o alias "@/" para a pasta "src" do seu projeto.
      // Assim, '@/components' resolve para 'C:/.../fynext/src/components'
      '@': path.resolve(__dirname, './src'),
    },
  },
});