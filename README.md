# WhatsApp DPDP Compliance — Clickable Prototype

> **Vedantu Product Management Intern — Hiring Assignment 2026**
>
> A clickable prototype demonstrating how WhatsApp should handle user data and consent to comply with India's **Digital Personal Data Protection (DPDP) Act, 2023**.

**[▶ Live Demo on Vercel](https://whatsapp-ved.vercel.app)**

---

## The Problem

### Context

India's DPDP Act, 2023 fundamentally changes how organizations collect, use, store, and share personal data. It mandates:

- **Informed, granular consent** — users must consent to each specific purpose, not a blanket "agree"
- **Purpose limitation** — data can only be used for what it was collected for
- **Children's data protection** — verifiable parental consent required for anyone under 18; no tracking, behavioral monitoring, or targeted advertising of children
- **Data principal rights** — access, correction, erasure, grievance redressal, and the right to nominate a consent manager
- **Penalties** — minimum ₹50 crore per breach

### The Product Challenge

**WhatsApp** — India's most-used app with 500M+ monthly active users — currently violates multiple DPDP provisions:

| DPDP Requirement | WhatsApp Today |
|---|---|
| Granular, purpose-specific consent | Binary "Accept all or leave" |
| Consent for each data use (e.g., Meta sharing) | Buried in privacy policy, no user toggle |
| Verifiable parental consent for <18 users | No age verification whatsoever |
| Ban on tracking/targeted ads for children | No distinction between child and adult accounts |
| Self-serve data access, correction, erasure | Email-only requests, no dashboard, no SLA |
| Terms in all 22 scheduled Indian languages | Not available |

The core tension: **How do you layer DPDP compliance onto an app whose core value proposition is "it just works like SMS" — without driving 500M users away?**

---

## Product Thinking

### User Personas

**Rahul (28)** — Marketing manager in Bangalore. Uses WhatsApp 4-5 hours daily for work, family, and social. Knows Meta is collecting his data but feels powerless — the only "choice" is to delete the app. Privacy settings are buried 4-5 taps deep.

**Priya (35)** — School teacher and mother of two in Lucknow. Her 14-year-old son Aarav uses WhatsApp for school groups. She has no way to know what data is collected from her child or to provide consent on his behalf.

### Solution Approach

A **3-phase DPDP compliance framework** designed to bring WhatsApp in line with the law while keeping the experience smooth:

**Phase 1: Granular Consent** — Replace the binary "Agree" with purpose-by-purpose toggles. Essential services (messaging, contacts) are required; optional services (Meta Ads, Analytics, Location) are user-controlled. Plain-language explanations, not legalese. Annual lightweight re-consent prompt.

**Phase 2: Children's Data Protection** — Age self-declaration on signup. Verifiable parental consent via OTP/DigiLocker for under-18 users. Child accounts automatically restrict Meta data sharing, behavioral tracking, and targeted ads. Parent dashboard for managing child's consents. Automatic transition at age 18.

**Phase 3: Data Rights Dashboard** — Centralized self-serve privacy hub where users exercise all DPDP-granted rights (download, correct, delete data) without emailing support. Grievance officer contact. Consent manager nomination.

### Why This Over Alternatives

- **"Do nothing"** — ₹50Cr+ penalties, user trust erosion, potential India ban
- **"Hard gate — accept all or leave"** — 200-300M user drop-off (based on 2021 migration patterns), still fails DPDP
- **Our approach** — DPDP-compliant, user-friendly (~80% keep optional consents on), phased to reduce engineering risk

### Key Metrics

| Metric | Type | Target |
|---|---|---|
| Consent-Active Users (% MAU with valid consent) | North Star | >85% in 90 days |
| Consent Completion Rate | Supporting | >90% |
| Optional Data Consent Rate | Supporting | >75% for 2 of 3 categories |
| DAU | Guardrail | <5% drop from baseline |
| Time-to-First-Message | Guardrail | <15% increase |
| Data Rights Request Fulfillment Rate | Supporting | >98% within DPDP timeline |

---

## Prototype

### Screens

1. **Welcome** — DPDP Act context, feature preview, Continue
2. **Consent Toggles** — 1 required (locked) + 3 optional with iOS-style toggles and social proof
3. **Confirmation** — Animated checkmark, summary of choices, Go to WhatsApp
4. **Chat List** — Realistic WhatsApp UI with 6 chats, bottom navigation, Settings notification dot
5. **Settings** — Profile card, Data & Privacy with NEW badge, standard settings for context
6. **Data & Privacy Dashboard** — Active consents summary, data rights actions, account actions, support links
7. **Request Data** — Download flow with loading spinner and 72-hour delivery confirmation

### Tech Stack

- **HTML5** — Semantic structure, 7 screen states
- **CSS3** — WhatsApp design system, iOS-style toggles, CSS animations, SVG checkmark, phone mockup, responsive
- **Vanilla JavaScript** — Screen navigation with history stack, toggle state management, data request flow simulation
- **Zero dependencies** — No frameworks, no CDN, no build step

### Design System

| Token | Value |
|---|---|
| Primary Green | `#008069` |
| Accent Green | `#25D366` |
| Background | `#efeae2` |
| Text | `#111b21` |
| Secondary Text | `#667781` |
| Font | System font stack (SF Pro / Segoe UI / Roboto) |
| Phone Bezel | `#1b1b1d` |

---

## How to Run

```bash
# Clone the repo
git clone https://github.com/Satvik-codes/whatsapp-ved.git

# Open in browser
open index.html  # macOS
start index.html # Windows
```

Or **deploy to Vercel** in one click — drag the folder onto [vercel.com/new](https://vercel.com/new).

---

## License

MIT

---

*Built with product thinking. All decisions explained in the accompanying Product Thinking Deck.*
