# Portfolio

Next.js portfolio exported as static files for GitHub Pages.

## Development

Use Node.js 26 and pnpm 9. Run `pnpm install --frozen-lockfile` and `pnpm dev`.

## Deployment

Push to `main` to build and deploy using the GitHub Pages workflow. In the repository settings, select **Pages → Build and deployment → Source → GitHub Actions**. Run `pnpm build` to produce a local static export in `out/`.
