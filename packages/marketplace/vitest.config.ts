import { defineConfig } from "vite-plus";

export default defineConfig({
	test: {
		globals: true,
		include: ["tests/**/*.test.ts"],
	},
});
