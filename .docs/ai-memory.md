# AI Memory

## Current Status

- Main features: Bun mini social app with posts, likes, rooms, SSE events.
- Current task: Resolve TypeScript errors in `server.ts`.
- Recent changes: Added global state types; fixed related strict type errors.
- Next steps: None for `server.ts`.

## Important Rules

- Do not scan the whole repository unless needed.
- Do not refactor unrelated files.
- Keep changes small and focused.
- Prefer Ask mode for questions.
- Use Agent mode only when multi-file edits or investigation are needed.

## Last Work Summary

- Changed files: `server.ts`.
- Verified: `bun build server.ts --target=bun --outdir=...` passed.

## Next Task

- Remaining TODO: Existing `script.ts` DOM type errors prevent full `bun check`; unrelated to current fix.
