import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const vercelProdOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim().replace(/^https?:\/\//, '').replace(/\/+$/, '')}`
  : '';
const vercelPreviewOrigin = process.env.VERCEL_URL?.trim()
  ? `https://${process.env.VERCEL_URL.trim().replace(/^https?:\/\//, '').replace(/\/+$/, '')}`
  : '';
const configuredAppUrl =
  process.env.APP_URL?.trim() ||
  vercelProdOrigin ||
  vercelPreviewOrigin ||
  'https://pd-portfolio-five.vercel.app';
const appUrl = new URL(configuredAppUrl);
const ogImagePath = path.resolve(projectRoot, 'public/og-image.png');
const ogImageVersion = fs.existsSync(ogImagePath)
  ? crypto.createHash('sha256').update(fs.readFileSync(ogImagePath)).digest('hex').slice(0, 12)
  : '3';

if (appUrl.protocol !== 'https:' || appUrl.pathname !== '/' || appUrl.search || appUrl.hash) {
  throw new Error('APP_URL must be an HTTPS origin without a path, query, or fragment.');
}

export default defineConfig(() => {
  return {
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-motion',
                test: /node_modules[\\/](motion|framer-motion|lenis)/,
              },
              {
                name: 'vendor-react',
                test: /node_modules[\\/](react|react-dom|scheduler)/,
              },
            ],
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'resolve-og-metadata',
        transformIndexHtml(html) {
          const socialImageUrl = `${appUrl.origin}/og-image.png?v=${ogImageVersion}`;
          const updatedHtml = html.replace(
            /content="\/og-image\.png(?:\?[^"]*)?"/g,
            `content="${socialImageUrl}"`,
          );
          return {
            html: updatedHtml,
            tags: [
              {
                tag: 'link',
                attrs: {rel: 'canonical', href: `${appUrl.origin}/`},
                injectTo: 'head',
              },
              {
                tag: 'meta',
                attrs: {property: 'og:url', content: `${appUrl.origin}/`},
                injectTo: 'head',
              },
            ],
          };
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(projectRoot, 'dist');
          const srcAssets = path.resolve(projectRoot, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': projectRoot,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
