import {defineConfig} from 'vite';
export default defineConfig({base:'./',resolve:{alias:{buffer:'buffer/'}},build:{rollupOptions:{output:{manualChunks:{react:['react','react-dom/client'],solana:['@solana/web3.js']}}}}});
