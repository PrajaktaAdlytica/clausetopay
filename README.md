# ClauseToPay

An illustrated, read-only payroll evidence walkthrough built with React and Vite. Cases and source records are fictional. Review decisions stay on the device. Pilot intake produces a local summary.

## Development

Run `npm ci` followed by `npm run dev`. Use `npm run build` and `npm run test:sites` to verify the release.

## Brand assets

The Punch Clock marks, outlined horizontal logos, SVG icon sprite and favicons are in `public/brand`. Use pine on paper and ivory on dark backgrounds. The wordmark uses Newsreader, with license information in `public/assets/license-newsreader.txt`.

## Deploy to Vercel

1. Import the GitHub repository as a new Vercel project.
2. Use the repository root, the Vite preset and the main production branch.
3. Deploy. The checked-in configuration builds with `npm run build` and publishes `dist/client`. The preview needs no environment variables.
4. Open the deployment and reload `/demo/cases/NS-041` directly. Inspect a source and export the fictional record.

See [Vercel’s Vite documentation](https://vercel.com/docs/frameworks/frontend/vite).
