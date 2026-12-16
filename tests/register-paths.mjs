import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const srcRoot = path.resolve(import.meta.dirname, "..", "src");
const EXTENSIONS = ["", ".ts", ".tsx", ".js", ".mjs"];

registerHooks({
  resolve(specifier, context, nextResolve) {
    let candidateBase = null;

    if (specifier.startsWith("@/")) {
      candidateBase = path.join(srcRoot, specifier.slice(2));
    } else if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = path.dirname(new URL(context.parentURL).pathname);
      // Pada Windows, pathname diawali `/C:/...`, bersihkan leading slash jika perlu
      const normalizedParent =
        process.platform === "win32" && /^\/[A-Za-z]:/.test(parentDir)
          ? parentDir.slice(1)
          : parentDir;
      candidateBase = path.resolve(normalizedParent, specifier);
    }

    if (candidateBase) {
      for (const ext of EXTENSIONS) {
        const fullPath = candidateBase + ext;
        if (existsSync(fullPath)) {
          return {
            shortCircuit: true,
            url: pathToFileURL(fullPath).href,
          };
        }
      }
      const indexTs = path.join(candidateBase, "index.ts");
      if (existsSync(indexTs)) {
        return {
          shortCircuit: true,
          url: pathToFileURL(indexTs).href,
        };
      }
    }

    return nextResolve(specifier, context);
  },
});
