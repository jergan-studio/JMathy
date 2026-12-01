# JMathy — Jerg Math Wiki

JMathy is a multi-page reference wiki for Jerg Math. It documents operations, symbols, baselines, formulas, and worked examples. It also includes AI-readable documentation so assistants such as Gemini and ChatGPT can reference Jerg Math rules.

## AI support
- [AI usage guide](AI-GUIDE.md) — instructions, worked examples, and a reusable system prompt for AI assistants.
- [llms.txt](llms.txt) — AI-readable entry point to the JMathy documentation.

## Pages
- [Home](index.html)
- [Variables & baselines](variables.html)
- [Level 1 operations](level1.html)
- [Level 2 operations](level2.html)
- [Level 3 & advanced notation](level3.html)
- [Anglelation](anglelation.html)
- [Symbol glossary](glossary.html)

## Structure
- `index.html` — wiki landing page
- `assets/style.css` — shared styling
- Each topic is a separate HTML page with shared navigation.

## Publishing with GitHub Pages
In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub Pages will publish the root `index.html` and its linked pages.

## Documentation policy
Definitions are transcribed from the supplied Jerg Math notes. Conflicts and incomplete rules are marked for clarification rather than silently corrected.
