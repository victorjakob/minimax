# MiniMax · minimax.is

Website for MiniMax bókhaldsþjónusta. Next.js 15 (App Router), Tailwind, Supabase, Resend.

## Run locally

```bash
pnpm install
cp .env.example .env.local   # fill in the values
pnpm dev
```

## How content works

Every text and photo on the public pages comes from `getContent(key)` in
`src/app/lib/content/`. Content is stored in Supabase (`minimax_content`, one JSON row per
area: `settings`, `home`, `services`, `about`, `contact`) and checked against the schemas in
`schema.js`. Anything not saved yet, or any time Supabase can't be reached, falls back to
`defaults.js`, so the site never renders empty.

Pages are static. Saving in the admin calls `revalidateTag`, so changes show within seconds.

## Admin (`/admin`)

- Sign in with an email link or the code in that email. No passwords.
- Only emails in `minimax_admins` can sign in:
  `insert into public.minimax_admins (email) values ('name@example.com');`
- Every save is kept in `minimax_content_history`.

## Database

Migrations live in `supabase/migrations/`. Apply them in order to the `minimax` Supabase project.
