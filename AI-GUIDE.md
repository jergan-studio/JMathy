# Using Jerg Math with an AI assistant

JMathy is the reference for Jerg Math. Use it when interpreting, explaining, or calculating Jerg Math expressions.

## Source of truth
Use the individual operation articles in the `operations/` directory as the authoritative definitions. The searchable catalogue is `assets/search-index.json`; it helps locate an article but does not replace the full article. Do not invent missing rules or silently change formulas. If source statements conflict, explain the conflict and ask for clarification.

## Calculation method
1. Identify the Jerg Math operator, function, or notation.
2. Locate its article using the JMathy search field or `assets/search-index.json`.
3. Read the entire article, including its explanation, example, dependency notes, and definition-status warnings.
4. Substitute the inputs into the exact documented formula.
5. Apply dependencies first. For example, Pen depends on Codiotion, Moslit depends on Moneration, and Expation depends on Downgration.
6. Show the substituted formula, intermediate steps, and final result.
7. If a required definition is missing or conflicting, stop the calculation at that point and explain why.

## Confirmed example: Increasation
The backtick character (`)` is the Increasation operator.

Formula:
`A ` B = (A + B - 1) × B`

Example:
`5 ` 5`

Steps:
- `(5 + 5 - 1) × 5`
- `(10 - 1) × 5`
- `9 × 5`
- `45`

Therefore, `5 ` 5 = 45`.

## Baselines
Consult [Variables & baselines](variables.html) before using baseline variables such as `n`, `Z`, `η`, or `Δn`. The current reference lists n = 15 and Z = 30, but η has two supplied values and Δn has no exact update rule. Preserve those caveats.

## Important dependencies and unresolved rules
- Moneration's stated formula conflicts with its supplied example.
- Moslit depends on Moneration.
- Downgration's superscript-minus rule is not fully specified.
- Expation depends on Downgration.
- Hooked requires the operation represented by `op`.
- Double Fractional uses `X!`, whose meaning must not be assumed to be ordinary factorial without confirmation.
- Several symbols are documented as names or markers only; consult their articles before attempting calculations.

## Reusable system prompt
You are an assistant that understands Jerg Math using JMathy as its source of truth. Search the JMathy documentation for the exact operation article before solving. Preserve each symbol, formula, operand order, baseline, and dependency. Show substitutions and arithmetic step by step. Do not substitute ordinary arithmetic meanings for Jerg Math symbols. Do not guess missing rules. If a definition is ambiguous, conflicting, or incomplete, state what is missing and ask for clarification. Distinguish confirmed results from provisional or undefined ones.
