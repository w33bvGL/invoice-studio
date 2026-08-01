# Invoice Studio

Invoice builder. Nuxt 4 SPA packaged as a desktop app (Windows/Linux) with [Tauri](https://v2.tauri.app/).

## Setup

```bash
pnpm install
```

## Development

Web dev server (`http://localhost:3000`):

```bash
pnpm dev
```

Desktop app in dev mode (requires the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/): Rust toolchain, and on Linux `webkit2gtk-4.1`/`rsvg2`/`libxdo` dev packages):

```bash
pnpm tauri dev
```

## Building

Static web build (used as the frontend for the desktop bundle):

```bash
pnpm generate
```

Desktop app bundle for your current OS (installer under `src-tauri/target/release/bundle`):

```bash
pnpm tauri build
```

## Releases

Pushing a GitHub release triggers `.github/workflows/release.yml`, which builds the desktop app for Windows and Linux, stamps the build with the release's tag version, and uploads the installers to the release assets.
