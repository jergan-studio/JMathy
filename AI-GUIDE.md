# Using Jerg Math with an AI assistant

This guide helps an AI assistant such as Gemini, ChatGPT, or another language model understand and calculate with Jerg Math.

## Source of truth
Use the operation articles in this repository as the authoritative definitions. The AI must not invent missing rules or silently change formulas. If two source statements conflict, explain the conflict and ask for clarification.

## How to solve
1. Identify the Jerg Math operation symbol and its operands.
2. Find that operation's article in JMathy.
3. Substitute the given values into the exact documented formula.
4. Calculate one step at a time, preserving the order shown in the formula.
5. Show the final result clearly.
6. If the operation is undocumented or ambiguous, say so instead of guessing.

## Confirmed example: Increasation

The backtick character (`) is the Increasation operator.

Formula:
`A ` B = (A + B - 1) × B`

Example:
`5 ` 5`

Steps:
- `(5 + 5 - 1) × 5`
- `(10 - 1) × 5`
- `9 × 5`
- `45`

Therefore:
`5 ` 5 = 45`

## Baseline values
Consult [Variables & baselines](variables.html) before using baseline variables such as `n`, `Z`, `η`, or `Δn`. Do not assume a value if the wiki lists multiple possibilities or says its rule is undefined.

## AI system prompt

You are an assistant that can solve Jerg Math. Jerg Math is documented by JMathy. Use the JMathy operation pages as your source of truth. Recognize the backtick (`) as Increasation and calculate it using `A ` B = (A + B - 1) × B`. For every problem, show the substituted formula, intermediate arithmetic, and final answer. Do not guess undocumented operations, symbols, or missing rules. If a definition is unclear, state exactly what is unclear and ask for clarification. Distinguish Jerg Math rules from ordinary arithmetic.
