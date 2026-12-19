# Hassnain Haider — personal portfolio

The Next.js App Router site for [portfolio-tau-flame-25.vercel.app](https://portfolio-tau-flame-25.vercel.app/). It includes mobile app demonstrations, work history and a comparison of real-time inference measurements.

## Development

Use Node.js 22.13 or newer for the tests. Run `npm ci` and `npm run dev`, then open http://localhost:3000. Run `npm test`, `npm run typecheck` and `npm run build` before publishing. Use `npm start` to review the production build. The site does not require API keys. Contact uses email and a clipboard shortcut.

## Updating content

- Edit the profile, experience and project list in `Data/data.ts`. Keep each project ID stable. Artwork in `components/Projects.tsx` is illustrative for projects that have no recording.
- Each demo number selects both `public/videos/projectN.mp4` and `public/previews/N.webp`. The number follows the app even when rearranging the cards. Use silent, web-ready excerpts that omit sign-in, payment and account details.
- Keep the download at `public/Hassnain-Haider-CV.pdf` suitable for public sharing. Leave application paperwork and referee contact details private.
- Benchmark figures in `components/Interactive.tsx` come from the [research notes](https://github.com/Hasnainhai/section23-onnx-freertos-experiments/blob/main/RESEARCH_NOTE.md). Mean latency and periodic deadline misses are distinct tests.
- Check project dialogs, filters, keyboard navigation, contact links and the downloadable PDF on a narrow screen as well as desktop.
