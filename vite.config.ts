import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { autoRouter, mockServer } from "@ali/vite-framework";
import pxtorem from "postcss-pxtorem";
import { visualizer } from "rollup-plugin-visualizer";

// const target = "https://tbxz.lipari.default.dev.gdapi.net/";
const target = "http://kobold.kobold.default.dev.gdapi.net/";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    autoRouter(),
    mockServer({ mock: true }),
    visualizer({ open: true, gzipSize: true, brotliSize: true }), // 构建分析插件
  ],
  resolve: {
    alias: {
      "@": path.resolve("src"),
    },
  },
  base: "./",
  server: {
    port: 8000,
    host: true,
    proxy: {
      "/api": {
        target: target,
        changeOrigin: true,
        secure: false,
      },
      "/gmeta": {
        target: target,
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    open: true,
    port: 8888,
  },
  build: {
    rollupOptions: {
      output: {
        assetFileNames: "assets/[name][extname]",
        entryFileNames: "[name].js",
      },
    },
    cssCodeSplit: false,
    target: "es2015",
  },
  css: {
    // postcss: {
    //   plugins: [
    //     pxtorem({
    //       rootValue: 16,
    //       unitPrecision: 5,
    //       propList: ["*"],
    //       selectorBlackList: [],
    //       replace: true,
    //       mediaQuery: false,
    //       minPixelValue: 0,
    //       exclude: /node_modules/i,
    //     }),
    //   ],
    // },
  },
});
