import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const SCRIPT_TAG = /<script\b[^>]*\bsrc="[^"]*assets\/([^"]+\.js)"[^>]*><\/script>/g;
const STYLESHEET_TAG = /<link\b[^>]*\brel="stylesheet"[^>]*\bhref="[^"]*assets\/([^"]+\.css)"[^>]*>/g;
const FAVICON_TAG = /<link\b[^>]*\brel="icon"[^>]*\bhref="[^"]*assets\/([^"]+\.svg)"[^>]*>/g;

function escapeClosingTag(source: string, tag: string): string {
  return source.replace(new RegExp(`</${tag}`, 'gi'), `<\\/${tag}`);
}

/** 将 Vite 产出的 JS/CSS/图标内联进 index.html，并删除其余产物，最终只留下单个 HTML 文件。 */
function singleHtmlOutput(): Plugin {
  let outDir = 'dist';

  return {
    name: 'single-html-output',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const htmlPath = join(outDir, 'index.html');
      const assetsDir = join(outDir, 'assets');
      if (!existsSync(htmlPath) || !existsSync(assetsDir)) {
        return;
      }

      const readAsset = (fileName: string): string => readFileSync(join(assetsDir, fileName), 'utf8');
      const html = readFileSync(htmlPath, 'utf8')
        .replace(
          SCRIPT_TAG,
          (_, file: string) => `<script type="module">${escapeClosingTag(readAsset(file), 'script')}</script>`,
        )
        .replace(
          STYLESHEET_TAG,
          (_, file: string) => `<style>${escapeClosingTag(readAsset(file), 'style')}</style>`,
        )
        .replace(FAVICON_TAG, (_, file: string) => {
          const base64 = Buffer.from(readAsset(file), 'utf8').toString('base64');
          return `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${base64}" />`;
        });

      writeFileSync(htmlPath, html);
      rmSync(assetsDir, { recursive: true, force: true });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), singleHtmlOutput()],
  build: {
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
    cssCodeSplit: false,
  },
});
