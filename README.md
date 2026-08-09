# 🍗 Mega Chicken — Sentiment & Brand Analysis Report

An interactive, single-scroll web report that turns a 19-page PDF brand-intelligence study into a living dashboard — animated score gauges, live charts, a collapsible recommendations panel, and scroll-driven reveals, built with plain HTML, CSS, and JavaScript.

> Corporate social listening & brand intelligence study analyzing 103 customer comments about **Mega Chicken** (Ajah, Lagos, Nigeria) across TikTok, YouTube, Facebook, and Instagram.

---

## 🔗 Live Preview

Open `index.html` in any modern browser — no build step, no server required.

## ✨ Features

- **Animated score gauges** — Customer Satisfaction, Brand Reputation, and Positive Sentiment Share count up and sweep in on load/scroll
- **Live charts** (via Chart.js) — sentiment donut, platform-by-platform comparison, emotion breakdown, named-entity frequency, parts-of-speech split, and top recurring themes
- **Scroll-reveal interactions** — cards, charts, and tables fade and rise into view as you scroll, staggered for a natural rhythm
- **Cursor-reactive hero** — a soft spotlight follows your pointer across the cover section, with drifting ember particles in the background
- **Collapsible recommendations accordion** — six strategic workstreams (Customer Experience, Marketing, Brand Positioning, Social Media, Product, Expansion) tucked into an expandable panel
- **Sticky, scroll-aware navigation** — the side nav tracks which section you're reading and highlights it automatically
- **Fully responsive** — collapses into a mobile-friendly floating menu below ~860px
- **Print-friendly** — a dedicated print stylesheet strips animations and decorative elements for clean PDF export
- **Accessible by default** — visible focus states and full `prefers-reduced-motion` support

## 🛠️ Built With

| Layer | Tech |
|---|---|
| Structure | HTML5 |
| Styling | Vanilla CSS (custom properties, Grid/Flexbox, no framework) |
| Interactivity | Vanilla JavaScript (`IntersectionObserver`, no build tools) |
| Charts | [Chart.js](https://www.chartjs.org/) via CDN |
| Fonts | [Fraunces](https://fonts.google.com/specimen/Fraunces) · [Inter](https://fonts.google.com/specimen/Inter) · [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Google Fonts) |

## 📁 Project Structure

```
mega-chicken-report/
├── index.html      # Report markup & content
├── styles.css       # Design system, layout, animations
├── index.js        # Charts, gauges, scroll-reveal, nav, accordion logic
└── README.md
```

## 🚀 Getting Started

Clone the repo and open the file directly — this is a static, dependency-free page:

```bash
git clone https://github.com/cjnnekwelugo/mega-chicken-report.git
cd mega-chicken-report
open index.html   # or just double-click it
```

For live-reload during development, any static server works too:

```bash
npx serve .
```

## 📊 What's Inside the Report

1. Executive Summary
2. Methodology
3. Sentiment Analysis (overall + platform-by-platform)
4. Emotion Analysis
5. Brand Analysis (strengths, weaknesses, pain points, standout products)
6. Named Entity Recognition
7. Parts-of-Speech Analysis
8. Statistical Summary & Dashboard
9. Narrative Summary
10. Strategic Recommendations
11. Conclusion
12. Appendix (scoring methodology, sample sizes, disclaimer)

## 📝 About This Project

This report was built as a Turing Tech class project — the original analysis (103 comments, sentiment/emotion/NER/POS classification) was compiled into a static PDF, then rebuilt here as an interactive front-end piece to practice data-driven UI design, animation, and layout with plain web fundamentals (no frameworks).

## 👤 Author

**Nnekwelugo Chijioke Emmanuel (CJ)** — *Cjesco*
Aspiring full-stack developer & AI enthusiast

- GitHub: [@cjnnekwelugo](https://github.com/cjnnekwelugo)

## 📄 License

This project is for educational/portfolio purposes. Feel free to fork it for learning — please don't reuse the Mega Chicken brand analysis content commercially without permission.
