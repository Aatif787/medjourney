import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function resolveTslibEsm(): string | undefined {
  try {
    const r1 = createRequire(import.meta.url);
    const r2 = createRequire(r1.resolve("@supabase/supabase-js/package.json"));
    const r3 = createRequire(r2.resolve("@supabase/functions-js/package.json"));
    return r3.resolve("tslib/tslib.es6.mjs");
  } catch {
    return undefined;
  }
}

export default defineConfig(({ command, mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL || "";
  const supabaseKey = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY || "";

  const tslibEsm = resolveTslibEsm();

  return {
    define: {
      ...(supabaseUrl ? { "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(supabaseUrl) } : {}),
      ...(supabaseKey
        ? { "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(supabaseKey) }
        : {}),
    },
    resolve: {
      alias: [
        { find: "@", replacement: path.resolve(__dirname, "./src") },
        ...(tslibEsm ? [{ find: /^tslib$/, replacement: tslibEsm }] : []),
      ],
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    plugins: [
      tsConfigPaths(),
      tailwindcss(),
      tanstackStart({
        server: { entry: "server" },
      }),
      viteReact(),
      command === "build" || isPreview
        ? nitro({
            // Bundle tslib as pure ESM; pnpm hides transitive deps and tslib/modules/index.js breaks __toESM().default.
            noExternals: ["tslib"],
            ...(process.env.NITRO_PRESET || process.env.VERCEL
              ? { preset: process.env.NITRO_PRESET || "vercel" }
              : {}),
          })
        : null,
    ].filter(Boolean),
  };
});
