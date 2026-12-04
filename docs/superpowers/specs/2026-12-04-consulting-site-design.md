# Consulting Site Repositioning: Design

Status: agreed with Nick on 2026-12-04, in a grilling session. Terms follow `GLOSSARY.md`.

## Goal
Turn nickhuguenard.com from a job-search site into a site that wins **Engagements** for an **Independent Consultant**. Success is measured in booked **Intro Calls**.

## Positioning
- Only consulting work. All job-search language goes ("interested in Staff/Principal roles", "View Resume" as the main button).
- Nick is presented as an **Independent Consultant**. Real titles only: **Senior Software Architect at MapLarge (current)**, with the Configit roles as past experience. No "Principal Software Engineer" headline. The headline describes what he delivers: .NET/SQL systems architecture and performance.
- Target **Clients**: (a) small or mid-sized companies with established C#/.NET + SQL business apps that are slow, fragile or hard to change; (b) startup/SaaS teams that need architecture help. CPQ / product configuration appears only as experience (About, Work), never as a service.
- Availability: one honest line near the contact/booking section. A small number of Engagements alongside a full-time role, about 10–15 hours a week, calls during business hours. Not in the hero.
- Proof: no numbers for now. Projects stay anonymised and never name an employer's clients. Numbers may be added later: rounded down, approximate, and defensible if asked.

## Offer
- **Diagnostic**, publicly the **Performance & Architecture Review**: about 2 weeks, fixed price, shown as "From $3,000". Inputs: read access to the code (production metrics if available) and a 60-minute kickoff. Output: a written report with findings ranked by impact and effort, plus a 60-minute walkthrough call. Implementation is not included.
- **Follow-on Engagements**: **Implementation** (hourly) and **Fractional Architect** (monthly retainer, about 20 hours a month). No prices on the site.
- The site never mentions Upwork. Payment and contracts happen after the Intro Call, off-site.

## Site
- Pages and navigation: Home, Services, Work (was Projects), About (merges Experience and links the resume), Blog, and a **Book a call** CTA.
- Permanent redirects: `/experience` → `/about`, `/projects` → `/work`, `/contact` → `/book`. `/playground` stays reachable by URL but is not in the nav. `/resume` stays, linked from About.
- Main CTA everywhere: "Book an intro call" → `/book`. It embeds a Cal.com 30-minute Intro Call with an intake question ("What system, and what's hurting?"). The existing contact form (Resend + Turnstile) stays underneath as the backup.
- Blog: MDX posts in the repo. The first post: how Nick diagnoses a slow .NET/SQL system, without numbers.
- Visuals: restrained and editorial. Tone down the gradients, glow, gradient text and grid overlays. Content first, visuals second.
- Analytics: Vercel Analytics custom events for booking an Intro Call, submitting the contact form and clicking the booking CTA. Shared links get UTM tags, and UTM query strings must survive redirects.
- Metadata: titles, descriptions, JSON-LD and the OG image updated to the new positioning.

## Out of scope
The Upwork profile, Clutch, contracts, invoicing, writing Project numbers, and the resume PDF's content (Nick updates it himself).
