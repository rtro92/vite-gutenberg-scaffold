import { build } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { readdirSync, existsSync } from "fs";

const blocks = readdirSync("./src").filter((dir) =>
    existsSync(`./src/${dir}/index.js`)
);

const externals = [
    "@wordpress/blocks",
    "@wordpress/block-editor",
    "@wordpress/components",
    "@wordpress/element",
    "@wordpress/i18n",
    "@wordpress/hooks",
    "react",
    "react-dom",
];

const globals = {
    "@wordpress/blocks": "wp.blocks",
    "@wordpress/block-editor": "wp.blockEditor",
    "@wordpress/components": "wp.components",
    "@wordpress/element": "wp.element",
    "@wordpress/i18n": "wp.i18n",
    "@wordpress/hooks": "wp.hooks",
    "react": "React",
    "react-dom": "ReactDOM",
};

for ( const block of blocks ) {
    await build({
        configFile: false,
        plugins: [
            react(),
            viteStaticCopy({
                targets: [{ src: `src/${block}/block.json`, dest: "" }],
            }),
        ],
        build: {
            emptyOutDir: false,
            outDir: `build/${block}`,
            rollupOptions: {
                input: { index: `./src/${block}/index.js` },
                external: externals,
                output: {
                    format: "iife",
                    entryFileNames: "[name].js",
                    assetFileNames: "[name][extname]",
                    globals,
                },
            },
        },
    });
}