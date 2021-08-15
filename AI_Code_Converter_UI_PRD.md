# Product Requirements Document (PRD)

**Project Title:** Day 095 - AI Code Converter UI
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Polyglot Developers, Students.

## 1. Executive Summary & Objective
A dual-pane code editor web interface. The user pastes code in Language A (e.g., Python) on the left side, selects Language B (e.g., JavaScript) from a dropdown, and the AI translates the code to Language B, displaying it on the right side. 

## 2. Core Features & Capabilities
- **Syntax Highlighting:** Uses a lightweight library like `Prism.js` or `highlight.js` to colorize both panes.
- **Idiomatic Translation:** Instructs the LLM not just to translate literally, but to use idiomatic patterns (e.g., using `list comprehensions` in Python instead of standard `for` loops).
- **Diff View (Optional):** Highlights the structural differences between the two paradigms.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** Real-time API integration.
- **Dependencies (Backend):** `express`, `openai`.
- **Dependencies (Frontend):** `prismjs` (CDN).

### 3.1 Required Directory Structure
```text
Day_095_AI_Code_Converter_UI/
├── Day_095_AI_Code_Converter_UI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Developer Productivity" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup dual-pane editor UI`.
  - **Commit 2:** Message: `Integrate Prism.js for syntax highlighting`.
  - **Commit 3:** Message: `Connect Express backend to OpenAI for code translation`.

## 5. Security & Edge Cases
- **Token Limits:** Users might try to paste a 10,000 line file. The frontend JS must enforce a character limit (e.g., max 5,000 chars) before making the fetch request to prevent massive API bills.
