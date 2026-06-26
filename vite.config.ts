import {defineConfig, loadEnv, normalizePath} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";
import path from 'path';
import {viteStaticCopy} from "vite-plugin-static-copy";
import {createRequire} from "node:module";

const require = createRequire(import.meta.url);

const pdfjsDistPath = path.dirname(require.resolve('pdfjs-dist/package.json'));
const cMapsDir = normalizePath(path.join(pdfjsDistPath, 'cmaps'));

// https://vite.dev/config/
export default defineConfig(({mode}) => {
    const env = loadEnv(mode, process.cwd());

    return {
        server: {
            port: Number(env.VITE_PORT) || 4200,
        },
        plugins: [
            react(),
            tailwindcss(),
            viteStaticCopy({
                targets: [
                    {
                        src: cMapsDir,
                        dest: '',
                    },
                ],
            }),
        ],
        resolve: {
            alias: {
                "@": path.resolve(__dirname, "./src"),
            },
        },
    }
})
