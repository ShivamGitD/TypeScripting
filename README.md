# Phase 2: TypeScript Core Learning Roadmap

Welcome to Phase 2! This repository builds directly on top of the modern JavaScript (ES6+) concepts from Phase 1. 

TypeScript is not a completely new language; it is simply JavaScript with a strict layer of **labels** (types) added on top. Browsers cannot read TypeScript, so it gets compiled (translated) back into regular JavaScript before running. Its only job is to catch your errors in your code editor *before* your users experience them in the browser.

## Why This Structure?
Modern frameworks like Svelte 5 and React heavily rely on TypeScript to ensure components receive the exact data they expect. We are entirely skipping legacy TypeScript features (like Enums and Namespaces) to focus exclusively on the 20% of TypeScript used in 80% of modern codebases.

You will focus on:
1. **Typing Data** (Primitives, Arrays, Objects via Interfaces)
2. **Managing Uncertainty** (Unions, Narrowing)
3. **Advanced Reusability** (Generics, Utility Types)

## Directory Index
Please follow these folders in order:
*   `01-Primitives_and_Arrays`
*   `02-Typing_Functions`
*   `03-Interfaces`
*   `04-Union_and_Literal_Types`
*   `05-Type_Aliases`
*   `06-Narrowing`
*   `07-Typing_Promises`
*   `08-Generics`
*   `09-Utility_Types`