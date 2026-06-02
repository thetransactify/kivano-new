import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss()
    ],

    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },

    build: {
        target: "esnext",
        sourcemap: false,
        cssCodeSplit: true,
        minify: "terser",

        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true
            }
        },

        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes("gsap")) {
                        return "gsap";
                    }

                    if (id.includes("swiper")) {
                        return "swiper";
                    }

                    if (id.includes("lenis")) {
                        return "lenis";
                    }

                    if (id.includes("intl-tel-input")) {
                        return "phone-input";
                    }

                    if (id.includes("imagesloaded")) {
                        return "imagesloaded";
                    }

                    if (id.includes("react")) {
                        return "react";
                    }

                    if (id.includes("node_modules")) {
                        return "vendor";
                    }
                }
            }
        }
    }
});