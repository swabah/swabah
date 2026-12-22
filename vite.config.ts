import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { getPageMeta, indexablePaths, renderHead, renderRobots, renderSitemap } from "./src/lib/seo";

const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;

/**
 * After the build, writes one HTML file per route with that route's <head>
 * (title, description, canonical, Open Graph, JSON-LD), plus 404.html,
 * sitemap.xml and robots.txt. Served by Vercel with `cleanUrls`.
 */
const prerenderSeo = (): Plugin => {
  let outDir = "dist";
  return {
    name: "prerender-seo",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(path.join(outDir, "index.html"), "utf8");
      if (!SEO_BLOCK.test(template)) throw new Error("index.html is missing the seo:start / seo:end markers");

      const write = (file: string, html: string) => {
        const target = path.join(outDir, file);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, html);
      };
      const page = (route: string) =>
        template.replace(SEO_BLOCK, `<!-- seo:start -->\n    ${renderHead(getPageMeta(route))}\n    <!-- seo:end -->`);

      const routes = indexablePaths();
      for (const route of routes) write(route === "/" ? "index.html" : `${route.slice(1)}.html`, page(route));
      write("404.html", page("/404"));
      write("sitemap.xml", renderSitemap(new Date().toISOString().slice(0, 10)));
      write("robots.txt", renderRobots());

      this.info?.(`prerendered ${routes.length} routes + 404, sitemap.xml, robots.txt`);
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), prerenderSeo()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
