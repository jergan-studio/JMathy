# JMathy — Jerg Math Wiki

JMathy is a multi-page reference wiki for Jerg Math. It documents operations, symbols, baselines, formulas, explanations, and worked examples.

## Features
- Search operations by name, symbol, formula, level, or keyword.
- Separate article pages for each operation.
- Level overview pages explain what learners will learn.
- Explanations include formula reading, worked examples where the rules are clear, and notes where definitions need clarification.
- AI-readable documentation for assistants such as Gemini and ChatGPT.

## AI support
- [AI usage guide](AI-GUIDE.md) — calculation method, dependencies, caveats, and reusable system prompt.
- [llms.txt](llms.txt) — AI-readable entry point.
- [Search index](assets/search-index.json) — searchable metadata for every documented operation.

## Pages
- [Home](index.html)
- [Variables & baselines](variables.html)
- [Level 1](level1.html)
- [Level 2](level2.html)
- [Level 3](level3.html)
- [Anglelation](anglelation.html)
- [Symbol glossary](glossary.html)

## Publishing with GitHub Pages
Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.

## Documentation policy
Definitions are transcribed from the supplied Jerg Math notes. Examples are added only where the documented formula supports them. Conflicts and incomplete rules are identified rather than silently corrected.
