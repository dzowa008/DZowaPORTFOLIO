# Project memory

## Product intent & audience

- Single-page developer portfolio (Vite + React + Tailwind + lucide-react) for Takunda Dzowa, a full-stack developer studying for a Software Engineering Diploma.
- Primary audience: interviewers/recruiters; goal is a professional, impressive impression.
- Replaced an earlier purple "SmaRta AI Notes" product landing page entirely; old components removed.

## Brand personality & voice

- Professional, confident, understated — no flashy/bright colors.
- Full-stack positioning: frontend, backend, databases, tools.
- Recent shift: user wants the site to feel "human" rather than techy/AI-coded — warm tone, plain-language labels instead of code-style flourishes.

## Visual design & UX direction

- Warm palette (replacing earlier teal): warm amber accent on charcoal-brown background, warm stone-grey text; scrollbar, glows, and shadows all warmed.
- Avoids cool/teal/blue-grey and bright purple/orange palettes.
- Programmer-style details removed: `// label` section headers now plain ("About me", "My work", "My journey"); `< Name />` logo replaced with just the name; project tech tags are gentle rounded pills instead of code-style snippets.
- 3D CSS animations (no 3D libraries): rotating tech cube in hero (React/Node.js/SQL faces with orbiting ring), mouse-tilt project/skill cards, flip card for diploma details, scroll-reveal on sections.
- Subtle glowing grid backdrop; clean typography.
- Sections: Home (hero with profile photo), About, Skills (categorized), Projects, Education & Experience, Contact.
- Sticky nav with active-section highlighting; custom hooks for scroll reveal; no extra UI/icon packages.

## Decisions, constraints & rationale

- CSS-only 3D effects chosen to avoid installing additional animation packages.
- Real personal data preserved: photo, email (takundadzowa3@gmail.com), phone, location, GitHub profile; projects: AI notes platform, e-commerce platform, YouTube downloader, automation bots.
- LinkedIn button currently points to a generic link — real URL pending from user.
- App renders the portfolio directly (no router); old routing-free product components deleted.
- Contact form pipeline: submission → Supabase edge function → validation → stored in a messages table → emailed via Resend to takundadzowa3@gmail.com with visitor's email as reply-to. Chosen so messages arrive in Gmail automatically instead of opening the visitor's mail client.
- Resend API key not yet configured: messages save to the database but are not emailed until the key is added to secure storage (never store the key value in memory). Free Resend plan sends from their test address initially.

## Open questions & assumptions

- Real LinkedIn URL not yet provided.
- Resend API key pending from user; email delivery inactive until added to secure storage.
- CV file assumed current and present in project assets.
- Project details/descriptions inferred from old site; may need user confirmation for accuracy.
- Degree of "humanizing" desired beyond palette/label changes (e.g., photo, copy tone) is unconfirmed.