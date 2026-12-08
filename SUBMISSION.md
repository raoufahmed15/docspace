# DocSpace Submission

## Project

DocSpace

## Live deployment

https://docspace-five.vercel.app/ (Vercel environment variables are configured; login, document workflows, and sharing were tested).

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

Not recorded, as intentionally requested by the candidate. The assessment asks for a public video URL.

## Test instructions

1. Configure Supabase and apply migrations `202612080001_initial.sql`, `202612080002_share_recipient_lookup.sql`, and `202612080003_shared_profile_visibility.sql` in order.
2. Create two test accounts.
3. Run `npm run dev`.
4. Create and edit a document.
5. Share it with the second account.
6. Verify viewer/editor boundaries.
7. Run `npm test`.

## Known limitations

- Applied `202612080003_shared_profile_visibility.sql` to production and verified shared-owner names and editor/viewer sharing with two accounts.
- A Google Drive folder link and reviewer login instructions are not included yet; don't commit account passwords to the repository.
- Walkthrough video omitted as requested, though it is required by the assessment.
- DOCX, comments, version history, and real-time editing are not implemented.
