/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";

function win98Plugin() {
  return {
    name: "win98",
    enforce: "pre",
    resolveId(id: string) {
      if (id === "98.css") {
        return "\0win98.css";
      }
    },
    load(id: string) {
      if (id !== "\0win98.css") return;

      const actualPath = path.resolve("node_modules/98.css/dist/98.css");
      const raw = fs.readFileSync(actualPath, "utf-8");
      const root = postcss.parse(raw);

      root.walkAtRules((atRule) => {
        if (atRule.name === "media" && atRule.params.includes("not(hover)")) {
          atRule.params = atRule.params.replace("not(hover)", "hover: none");
        }
      });

      root.walkRules((rule) => {
        rule.selectors = rule.selectors.map((selector) => {
          return selectorParser((selectors) => {
            selectors.each((sel) => {
              const hasClass = sel.some((node) => node.type === "class");
              sel.each((node) => {
                if (node.type === "tag" && !hasClass) {
                  node.replaceWith(
                    selectorParser.className({ value: `win98-${node.value}` }),
                  );
                } else if (node.type === "class") {
                  node.value = `win98-${node.value}`;
                }
              });
            });
          }).processSync(selector);
        });
      });

      return root.toString();
    },
  };
}

export default defineConfig({
  plugins: [react(), win98Plugin()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.ts",
  },
});