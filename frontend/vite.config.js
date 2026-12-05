import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Plugin to inject CSP only in production builds
function cspPlugin() {
  return {
    name: "inject-csp",
    apply: "build", // This ensures it only runs on `vite build`
    transformIndexHtml(html) {
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' https://fonts.googleapis.com",
        "font-src https://fonts.gstatic.com",
        "img-src 'self' data: https://avatars.githubusercontent.com",
        // Update this URL when you deploy your backend
        "connect-src 'self' http://127.0.0.1:8000 http://localhost:8000 https://portfolio-a5bt.onrender.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join("; ");

      return html.replace(
        "</head>",
        `  <meta http-equiv="Content-Security-Policy" content="${csp}">\n</head>`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), cspPlugin()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
  },
});