import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

// Babel turns the JSX we write (e.g. <ItemCard item={item} />) into plain
// JavaScript function calls that the browser understands. @babel/preset-react
// is the Babel preset that knows how to do that conversion.
// The react() plugin adds React-specific dev features like Fast Refresh.
export default defineConfig({
    plugins: [
        react(),
        babel({
            include: /\.jsx$/,
            presets: [["@babel/preset-react", { runtime: "automatic" }]]
        })
    ],
    server: {
        port: 5173,
        // During development, send API calls and image requests to the Express server.
        proxy: {
            "/api": "http://localhost:5000",
            "/uploads": "http://localhost:5000"
        }
    }
});
