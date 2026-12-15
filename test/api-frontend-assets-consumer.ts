import type {
  SpindleFrontendAssetsAPI,
  SpindleFrontendContext,
  SpindleManifest,
} from "lumiverse-spindle-types";
import { SPINDLE_FRONTEND_ASSETS_HOST_CAPABILITIES } from "lumiverse-spindle-types";

declare const ctx: SpindleFrontendContext;
const capability: 1 = SPINDLE_FRONTEND_ASSETS_HOST_CAPABILITIES["frontend-assets-v1"];
if (ctx.assets && (ctx.host.capabilities["frontend-assets-v1"] ?? 0) >= capability) {
  const assets: SpindleFrontendAssetsAPI = ctx.assets;
  const url: string = assets.url("chunks/body3d.js");
  const modulePromise: Promise<{ default?: unknown }> = assets.loadModule<{ default?: unknown }>("chunks/body3d.js");
  void [url, modulePromise];
}

const manifest: SpindleManifest = {
  version: "1.0.0",
  name: "Frontend assets consumer",
  identifier: "frontend_assets_consumer",
  author: "Test",
  github: "https://example.com/frontend-assets-consumer",
  homepage: "https://example.com/frontend-assets-consumer",
  permissions: [],
  entry_frontend: "dist/frontend.js",
  frontend_assets_dir: "dist",
};
void manifest;
