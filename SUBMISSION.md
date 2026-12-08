# DocSpace Submission

## Project

DocSpace

## Live deployment

https://docspace-five.vercel.app/ (the deployment responds, but Supabase environment variables must be configured before authentication and data features work).

## Source repository

https://github.com/raoufahmed15/docspace

## Implemented

- Login and signup
- Protected dashboard and shared views
- Create, rename, reopen, edit, and delete documents
- Tiptap rich-text editor and debounced autosave
- TXT/Markdown import
- Owner/editor/viewer permissions
- Sharing and permission management
- Supabase RLS migration
- Authorization and file-import tests
- Production build and documentation

## Included files

- `README.md`
- `ARCHITECTURE.md`
- `AI_WORKFLOW.md`
- `SUBMISSION.md`
- `supabase/migrations/202612080001_initial.sql`
- `supabase/migrations/202612080002_share_recipient_lookup.sql`
- `supabase/migrations/202612080003_shared_profile_visibility.sql`
- Application source and automated tests

## Walkthrough video

Not recorded yet. A public video URL is required before final submission.

## Test instructions

1. Configure Supabase and apply the migration.
2. Create two test accounts.
3. Run `npm run dev`.
4. Create and edit a document.
5. Share it with the second account.
6. Verify viewer/editor boundaries.
7. Run `npm test`.

## Known limitations

- Add the Supabase URL and publishable key to the Vercel project before testing authentication and data features.
- Google Drive folder, demo accounts, and walkthrough video are not yet provided.
- DOCX, comments, version history, and real-time editing are not implemented.
