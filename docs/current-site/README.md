# Current Site Snapshot: topgunmortgageadvisors.com

> Captured **2026-10-16** from the live site for the from-scratch redesign.
> All copy in these files is **verbatim** from the live site. Use these files instead of re-fetching the site.
> Notes marked **[Redesign note]** are observations, not site content.

## Files

| File | Live URL | What it holds |
| --- | --- | --- |
| [home.md](home.md) | `/` | One-page site: Hero, Our Crew, Our Mission, Our Solutions, Apply Online (team of 10), Contact Us |
| [core-financial-solutions.md](core-financial-solutions.md) | `/core-financial-solutions` | 18 loan programs with descriptions |
| [strategic-financial-solutions.md](strategic-financial-solutions.md) | `/strategic-financial-solutions` | 19 loan programs with descriptions |
| [specialty-financial-solutions.md](specialty-financial-solutions.md) | `/specialty-financial-solutions` | 19 loan programs with descriptions |
| [privacy-policy.md](privacy-policy.md) | `/p` | Full Privacy Policy (12 sections) |
| [terms-of-service.md](terms-of-service.md) | `/tos` | Full Terms of Service (8 sections) |

There are only these 6 pages. `sitemap.xml` is empty and `robots.txt` is blank. Guessed URLs (`/about`, `/contact`, `/apply`, `/privacy`, `/terms`) all redirect to `/error-404-page-not-found`.

## Business facts (single source of truth)

| Item | Value |
| --- | --- |
| Brand name | Top Gun Mortgage Advisors® (short: **TGMA**) |
| Legal entity | A registered d/b/a of **Mpire Financial Group LLC** ("powered by Mpire Financial") |
| Company NMLS# | **2108504** (same number for TGMA and Mpire Financial Group LLC) |
| Tagline / slogan | "Your Mission is Our Mission" |
| Secondary taglines | "We've got your Six." / "Your Mortgage Wingman" / "If you're working, we're working" |
| Phone | **(844) 845-TGMA** = **(844) 845-8462**, `tel:+18448458462` |
| Email | **tgma_help@mpirefi.com** (only shown on Privacy & Terms pages) |
| Address | Mpire World Headquarters, 189 S Orange Ave, Ste 2020, Orlando, FL 32801 |
| Hours | Monday to Friday, 9:00 am to 6:00 pm. After hours, Saturday & Sunday by appointment |
| Licensed states | AL, CA, FL, GA, IL, IN, MI, MN, NC, OH, PA, SC, TN, VA (New Jersey pending, per Privacy Policy) |
| Business type | Mortgage Broker & Correspondent Lender only (Connecticut: broker only) |
| Not accepted | New York properties (site not authorized by NY DFS) |
| Regulator link | https://nmlsconsumeraccess.org/ |
| Legal pages effective date | May 19, 2026 |

## Key differentiators (from the copy)

- **CCMP (Contingent Clear Mortgage Plan):** every client with a credit application gets one. Target: scheduled **within 4 hours** of the application.
- **CMP (Clear Mortgage Plan):** for clients whose documents are all submitted, reviewed and accepted.
- **Speed:** submission to clear-to-close averages **under 15 days**.
- **Military theme:** "Wingman", "crew", "mission", "we've got your six", Certified Military Home Specialist®. Strong VA-loan focus.
- **Breadth:** 56 loan program entries across 3 categories (some appear in more than one category).

## SEO metadata (homepage)

- **Title:** Top Gun Mortgage Advisors® powered by Mpire Financial NMLS#2108504
- **Description:** Top Gun Mortgage Advisors® offers VA, FHA, and strategic loans with fast approvals and Clear Mortgage Plans. Your mission is our mission.
- **OG image:** https://assets.cdn.filesafe.space/T9SyLiv4yhjPIu3aG3MG/media/6a6d58b8a4c8a1a2c3f07a89.png (the team photo)
- **Keywords:** John The Mortgage Guy, Your Mortgage Wingman, Mobile Mortgage Guy, Top Gun Mortgage Advisors, TGMA, Top Gun, mortgage advisors, VA home loans, FHA loans, USDA loans, conventional loans, jumbo loans, super jumbo loans, high balance loans, DACA mortgage, ITIN mortgage, renovation loans, reverse mortgage, cashflow support mortgage, home purchase reverse mortgage, down payment assistance, HELOC, HELOAN, chattel loan, modular home loan, manufactured home loan, asset utilization loans, interest-only mortgage, self-employed mortgage, bank statement mortgage, P&L mortgage, 1099 income mortgage, buy before you sell loan, bridge loan, 40-year mortgage, DSCR loan, fix and flip loan, short-term rental loan, long-term rental loan, no ratio DSCR, hard money loan, condotel financing, no income mortgage, one-time close construction loan, ground-up construction loan, commercial property financing, small commercial loan, large commercial loan, hotel financing, SBA real estate loan, cannabis business loan, international lending, tech funding, home equity agreement, Clear Mortgage Plan, fast mortgage approval, mission-ready mortgage team

## Current visual design (for reference only)

| Item | Value |
| --- | --- |
| Platform | GoHighLevel / LeadConnector site builder (Nuxt-rendered), behind Cloudflare |
| Primary accent | Gold `#F5D779` (most used), `#F5D065` |
| Base colors | Black `#000000`, white `#FFFFFF`, dark gray `#2B2B2B`, light gray `#F5F5F5` |
| Overlays | Black at 40–90% opacity over video and photos |
| Heading font | `'Arial Black', sans-serif` |
| Body font | `Arial, sans-serif` |
| Icons | Font Awesome 5 |
| Layout | Single long page; the nav bar is repeated at the top of every section; hamburger "☰" on mobile |

### Media assets (hosted on GoHighLevel storage, may change)

| Asset | URL |
| --- | --- |
| Logo | https://storage.googleapis.com/msgsndr/T9SyLiv4yhjPIu3aG3MG/media/6875c229445918f96e0a7c4c.png |
| Favicon | https://storage.googleapis.com/msgsndr/T9SyLiv4yhjPIu3aG3MG/media/674a0c953447a57ec112e849.png |
| Background video (Hero + Our Crew) | https://storage.googleapis.com/msgsndr/T9SyLiv4yhjPIu3aG3MG/media/6875a158cd09453cf15a4650.mp4 |
| Team group photo (also OG image) | https://assets.cdn.filesafe.space/T9SyLiv4yhjPIu3aG3MG/media/6a6d58b8a4c8a1a2c3f07a89.png |
| Headshots | See the team table in [home.md](home.md#apply-online-section-id-apply-online) |

## Redesign notes: issues found on the current site

1. **Doctor Loans mismatch:** the homepage lists "Doctor Loans up to 100%, no PMI(*)" under Strategic, but the Strategic detail page has no Doctor Loans entry.
2. **Typo:** homepage list says "Asset **Uitlization**"; the detail page spells it correctly ("Asset Utilization").
3. **Dead nav link:** the Terms page nav includes "OUR PROCESS" (`/#our-process`), but no such section exists on the homepage.
4. **Nav repeated per section:** the same menu is rendered at the top of every homepage section instead of one sticky header.
5. **Footer disclaimers differ:** the homepage footer has the full legal disclaimer (includes the NY notice); the subpages use a shorter one. Both versions are recorded in the page files.
6. **Hidden email:** the support email only appears on the legal pages, not in Contact Us.
7. **No real contact form:** "Contact Us" is just address, hours and phone. Every "Apply Online" link goes to an individual loan officer's external landing page (`*-lp.mytgma.com`).
8. **Inconsistent NMLS formatting:** "NMLS# 302000" vs "NMLS#1988317" (with and without a space).
9. **Duplicated programs:** DSCR appears in both Strategic and Specialty; Bridge Loan(s) appears in both too.
10. **Privacy meta description typo:** it starts with "rivacy Policy..." (missing "P").
