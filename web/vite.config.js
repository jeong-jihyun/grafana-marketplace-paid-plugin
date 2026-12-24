import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));

// 패널 코드는 plugin/src 하나뿐이고, 이 페이지는 그것을 그대로 불러다 쓴다.
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@panel': at('../plugin/src'), react: at('./node_modules/react'), 'react-dom': at('./node_modules/react-dom') } },
  server: { fs: { allow: [at('..')] } },
});
