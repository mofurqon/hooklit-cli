# CLAUDE.md — HookLit Phase 0: Validation

## Project overview

HookLit is a webhook infrastructure tool for developers: local dev tunnel + production delivery + event log, in one product. This document covers **Phase 0 only** — pure validation, no code.

**Stack (future):** Go (backend) · TypeScript / Next.js (dashboard) · PostgreSQL · Redis  
**Phase 0 duration:** Weeks 1–2 · ~10 hrs total  
**Exit criterion:** 50 waitlist signups OR 5 people say they'd pay $19/month

---

## Phase 0 goals

Validate that real developers feel the webhook pain before writing a single line of production code. Talk to people. Capture demand signals. Do not build.

---

## Tasks

### 1. Landing page with email capture

- URL: `hooklit.com`
- Copy describes the **problem**, not the product
- Three problems to communicate:
  - Silent failures — webhook fires once, receiver returns 500, event is lost forever
  - No observability — no logs, no dashboard, no way to know what was sent or received
  - Painful local dev — webhooks can't reach localhost, ngrok URLs rotate on restart
- CTA: single email capture field, "Get early access"
- No pricing, no feature list, no screenshots — just problem resonance
- Use a tool like Carrd, Framer, or a single static HTML file deployed on Vercel

### 2. Reddit outreach

Post in these subreddits — one thread each, spaced a few days apart:

| Subreddit | Angle |
|-----------|-------|
| r/webdev | "Who else has lost webhook events in production?" |
| r/node | "What's your current setup for testing webhooks locally?" |
| r/golang | "Building a Go-based webhook tunnel — what pain points am I missing?" |

**Rules:**
- Lead with the problem story, not the product
- Ask a genuine question, invite discussion
- Only mention HookLit if directly asked; drop the landing page link naturally in comments
- Do not post the same thread in multiple subreddits simultaneously

### 3. Twitter/X thread

Write a personal experience thread:

```
Thread structure:
1. Hook tweet — specific moment when a webhook event was lost in production
2. The fallout — what happened as a result (orders unfulfilled, manual recovery)
3. The tools I tried — ngrok for local, homegrown retry in prod, still gaps
4. The gap nobody fills — combined tunnel + delivery + history in one product
5. Building something about it — hooklit.com, want to talk to people
```

**Goal:** Replies and DMs from developers who've had the same experience. Retweet signal matters less than reply quality.

### 4. Direct outreach — 20 developer conversations

**Target profile:** Developers building SaaS products that receive webhooks from Stripe, GitHub, Shopify, or similar.

**Where to find them:**
- Your own network — past colleagues, Discord communities, Twitter mutuals
- Subreddit threads where people complain about webhooks
- GitHub issues on webhook-related repos

**Script (DM/email):**

```
Hey — I'm doing some research on webhook pain in production.

Quick question: have you ever lost a webhook event in production, 
or spent significant time debugging why a webhook didn't arrive?

Trying to understand how common this is before building anything. 
Happy to share what I find. No pitch.
```

**Follow-up if they respond yes:**
- How did you handle it?
- What tools are you using today for local webhook dev?
- Would you pay for a tool that solved both? What would you expect to pay?

**Log responses** in a simple spreadsheet: name, tool used, pain level (1–5), willing to pay (yes/no/maybe), quote.

---

## Exit criteria

| Signal | Target |
|--------|--------|
| Waitlist signups | 50 |
| "I'd pay $19/month" unprompted | 5 |
| Strong qualitative signal from conversations | 3+ detailed pain stories |

If 50 signups are not reached in 2 weeks: **stop, revisit positioning, do not proceed to Phase 1.**

---

## What not to do in Phase 0

- Do not write any Go, TypeScript, or infrastructure code
- Do not design a logo or brand identity
- Do not register a GitHub organization or publish any repos
- Do not set up Stripe, Clerk, or any backend services
- Do not promise features or timelines to anyone
- Do not build a demo or prototype
- Do not start Phase 1 tasks early "just to get ahead"

---

## Tracking

Keep a running doc (Notion, Obsidian, or plain text) updated daily during Phase 0:

```
Date:
Signups today (cumulative):
Reddit threads posted:
Twitter replies / DMs:
Developer conversations completed:
Key quote of the day:
Blocker / concern:
```

---

## Open question to resolve before Phase 1

> Should the free tier event limit be 500/month or 2,000/month?

Use Phase 0 conversations to probe this. Ask: *"If you could inspect 500 webhook events per month for free, would that be enough to evaluate a tool like this?"*

---

## Proceed to Phase 1 when

- [ ] 50 waitlist signups collected
- [ ] At least 5 people express willingness to pay $19/month
- [ ] Exit criterion document updated with quotes and evidence
- [ ] Open question on free tier limit has a lean based on conversations