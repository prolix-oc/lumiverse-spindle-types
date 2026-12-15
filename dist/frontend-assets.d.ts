/** Frontend-only capability; backend worker hosts do not imply this API exists. */
export declare const SPINDLE_FRONTEND_ASSETS_HOST_CAPABILITIES: Readonly<{
    readonly "frontend-assets-v1": 1;
}>;
/**
 * Host-served files under the extension's frontend asset directory.
 *
 * Feature-detect `ctx.assets` and the `frontend-assets-v1` host capability
 * before use. Paths are relative to the asset directory (which defaults to
 * the directory containing `entry_frontend`, e.g. `dist/`).
 */
export interface SpindleFrontendAssetsAPI {
    /**
     * Resolve a relative asset path to a versioned same-origin URL.
     *
     * Use it with `fetch()`, `<img>`, `<audio>`, `<link>`, or dynamic `import()`.
     * Rejects empty paths, absolute paths, backslashes, and `.`/`..` or hidden
     * path segments.
     */
    url(relativePath: string): string;
    /**
     * Import an ES module from the frontend asset directory.
     *
     * Relative imports inside the loaded module resolve against the same asset
     * directory, so bundler-emitted chunks work without a blob URL. The promise
     * rejects if the extension frontend unloads while the module is loading.
     */
    loadModule<T = unknown>(relativePath: string): Promise<T>;
}
