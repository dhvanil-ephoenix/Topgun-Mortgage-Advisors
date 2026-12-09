# Copy review: new or changed text for client approval

All site text lives in `messages/en/*.json`. Copy taken **verbatim from the live site** (mission paragraphs, crew paragraph, program names and descriptions, the Doctor Loans footnote, legal pages, disclaimers) needs no review. The items below are **new or edited** and need the client's sign-off.

## Needs approval (drafted from TGMA facts)

| Where | Key(s) | What it says / why |
|---|---|---|
| Home › Hero station caption & 3D screens | `Machine.*` | The 5 steps (Apply → CCMP → Wingman Review → CMP → Clear to Close) and the short texts painted on the 3D machine. Based on the live mission copy. |
| Home › Proof strip | `Proof.*` | "4 hrs" (CCMP target), "<15 days" (avg to clear to close), "50+" programs (57 entries incl. sub-items), "14" licensed states. |
| Home › Our Crew stats | `CrewIntro.experienceValue`, `lendersValue`, `squadron` | Taken from the **team flyer image** on the live site ("nearly a century of collective mortgage experience", "almost 100 underwriting companies"). These are not in the site's HTML; please confirm they're current. |
| Home › Our Process | `Process.items.*` | 7 timeline steps. "Contract with confidence" and "Keys in hand" go slightly beyond the live text. |
| Home › Solutions teaser, VA band, Apply Online, Contact | `SolutionsTeaser.*`, `VaSpotlight.*`, `ApplyOnline.*`, `ContactSection.*` | New section intros and button labels. |
| Contact form | `ContactSection.form.consent` | SMS consent wording adapted from Privacy Policy §4. **Have compliance confirm the TCPA wording before the form goes live.** |
| Solutions hub & categories | `Solutions.*`, `Categories.*.body`, `Tags.*`, `Quiz.*` | Hub copy, category one-liners, filter tags, 5-question loan finder. The tag assigned to each program is in `src/content/programs.ts`. |
| Doctor Loans program | `Programs.doctor.body` | "Up to 100% financing with no PMI for qualified medical professionals." It was missing from the live Strategic page, so this line is new (from the homepage list + footnote). |
| VA page | `Va.*` | **Entirely new page.** Benefits, FAQ answers (COE, DD-214, funding fee, condo approval) and the disclaimer are general VA program facts; please have a licensed advisor review. |
| Footer | `Footer.copyright`, `Footer.tagline` | "© {year} Mpire Financial Group LLC. All rights reserved." is new. |
| 404 page | `NotFound.*` | New. |

## Fixes vs. the live site

- "Asset Uitlization" → "Asset Utilization".
- Doctor Loans added to the Strategic category (it was on the homepage list only).
- A real "Our Process" section now exists (the live Terms page linked to a missing `#our-process`).
- NMLS# formatting unified as "NMLS# 1234567".

## Open questions for the client

1. Is the background **jet video** licensed for commercial use? (See `docs/image-credits.md`.)
2. Can we get the **logo as SVG**?
3. Where should contact form submissions go (GoHighLevel webhook URL)? The form currently validates but sends nothing (`src/components/home/contact-form.tsx`, `TODO(crm)`).
4. Are there **real client reviews** (e.g. Google or Zillow) we can show? None exist on the live site, so none were added.
5. The team flyer spells "AMALIA"; the site says "Amaylia Aiken". Which is correct?
6. Does TGMA offer the **VA IRRRL / VA cash-out refinance**? If so, they can be added to the VA page.
