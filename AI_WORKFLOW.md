# AI Workflow

## Tools

- Copilot AI assistant using the Copilot SDK in VS Code
- npm and Next.js scaffolding
- TypeScript, Vitest, ESLint, and Next.js build tooling

## AI contributions

AI generated the initial structure, Supabase migration, API routes, validation, Tiptap editor, dashboard, sharing UI, tests, and documentation. AI also reviewed build failures and fixed strict-TypeScript and Next.js prerender issues.

## Human decisions

- TXT/Markdown import is limited to 1 MB.
- DOCX and real-time collaboration are deferred.
- Cache Components is disabled for compatibility with dynamic authenticated pages.
- Supabase is the source of truth; no fake authentication fallback is used.
- The initial My Documents navigation only changed the URL and scrolled; after browser testing and user feedback, it was revised to show only owned documents.

## Verification

- Vitest: 7 tests passed.
- TypeScript: `npx tsc --noEmit` passed.
- ESLint: `npm run lint` passed.
- Production build: `npm run build` passed with the local Supabase configuration.
- Manual browser testing verified login, document editing and saving, import, and editor/viewer sharing with two accounts.
- Production deployment: https://docspace-five.vercel.app/
