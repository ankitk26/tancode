import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
	server: {
		port: 3000,
	},
	resolve: {
		tsconfigPaths: true,
		// monaco-editor 0.58 restricts subpath exports to `monaco-editor/<path>`
		// (mapped to ./esm/vs/<path>.js), but monaco-vim still imports the legacy
		// `monaco-editor/esm/vs/<path>` specifiers, so rewrite them here.
		alias: [
			{
				find: "monaco-editor/esm/vs/editor/editor.api",
				replacement: "monaco-editor/editor/editor.api",
			},
			{
				find: "monaco-editor/esm/vs/editor/common/commands/shiftCommand",
				replacement:
					"monaco-editor/editor/common/commands/shiftCommand",
			},
		],
	},
	plugins: [tailwindcss(), tanstackStart(), viteReact(), nitro()],
	fmt: {
		ignorePatterns: ["src/routeTree.gen.ts"],
		useTabs: true,
		tabWidth: 4,
		printWidth: 80,
		sortImports: {
			newlinesBetween: false,
		},
		sortTailwindcss: {
			stylesheet: "./src/styles/app.css",
			functions: ["clsx", "cn"],
		},
	},
	lint: {
		ignorePatterns: ["src/routeTree.gen.ts"],
	},
});
