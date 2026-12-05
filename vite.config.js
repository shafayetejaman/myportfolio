import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
    plugins: [react()],
    server: {
        forwardConsole: {
            logLevels: ["log", "info", "warn", "error", "debug"],
            unhandledErrors: true,
        },
        host: "localhost",
        port: 3000,
        watch: {
            usePolling: true,
            interval: 400,
        },
    },
    build: {
        rollupOptions: {
            output: {
                // PDF.js resolves its WASM helpers by filename, so keep their
                // emitted names stable instead of hashing them.
                assetFileNames: (assetInfo) => {
                    const name =
                        assetInfo.names?.[0] ?? assetInfo.name ?? ""
                    return name.endsWith(".wasm")
                        ? "assets/[name][extname]"
                        : "assets/[name]-[hash][extname]"
                },
            },
        },
    },
})
