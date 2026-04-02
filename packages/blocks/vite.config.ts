import { defineConfig } from "vite-plus";

export default defineConfig({
	pack: {
		entry: ["src/index.ts", "src/server.ts"],
		format: ["esm"],
		dts: true,
		clean: true,
		platform: "browser",
		external: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
	},
});
