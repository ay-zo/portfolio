import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const configFilePath = fileURLToPath(import.meta.url);
const projectRoot = path.dirname(configFilePath);

const nextConfig: NextConfig = {
  // Pin Turbopack root so Next does not infer the parent lockfile workspace.
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
