import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Repository Pages sites live at /<repository-name>/; local dev stays at /.
  base: process.env.VITE_BASE_PATH || "/",
});
