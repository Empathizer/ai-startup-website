-- Programmers Fleet blog: run this once in Supabase → SQL Editor → New query → Run.
-- It is safe to run again: nothing is created or inserted twice.

-- ── Posts table ──────────────────────────────────────────────────────────────
create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title        text not null,
  excerpt      text not null default '',
  content      text not null default '',   -- Markdown
  cover_url    text,
  published    boolean not null default false,
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists posts_published_idx on public.posts (published, published_at desc);

-- Row Level Security on, with no policies: the public API keys can't read or change posts.
-- Only the website's server (using the service role key) can, after checking the admin login.
alter table public.posts enable row level security;
revoke all on public.posts from anon, authenticated;

-- ── Image storage ────────────────────────────────────────────────────────────
-- Public bucket: anyone can view an image by its URL, but only the server can upload or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-images', 'blog-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

-- ── Three starter posts (edit or delete them in /admin) ─────────────────────
insert into public.posts (slug, title, excerpt, content, published, published_at) values
(
  'fixed-price-dedicated-team-or-time-and-materials',
  'Fixed price, dedicated team or time & materials: how to choose',
  'The way you pay for software shapes how it gets built. Here is how the three common models work, and which one fits your project.',
  $md$
Before a single line of code is written, one decision quietly shapes the whole project: **how you pay for it**. Most software houses offer three models. None is better in general; each fits a different kind of project.

## Fixed price

You agree on a scope, a timeline and a price up front, usually paid per milestone.

**It works well when:**

- the scope is clear and unlikely to change, such as a marketing site or a well-defined feature
- you need a firm budget approved before work starts

**Watch out for:** every change goes through a change request. If you are still discovering what users need, a fixed price can turn into a slow negotiation over every new idea.

## Dedicated team

You get a team (developers, and often a designer, QA and a project manager) that works only on your product, billed monthly per person.

**It works well when:**

- you are building a product for the long term, with a roadmap rather than a one-off project
- you want to set priorities yourself every sprint, like your own in-house team

**Watch out for:** you get the most out of it when someone on your side is available to make product decisions every week.

## Time & materials

You pay for the hours actually worked, and the scope can change at any time.

**It works well when:**

- you are building an MVP or prototype and expect to learn as you go
- the work involves research, integrations or technology with unknowns

**Watch out for:** you need regular demos and clear reporting, so you always know where the hours are going.

## A simple way to decide

| If your situation is… | Consider |
| --- | --- |
| Clear scope, fixed budget | Fixed price |
| Long-term product, evolving roadmap | Dedicated team |
| Early idea, many unknowns | Time & materials |

Many projects also combine them: a fixed-price discovery phase to pin down the scope, then a dedicated team or time & materials for the build.

Not sure which one fits? [Tell us about your project](/contact) and we will recommend a model, with the reasons.
$md$,
  true, now() - interval '14 days'
),
(
  'what-your-mvp-actually-needs',
  'What your MVP actually needs (and what can wait)',
  'An MVP is not a smaller version of the final product. It is the fastest way to learn whether people want it. Here is how to cut it down without cutting corners.',
  $md$
A minimum viable product is often misunderstood as "the full product, but cheaper". It is something different: **the smallest thing you can put in front of real users to learn whether your idea works**.

That changes what belongs in it.

## Start with one question

Write down the single question your MVP must answer. For example:

- Will small shops pay to manage their bookings online?
- Will drivers accept jobs through an app instead of phone calls?

Every feature should help answer that question. If it doesn't, it can wait.

## What an MVP needs

- **The core flow, end to end.** One complete path a user can follow from start to finish, for example sign up, create a booking, get a confirmation.
- **Basic security.** Proper login, protected data and HTTPS are not "later" features. Fixing a data leak costs far more than preventing one.
- **A way to measure.** Simple analytics or even a spreadsheet of sign-ups, so you know whether people use it.
- **A way to hear from users.** A feedback link, a WhatsApp number or a short call. Early conversations are worth more than any dashboard.

## What can usually wait

- Admin panels for things you can do by hand at first
- Every payment method; start with one
- Advanced settings, themes and customisation
- Native apps on every platform, when a fast web app can prove the idea first
- Automation of tasks that happen a few times a week

## Don't cut these corners

Small does not mean messy. Keep the code clean, use a sensible structure and write down how it is deployed. If the MVP succeeds, you will build on it, and a shaky foundation makes every later feature slower.

## After launch

Plan a short cycle: release, watch how people use it, talk to them, then decide what to build next. The goal of version one is not to be finished; it is to tell you what version two should be.

If you have an idea and want help deciding what goes into the first version, [get in touch](/contact).
$md$,
  true, now() - interval '7 days'
),
(
  'keeping-software-secure-after-launch',
  'Keeping your software secure after launch: a practical checklist',
  'Launch day is not the finish line for security. These are the habits that keep a live app and its users'' data safe over time.',
  $md$
Most security problems don't come from clever attacks on launch day. They come from **small things left unattended for months**: an old library, a forgotten admin account, a backup nobody tested.

Here is a practical checklist for software that is already live.

## Keep everything updated

- Update frameworks, libraries and plugins regularly, not only when something breaks.
- Turn on automated alerts for known vulnerabilities in your dependencies.
- Keep the server, database and operating system patched too.

## Control who has access

- Give each person their own account; never share logins.
- Remove access as soon as someone leaves the team or a contractor finishes.
- Use two-factor authentication for admin panels, hosting, email and code repositories.
- Give people only the access they need for their role.

## Protect your secrets

- Keep passwords and API keys out of the code. Store them in environment variables or a secrets manager.
- Rotate keys if they may have been exposed, for example after a team change.
- Store user passwords only as strong hashes, never as plain text.

## Back up, and test the backups

- Back up the database and uploaded files automatically.
- Keep at least one copy somewhere separate from the main server.
- Restore a backup on a test environment now and then. A backup you have never restored is only a hope.

## Watch what is happening

- Log sign-ins, errors and admin actions.
- Set up uptime monitoring and alerts, so you hear about problems before your users do.
- Review the logs when something looks unusual, such as many failed logins.

## Plan for a bad day

Write down, in one page, what to do if something goes wrong: who to call, how to take the app offline safely, how to restore from backup, and how to tell affected users. You will think more clearly with a plan written in advance.

## Make it routine

Security is easier as a habit than as a project. A short monthly check (updates, access list, backups, logs) catches most problems early.

If you would like a team to look after this for you, see our [support and maintenance service](/services/support-maintenance).
$md$,
  true, now()
)
on conflict (slug) do nothing;
