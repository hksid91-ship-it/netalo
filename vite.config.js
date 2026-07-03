import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
// Netalo — dev server réservé sur le port 3006 (registre workspace)
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    server: {
        port: 3006,
        strictPort: true,
        host: true,
    },
    preview: {
        port: 3006,
        strictPort: true,
    },
});
