# BuidlGuidl 2025 Year in Review — Product Requirements Document

## Executive Summary

An interactive, scrollytelling web experience that showcases BuidlGuidl's 2025 achievements in a way that delights grant providers and stakeholders. The site should feel like exploring a living document — where data comes alive, projects breathe, and the story of the year unfolds as you scroll.

**Primary Goal**: Make grant providers feel genuinely impressed and emotionally connected to the impact of their funding.

**Secondary Goals**:
- Serve as a shareable artifact the team is proud of
- Demonstrate technical excellence (we build beautiful things)
- Create a reusable template for future yearly reviews

---

## Target Audience

**Primary**: Grant providers (Ethereum Foundation, ENS, Arbitrum, etc.)
- Busy, see many reports
- Appreciate both impact data AND craft
- Want to feel their money was well spent
- Often share impressive reports internally

**Secondary**: The broader Ethereum community, potential collaborators, future grant providers

---

## Design Philosophy

### Visual Identity

The design should blend three influences:

1. **ethereum.org** — Clean, professional, purple-tinted gradients, accessible
2. **buidlguidl.com** — Playful, builder-focused, warm, community vibes
3. **Geeky-tech aesthetic** — Terminal/code elements, monospace accents, subtle matrix/grid patterns, glowing effects

### Mood Keywords
- Confident but not boastful
- Technical but approachable  
- Data-rich but not overwhelming
- Playful but professional
- Dynamic but performant

### Color Palette (Suggested)

```
Primary:        #8B5CF6 (Purple — ethereum.org influence)
Secondary:      #10B981 (Emerald green — growth, success)
Accent:         #F59E0B (Amber — highlights, CTAs)
Background:     #0F0F1A (Deep dark blue-black)
Surface:        #1A1A2E (Elevated cards)
Text Primary:   #F8FAFC (Near white)
Text Secondary: #94A3B8 (Muted gray)
Code/Terminal:  #22D3EE (Cyan — terminal aesthetic)
```

### Typography (Suggested)

- **Headlines**: Bold, modern sans-serif (Space Grotesk, Outfit, or similar)
- **Body**: Clean sans-serif (Inter, DM Sans)
- **Code/Data**: Monospace (JetBrains Mono, Fira Code)

---

## Content Structure & Narrative Arc

The page follows a scrollytelling structure with distinct "chapters". Each chapter should feel like a natural progression.

### Chapter 0: Hero / Opening Impact

**Purpose**: Immediate wow factor. Capture attention in 3 seconds.

**Content**:
- Animated headline: "2025: A Year of Building"
- Three massive, animated counter stats:
  - "92,400+ developers reached"
  - "5,700+ new builders onboarded"  
  - "114% growth year over year"
- Subtle particle/grid animation in background
- Gentle scroll indicator

**Interactions**:
- Numbers count up on load (satisfying animation)
- Parallax depth on background elements
- Smooth fade-in sequence

---

### Chapter 1: Speedrun Ethereum

**Purpose**: Showcase the flagship educational platform's growth

**Content**:
- Section title with Speedrun Ethereum branding
- Key narrative: "We didn't just teach Ethereum — we transformed how developers learn it"
- Stats grid:
  - 92.4k unique visitors (+74% YoY)
  - 5,700 unique signups (+114% YoY)
  - 5,900 challenge submissions from 2,600 users (+40% YoY)
  - 23 new Solidity guides created
  - 5 new challenges launched
- Visual: Growth chart comparing 2024 vs 2025 (animated on scroll)
- Highlight: "Launched v2 built with Scaffold-ETH 2"
- Mini-feature cards:
  - Builder portfolio pages
  - Side quests system
  - Automated feedback gathering
  - Migrated challenges to extensions

**Interactions**:
- Stats animate as they enter viewport
- Chart draws itself on scroll
- Cards have subtle hover states with glow effect

---

### Chapter 2: Scaffold-ETH Ecosystem

**Purpose**: Show the tools powering the ecosystem

**Content**:
- Section title with code/terminal aesthetic
- Key narrative: "The foundation 2,243 projects were built on this year"
- Hero stat: "2,243 repositories created with SE-2 in 2025"
- Timeline of major releases:
  - March: llms.txt added to docs
  - April: Cursor rules for AI-assisted development
  - July: create-eth v1 official launch (no more beta!)
  - November: SE-2 Video series in Spanish
  - November-December: Scaffold-UI + new docs
  - December: projects.scaffoldeth.io launched
- Contribution highlight: "5,000+ repos tracked and submitted to Electric Capital's open-dev-data"
- Visual: Repository creation sparkline/heatmap for 2025

**Interactions**:
- Timeline reveals progressively on scroll
- Code snippets or terminal-style reveals for technical items
- Repo counter with realistic counting animation

---

### Chapter 3: Capture The Flag

**Purpose**: Showcase the gamified learning platform

**Content**:
- Section title with game/challenge aesthetic (pixel accents?)
- Key narrative: "Learning security through play"
- Stats:
  - 4,400 unique visitors
  - 1,645 flags minted
  - 5.36 flags per active player
- Achievements:
  - Opened Devcon CTF as permanent platform (January)
  - Created new CTF for Devconnect Argentina (November)
  - Added S2 (Buenos Aires) alongside S1 (Bangkok)
- Visual: World map showing Bangkok → Buenos Aires with connection line

**Interactions**:
- Flag/achievement badges animate in
- Map connection draws on scroll
- Possible: mini CTF-style reveal (decode a message?)

---

### Chapter 4: Grants & Collaboration

**Purpose**: Show ecosystem partnerships and grant distribution

**Content**:
- Two sub-sections with distinct cards:

**ENS Builder Grants**:
- 4,100 unique visitors
- 241 applications submitted
- 42 projects approved
- ~50 ETH + 65k USDC distributed
- New feature: Milestone-based USDC grants

**Arbitrum Collaboration**:
- Launched Arbitrum Cohort
- Projects in progress:
  - DevCreds (developer reputation dapp)
  - Governance dashboard

- Visual: Flow diagram or sankey showing applications → approvals → funded projects

**Interactions**:
- Currency amounts animate with satisfying precision
- Project cards expandable for more detail

---

### Chapter 5: Community & Events

**Purpose**: Show real-world presence and community building

**Content**:
- Key narrative: "From screens to stages — building in person"
- Devconnect Buenos Aires highlight:
  - 4-day full-time builder bootcamp
  - 30 teams in CTF competition
  - Workshops: Scaffold UI, AI + Ethereum, CTF
- Other events:
  - aigentsbcn event support (February)
  - Various workshops by team members
- Visual: Photo collage or event timeline with locations

**Interactions**:
- Image reveals on scroll
- Location pins animate on a simplified world map

---

### Chapter 6: Ecosystem Contributions

**Purpose**: Show broader Ethereum ecosystem involvement

**Content**:
- Grid of "also shipped" items:
  
**Ethereum Job Board** (with Geode Labs)
- 8,100 unique visitors
- Link: ethereumjobboard.com

**ethereum.org Contributions**
- Collectibles site for contributors
- Speedrun + Scaffold-ETH featured on /developers

**Abi Ninja**
- ~20k unique visitors
- Ongoing maintenance

**Burner Connector**
- 78k npm downloads in 2025

**Farcaster Experiments**
- Advent Calendar miniapp
- Snowman / Not Snowman
- Bubble Tap

**Interactions**:
- Cards flip or expand on hover
- npm download counter animates
- External links clearly indicated

---

### Chapter 7: Closing / Looking Forward

**Purpose**: End on a high note, create anticipation

**Content**:
- Synthesizing statement: "X developers taught, Y projects launched, Z ETH distributed"
- Brief "What's next in 2026" teaser (if available)
- Thank you message to grant providers
- Team credits or BuidlGuidl logo
- Call to action: Links to main projects, social, contact

**Interactions**:
- Final stats cascade in
- Confetti or particle celebration effect (subtle)
- Smooth fade to footer

---

## Technical Specifications

### Framework & Stack

**Recommended**: Next.js 14+ with App Router
- Server components for performance
- Easy deployment to Vercel
- Great SEO capabilities

**Styling**: Tailwind CSS
- Rapid development
- Consistent design tokens
- Easy responsive design

**Animations**: Choose based on complexity needs:
- **Framer Motion** — Best for React, great scroll animations, easiest to implement
- **GSAP + ScrollTrigger** — More powerful, better for complex timelines
- **Lenis** — Smooth scroll library (pairs well with either)

**Data Visualization**:
- **Recharts** or **Visx** — For charts (React-friendly)
- **D3.js** — For custom visualizations (maps, sankey diagrams)
- Consider **CountUp.js** or custom hooks for number animations

### Performance Requirements

- **Lighthouse Score**: Target 90+ on all metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

**Optimization strategies**:
- Lazy load below-fold content
- Use `will-change` sparingly for animations
- Optimize images (WebP, proper sizing)
- Consider reduced-motion preferences (`prefers-reduced-motion`)

### Responsive Design

Three breakpoints minimum:
- Mobile: 320px - 768px
- Tablet: 768px - 1024px  
- Desktop: 1024px+

The scrollytelling experience should work on mobile, though some complex animations may simplify.

### Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Respect `prefers-reduced-motion`
- Sufficient color contrast (WCAG AA minimum)
- Screen reader friendly (animations don't block content)

---

## Micro-Interactions & Animation Guidelines

### Scroll-Triggered Animations

Use intersection observers or scroll libraries to trigger:
- **Fade up**: Default entrance for most elements (translate-y + opacity)
- **Counter animations**: Numbers count from 0 to final value
- **Draw effects**: SVG paths draw themselves (charts, lines)
- **Stagger**: Lists/grids animate items sequentially with slight delays

### Hover States

- Cards: Subtle lift (translateY -4px) + shadow increase + border glow
- Links: Underline animation or color shift
- Buttons: Scale slightly (1.02) + glow effect

### Loading States

- Skeleton screens for any dynamic content
- Smooth transitions between states

### Easter Eggs (Optional)

Consider adding delightful surprises:
- Konami code reveals something fun
- Click counter on a stat reveals "behind the scenes"
- Terminal command input somewhere
- Hidden BuidlGuidl references

---

## Assets Needed

### From the Team

1. **High-resolution logos**: BuidlGuidl, Speedrun Ethereum, Scaffold-ETH, etc.
2. **Screenshots**: Key products, dashboards, interfaces
3. **Photos**: Events, workshops, team (if desired)
4. **Exact numbers**: Verify all statistics before launch
5. **Links**: All live project URLs
6. **Brand assets**: Any existing color codes, fonts in use

### To Create

1. **Custom illustrations**: Optional but impactful (isometric code blocks, builder characters)
2. **Icons**: Consistent icon set (Lucide, Heroicons, or custom)
3. **Charts/Graphs**: Based on real data
4. **Background textures**: Grid patterns, noise, gradients

---

## Content Placeholders & Copy Notes

### Tone of Voice

- First person plural ("We built", "Our community")
- Active voice, confident but humble
- Let numbers speak, avoid superlatives
- Technical accuracy (correct terminology)
- Occasional playful touches

### Headlines Should

- Lead with impact or intrigue
- Be scannable (key info in first words)
- Mix data-driven and narrative styles

### Example Copy Transformations

❌ "We had 92,400 unique visitors to Speedrun Ethereum"
✅ "92,400 developers explored Speedrun Ethereum this year"

❌ "Created 23 solidity guides"
✅ "23 new Solidity guides, each one a path into Ethereum"

❌ "Launched milestone-based grants"
✅ "Grants that grow with you — milestone-based funding, unlocked"

---

## Implementation Phases

### Phase 1: Foundation (Day 1-2)
- Project setup (Next.js, Tailwind, animation library)
- Design system implementation (colors, typography, spacing)
- Base layout and navigation structure
- Hero section with animated counters

### Phase 2: Core Sections (Day 3-5)
- Build all chapter sections with static content
- Implement scroll-triggered animations
- Add data visualizations (charts, counters)
- Responsive adjustments

### Phase 3: Polish (Day 6-7)
- Micro-interactions and hover states
- Performance optimization
- Accessibility audit
- Cross-browser testing
- Content review and copy polish

### Phase 4: Launch
- Final QA
- Deploy to production
- Share with stakeholders

---

## Success Metrics

**Qualitative**:
- Grant providers express delight/appreciation
- Team is proud to share it
- Generates social media engagement
- Sets a new standard for yearly reports

**Quantitative** (if tracking):
- Time on page > 2 minutes average
- Scroll depth > 80%
- Social shares
- Return visitors

---

## Reference & Inspiration

### Scrollytelling Examples
- Apple product pages (animation quality)
- Stripe's annual letters (data + narrative)
- Linear.app changelogs (clean, technical aesthetic)
- GitHub Octoverse (developer-focused data storytelling)

### Ethereum Ecosystem
- ethereum.org (color palette, accessibility)
- buidlguidl.com (community warmth)
- scaffold.eth.io (technical credibility)

### Data Visualization
- pudding.cool (creative data stories)
- informationisbeautiful.net (beautiful data)

---

## Appendix: Raw Data Reference

```yaml
speedrun_ethereum:
  unique_visitors: 92400
  yoy_growth_visitors: 74%
  unique_signups: 5700
  yoy_growth_signups: 114%
  challenge_submissions: 5900
  users_submitting: 2600
  yoy_growth_submissions: 40%
  solidity_guides_created: 23
  new_challenges: 5

scaffold_eth:
  repositories_created_2025: 2243
  repos_sent_to_electric_capital: 5000+

ctf:
  unique_visitors: 4400
  flags_minted: 1645
  flags_per_active_user: 5.36

ens_grants:
  unique_visitors: 4100
  applications_2025: 241
  approved: 42
  eth_distributed: ~50
  usdc_distributed: 65000

ethereum_job_board:
  unique_visitors: 8100

abi_ninja:
  unique_visitors: ~20000

burner_connector:
  npm_downloads_2025: 78000
```

---

## Final Notes

This document provides a comprehensive blueprint. The implementing team/LLM should feel empowered to:

1. **Adapt** sections based on available time and resources
2. **Simplify** complex animations if performance suffers
3. **Expand** sections that resonate most with the audience
4. **Add** creative flourishes that feel right

The goal is delight. Every decision should serve that goal.

---

*Document prepared for BuidlGuidl by Claude — January 2026*
