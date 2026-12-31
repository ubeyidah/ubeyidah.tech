# Portfolio redesign: design research handoff

## Scope and source

This handoff compares this portfolio with the local inspiration clone at `../inspiratin-temp`. The folder is spelled `inspiratin-temp` on disk. This is a source-level review of the implementation and tokens; it is not a pixel-measured browser capture.

## Inspiration: visual system and layout

### Page composition

- The home page is a narrow, centered, single-column résumé page. Its content wrapper is `max-w-2xl` (672px), with `px-6` gutters, generous top/bottom padding, and `gap-14` between major sections.
- The hero puts a short greeting and role statement on the left, with a 96px avatar on mobile and 128px avatar at `md` on the right. At small widths it stacks with the portrait first.
- Sections follow a clear reading sequence: hero, about, work, education, skills, projects, hackathons, contact. Most section labels are small, bold, left aligned. Projects and hackathons switch to a centered display heading, short supporting paragraph, and a small pill label between faint horizontal rules.
- Work and education are compact rows: small circular logos, title and subtitle, dates aligned to the right. Work expands inline through an accordion. The project area uses a two-column card grid from `sm` upward; each card has a 192px media area, text, tags, and links.
- A fixed, centered dock floats near the bottom edge. It groups section links, social links, and theme control with separators, tooltips, translucent card fill, blur, and shadow. The icons magnify toward the pointer on desktop.
- The contact callout is a bordered rounded panel with a centered pill label and strong heading. A second grid accent sits behind its upper area.

### Signature background pattern

The grid at the top of the inspiration is `FlickeringGrid`, not the GitHub contribution graph. `layout.tsx` places it in an absolute 100px-tall, overflow-hidden layer at the top of the viewport. It draws 2px squares with 2px gaps, uses the foreground color at low random opacity, and masks it to fade out downward. The canvas flickers only while in view and resolves its color from the theme token. The same component appears behind the contact panel. The separate GitHub-like activity calendar is part of this portfolio and lives in `GitHubGraph`.

### Typography, shape, and motion

- Body/UI: Geist Sans, with Geist Mono reserved for code. The inspiration ships Clash Display Semibold and Cabinet Grotesk Medium font files, but the inspected page layout uses Geist via `next/font`; do not assume the shipped display files are active.
- Headings are mostly semibold/bold with tight tracking. Hero title scales from 30px to 48px; project/hackathon headings scale from 30px to 36px. Body copy uses muted foreground and relaxed leading.
- The base radius is `0.625rem` (10px), with derived radius steps. Cards, pills, tooltips, and the floating dock are mostly rounded-xl/full. Surfaces are quiet; borders and muted fills do most of the separation.
- Small motion is used to reveal sections, shift arrow icons on hover, expand accordion rows, and magnify dock items. The overall effect is restrained; the grid is the only ambient motion.

### Inspiration tokens

`src/app/globals.css` defines a grayscale semantic palette in OKLCH. Light mode is white background, near-black foreground, white cards, near-white muted/accent, and a soft neutral border. Dark mode shifts to charcoal background/card and near-white foreground, with translucent white borders. Primary is near-black in light mode and near-white in dark mode, so it is an inverse neutral rather than a brand hue. `--radius: 0.625rem`. Tailwind theme aliases semantic variables (`background`, `foreground`, `primary`, `muted`, `border`, etc.) so components do not hardcode most colors.

## Current portfolio: existing identity and system

### Page composition

- The site is wider and more editorial: `max-w-5xl` outer frame with visible side rails, borders, and full-width section bands. The home page sequence is header, compact portrait/role hero, biography, GitHub contribution calendar, featured projects, hobbies, achievements, articles, contact, and a custom footer.
- Current project cards are horizontal editorial rows with a header band, large screenshot, description, repo/live actions, and a striped technology rail. The separate projects route can show the full list.
- The header uses a wordmark, top navigation, theme toggle, and mobile menu. The site has an existing skip link and structured person metadata.
- Repeated connector strips and ruled frames create the current design language.

### Current tokens and type

- `app/globals.css` already has semantic OKLCH variables and light/dark mappings, but it is warmer than the reference: amber/brown primary (`hue ~58`), cream-leaning neutrals, and a `--stripe` token. It also has a five-step primary scale used by the contribution graph.
- Base radius is also `0.625rem`. Existing font setup includes DM Sans for the main app, Geist and Geist Mono variables, Instrument Serif Italic for the wordmark, and Source Serif 4 for editorial/blog use. Keep the serif accent as part of this portfolio’s personality instead of copying the inspiration’s all-sans treatment wholesale.
- Existing motifs include diagonal stripes, thin borders, amber accents, GitHub contribution blocks, and line animations. These can be unified under semantic tokens rather than replaced with unrelated one-off colors.

## Tailored direction for this portfolio

Use the reference for hierarchy and polish while retaining the portfolio’s warm character:

1. **Simplify the opening.** Use a borderless, centered page and the clear site navigation. Give the hero more deliberate type hierarchy and breathing room; let the profile and role statement read as the primary focal point.
2. **Add the top grid as a quiet accent.** Reuse the reference’s fading, low-opacity square grid above/behind the hero, driven by the existing foreground token. Keep the current GitHub activity calendar as a distinct data visualization below the intro; don’t conflate the two grids.
3. **Consolidate token ownership.** Keep warm amber as the brand accent, but define a concise palette and consistent muted/border/surface contrast across light and dark themes. Preserve the five activity levels for GitHub data. Use the existing radius scale and establish explicit content widths, section gaps, and heading sizes.
4. **Borrow the reference’s compact details selectively.** The logo/date rows, concise section labels, simple project tags, and hover arrow cues can make content easier to scan. The dock is an optional replacement for some navigation behavior, but the current top nav is more legible and familiar; decide based on mobile and keyboard behavior before adopting it.
5. **Keep personal content and signature moments.** The projects, Ethiopian developer/student story, contribution calendar, and interests should remain the content source. Rework their framing and spacing around them, rather than importing the reference’s resume content or copying its entire narrow layout.
6. **Set a motion budget.** Use the grid and small transitions as ambient polish. Preserve reduced-motion behavior and avoid stacking section reveal, flicker, and line animations so heavily that the portfolio feels busy.

## Suggested implementation order for the next phase

1. Establish shared layout primitives and token decisions (page width, rails, section spacing, type scale, border/surface use, warm accent).
2. Redesign the hero and opening region, including the fading square grid and clean separation from the GitHub calendar.
3. Apply the type, spacing, and interaction rules to project rows and the remaining sections.
4. Tune dark mode, responsive layouts, keyboard focus, and reduced-motion behavior as a coherent pass.

## Source files reviewed

- Inspiration: `../inspiratin-temp/src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/navbar.tsx`, `src/components/magicui/flickering-grid.tsx`, `src/components/magicui/dock.tsx`, and section components.
- Portfolio: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `components/Header.tsx`, `components/HeroSection.tsx`, `components/GitHubGraph.tsx`, `components/ProjectsSection.tsx`, and `components/Footer.tsx`.
