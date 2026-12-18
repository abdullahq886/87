import { defineConfig } from "vite";
import { resolve } from "path";
import { readdirSync } from "fs";

const htmlInputs = readdirSync(".")
  .filter((f) => f.endsWith(".html"))
  .reduce((inputs, f) => {
    inputs[f.replace(".html", "")] = resolve(__dirname, f);
    return inputs;
  }, {});

export default defineConfig({
  build: {
    rollupOptions: {
      input: htmlInputs,
    },
  },
  server: {
    // Bind to all interfaces so both localhost (IPv6) and 127.0.0.1 (IPv4) work
    host: true,
    watch: {
      // Build output should not trigger dev-server reloads
      ignored: ["**/dist/**"],
    },
  },
});
