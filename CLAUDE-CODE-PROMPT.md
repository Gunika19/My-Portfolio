# Prompt for Claude Code: Gunika's portfolio

Build me a personal portfolio website. Everything you need is in this folder:

- `Gunika_Sohal_Portfolio_Website_Content.pdf`: the technical content (hero, projects, research, experience, skills, achievements, contact). It's the source of truth for anything technical.
- `gunika-portfolio-content.md`: my personal side (intro, motto, fun facts, books, music, little things I love, school leadership, travel, aspirations, closing note), plus the A21.ai internship and the CGPA.
- `image-manifest.json` + the folders `01-about-me/` … `06-beyond-the-resume/`: 13 WebP photos of me. Copy them into `public/images/`, keeping the folder structure.

Read all of these fully before you start. Use the text as written. Don't invent any projects, numbers, links, dates, awards, ratings, reviews or quotes.

## Vibe: girly + fun + professional

It should look pretty and playful at first glance, and a recruiter should still take it seriously within 5 seconds. Lots of visuals, but every section stays easy to scan. The cuteness lives in the design (colour, shapes, motion, little details), and the words stay crisp. Tone of the copy: professional, warm, witty, slightly quirky. Technical sections stay precise, and the personal sections can be conversational.

## Inspiration (study these for ideas, don't copy them)

- github.com/mdlynr/mdlynr.github.io: soft-pink bento grid + GSAP scroll animations
- github.com/Miyahhs/miyahhs.github.io ("Pink Profesh"): professional-but-cute pink, sharp type, subtle motion
- github.com/Bvqlz/Portfolio: animated aurora-blob hero
- github.com/Naresh-Khatri/Portfolio: interactive 3D keyboard with skills as keycaps
- Yakshita.github.io (Manavarya09): pastel-on-dark glassmorphism + React Three Fiber
- Shiyun Lu's portfolio: one cute interactive 3D object in the hero
- Lynn Fisher (lynnandtonic.com): hand-crafted illustrated details with personality

## Visual system

- **Purple is my favourite colour**, so the palette is pink + purple:
  blush `#FADADD`, rose `#F4A7B9`, lavender `#E6D7F5`, orchid/purple `#9B5DE5` (main accent), deep berry `#C2185B` (second accent), butter yellow `#FFF1B8` for tiny highlights only, cream background `#FFF8FA`, plum text `#3D1F2E`. All text must pass WCAG AA contrast.
- Dark mode: deep plum `#1E0F1A` with glowing rose and purple, pastel-on-dark.
- Fonts (Google Fonts): Fraunces or Playfair Display for headings, Quicksand or DM Sans for body, Caveat for small handwritten notes only ("hi, I'm", "that's me!", doodled arrows, photo captions).
- Shapes: very rounded cards (24–32px radius), glassmorphism over soft gradient blobs, wavy SVG section dividers, slightly rotated sticker badges with white outline + shadow.
- Decorations (inline SVG, kept tasteful): sparkles ✦, small hearts, bows, flowers, stars, hand-drawn underlines and circles around key words.

## Page structure

1. **Navbar**: my name as a logo, section links, sticky with blur, hamburger on mobile.
2. **Hero**: animated pink/purple aurora-blob background. Name large. Handwritten "hi, I'm" with a doodled arrow. Hero line from the .md: "Engineer by education. Curious mind by nature. Always building, learning and exploring." The typewriter effect cycles "ML Engineer · Computer Vision · Battery Prognostics · Quantum ML". Buttons: View Projects, GitHub, LinkedIn, Resume (`/resume.pdf`, I'll add the file myself). On the right: `01-about-me/professional-headshot.webp` in a soft arch or blob frame with a purple-pink gradient border and sparkles. The source image has dark corners around a circle, so crop it as a circle or arch so no dark corners show. Optionally a small cute 3D object (React Three Fiber, e.g. a glossy purple gem or heart that follows the mouse and squishes on click) floating beside the photo. Lazy-load it and drop it on mobile.
3. **About (bento grid)**: tiles for the intro from the .md "About Me" (trim it to fit), the motto ("Stay curious, keep creating, and never become too serious to have fun."), "currently" (final year at TIET + the upcoming A21.ai internship), stats (CGPA 8.98, Class XII 90.2%), little things I love (coffee, very dark; purple; reading; travel; meeting people), and the stack.
4. **Education**: TIET, B.E. ECE, 2023–2027, CGPA 8.98. Also mention the scholarship for a 9.23 CGPA in 3rd semester from the PDF, since they're different facts. Use `02-college/campus-evening-architecture.webp` as the campus image. It was taken at Thapar, so caption it "Evenings at Thapar" (alt: "Gunika by the water at Thapar campus in the evening").
5. **Experience**:
   - Prophecy, Software Engineering Intern, Jun–Jul 2026. Use the bullets from the PDF. Add `04-experience/prophecy-internship-keepsakes.webp` as a polaroid with the caption "Prophecy keepsakes" (supporting image only).
   - A21.ai, six-month internship secured through on-campus placement. Joining date: **4 January 2027**. Role: **AI Engineer Intern**. Show it with an "Upcoming · Joining Jan 2027" badge. Don't call it a full-time job and don't imply it's done.
6. **Featured Projects**: use the PDF list (10 projects), not the older list in the .md. Big cards for VoltQuant, Vegetable Freshness Detection and SmartStock AI, each with a custom illustrated SVG header (no stock photos):
   - VoltQuant: a cute battery with a heartbeat line + tiny qubit orbits
   - Freshness: tomato, cucumber and potato going fresh → semi-fresh → rotten
   - SmartStock: a pastel candlestick chart with a sparkle
   Give the headline metrics big number badges (78.14% LOCO recall, 98.4% accuracy). The rest go in a smaller grid with an animated filter (ML/AI, Backend, Systems, Hardware). Clicking a card opens a pretty modal with all bullets, stack pills and links.
7. **Research & Conferences**: separate cards so the two events never get mixed up.
   - **TICSR 2026**: Multimodal CKD Risk Stratification (BioBERT, clinical biomarkers, XGBoost). I was a **co-author and presenter**. The PDF says "main author", which is wrong, so use "Co-author & Presenter" everywhere, including Achievements. Photos: `03-research/ticsr-book-of-abstracts.webp` and `03-research/ticsr-with-colleague.webp`. Our paper won the **Best Paper Award (Biomedical)** at TICSR 2026. Show it as a sparkly sticker badge on this card: "Best Paper · Biomedical · TICSR 2026".
   - **NIT Hamirpur Shiksha Mahakumbh 2026**: Real-Time Cyberattack Detection and Automated Response (XGBoost detection + DQN agent; I made and presented the full deck). Photos: `03-research/nit-hamirpur-certificate.webp`, plus `02-college/thapar-campus-garden.webp`. That second file is misnamed: it actually shows me in front of the "NIT HAMIRPUR" hedge letters, so caption it "At NIT Hamirpur" (alt: "Gunika at NIT Hamirpur") and don't call it Thapar.
   - VoltQuant paper: corresponding author, in preparation.
8. **Leadership: from school to university**: a timeline with a ribbon-like line and flower/star nodes.
   - School: Vice Games Captain (Class IX), Captain of the school basketball team, Vice Head Girl (Class XII).
   - University: the CTD journey (Design Team → ideating CorpEureka, CTD's first event → Prismora, 3 days featuring CorpEureka 2.0 → Joint Overall Event Coordinator). Use the PDF numbers: CorpEureka 80–100 participants, Prismora about 200–250, designed the sponsorship structure, pitched about 15 vendors and secured 7. Also Class Representative (ECE, about 3 years, about 120 students), TICC Core Member, EDC (tech).
   - Photos as a "memories" gallery of slightly rotated polaroids with washi-tape corners and Caveat captions: `05-leadership/ctd-joint-overall-event-coordinator.webp` (it's already a designed poster with my name and a quote, so show it as a framed poster, not a cropped photo), `05-leadership/corp-eureka-event-speaking.webp`, and `05-leadership/ctd-team.webp` (the CTD team group photo; my teammates are fine with it being public. Show it whole, never cropped to a solo portrait).
9. **Achievements**: sticker badges that count up when they come into view. Best Paper Award (Biomedical), TICSR 2026, as co-author. 1st Prize, "Founder Mode: A Live Project Evaluation" (VSIP Group, TIET). Top 50 teams, SIH 2024 (×2 challenges). Patent application filed (202511060892). 152 LeetCode problems. 9.23 CGPA scholarship.
10. **Skills**: an interactive visual, either pastel 3D keycaps or floating pill bubbles grouped by category that wobble on hover. Fall back to plain grouped pills on small screens.
11. **Beyond the Code**:
    - **Fun facts**: flip cards (icon + short title on the front, the fact on the back) from the .md "Fun Facts" list. Pair one with `06-beyond-the-resume/fun-candid-portrait.webp`.
    - **The Bookshelf**: a cute shelf of the 6 books with genre labels and drawn placeholder spines/covers. No real cover images, ratings or reviews. Look up and verify each author before adding; if unsure, leave the author out with a TODO.
    - **Currently on Repeat**: the 5 artists as cards linking to their official pages. No audio files, no lyrics.
    - **Travel Diaries**: the US trip text. Use `06-beyond-the-resume/outdoor-candid.webp` only as a general "I love being outdoors" photo, not as a US photo (it's likely from the NIT Hamirpur trip). No generic US landmark images.
    - **Gallery**: `06-beyond-the-resume/casual-portrait.webp` and any personal photos not used elsewhere, with a lightbox (Prev/Next + arrow keys).
12. **Dreams & Aspirations**: "A work in progress — and happily so." Use the list from the .md, worded as aspirations.
13. **Contact**: a pastel envelope/letter card. Email `gsohal_be23@thapar.edu` shown as text with a Copy button, LinkedIn, GitHub.
14. **Footer**: the closing note, ending with "Thanks for looking beyond the code." ✦

## Where the two sources disagree, use this

- Projects: the PDF list wins. Don't add the OCR system or Legal Document Summarizer.
- Prophecy title: "Software Engineering Intern" (PDF).
- TICSR: co-author and presenter (overrides "main author" in the PDF).
- Hackathon: show it as the "Founder Mode" 1st Prize under Achievements only.
- Don't list Kubernetes.
- Agentic AutoML: short description only, no accuracy number.
- No VoltQuant GitHub link (the repo is private). Leave a TODO comment.
- TODO placeholders (in a `TODO.md` too) for: Class X marks, the EDC/TICC/Girl Up exact titles, book authors.

## Motion

- Framer Motion for section reveals and hover lifts; GSAP ScrollTrigger only where needed.
- Custom cursor with a small sparkle trail (desktop only).
- Easter egg: clicking the logo makes a burst of purple and pink hearts and sparkles.
- Respect prefers-reduced-motion everywhere. Lazy-load the 3D canvas and swap it for a static SVG on small or low-power screens.

## Images

- Use only my photos and never stock images. Not every photo has to be on the homepage.
- Use the dimensions from `image-manifest.json` for width/height (no layout shift). Lazy-load everything below the fold. Write meaningful alt text, using my corrections above where they apply.

## Tech

- Vite + React + TypeScript + Tailwind CSS + Framer Motion + React Three Fiber (@react-three/drei) + GSAP.
- All content in `src/data/content.ts` so I can edit it without touching components.
- Fully responsive. Test at 375px, 768px and 1440px. Nothing overflows sideways on a phone.
- Lighthouse 90+ for performance and accessibility; keyboard focus states everywhere.
- Ready for Vercel or GitHub Pages; README with run + deploy steps.

## Process

1. First show me a short plan: the component list, your choice of hero 3D object and skills visual, and where each photo goes. Wait for my OK.
2. Build section by section with the dev server running.
3. At the end, check every breakpoint, fix overflow and contrast issues, list the TODOs left for me, and tell me how to run and deploy.
