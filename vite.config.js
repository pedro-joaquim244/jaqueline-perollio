import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { DEFAULT_SITE_URL, getBasePath, normalizeSiteUrl } from "./seo.config.mjs";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL || DEFAULT_SITE_URL);

  return {
    plugins: [react()],
    base: mode === 'production' ? getBasePath(siteUrl) : '/',
    server: { host: 'localhost', port: 5173, strictPort: true },
  };
});
