import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";
import fs from "fs";
function getOutputDir(mode: string) {
  if (mode === "test") {
    return "dist-test";
  } else {
    return "dist";
  }
}
export default defineConfig(({ mode }) => {
  const certDir = path.resolve(__dirname, "cert");
  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      outDir: getOutputDir(mode),
      target:"es2020"
    },
    server: {
      host: "0.0.0.0",
      port: 443,
      hmr: {
        host: "index-dev.cfnet.org.cn",
      },
      https: {
        key: fs.readFileSync(path.join(certDir, "cert.key")),
        cert: fs.readFileSync(path.join(certDir, "cert.crt")),
        ca: fs.readFileSync(path.join(certDir, "ca.crt")),
      },
      proxy: {
        "/agui": {
          target: "http://index-dev.cfnet.org.cn:8080",
          changeOrigin: true,
        },
        // "/experapi": {
        //   target: "https://experience-admin.cfnet.org.cn",
        //   changeOrigin: true,
        //   secure: false,
        //   rewrite: (path) => path.replace(/^\/experapi/, ""),
        // },
        "/experapi": {
          target: "https://chart-test-admin.cfnet.org.cn",
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/experapi/, ""),
        },
        // "/experapi": {
        //   target: "http://10.10.10.161",

          
        //   changeOrigin: true,
        //   secure: false,
        //   rewrite: (path) => path.replace(/^\/experapi/, ""),
        // },
      },
    },
  }
});
