# Day 095 - AI Code Converter UI

A developer productivity tool that translates code between popular programming languages using idiomatic paradigms (not just a literal translation). 

## Features
- **Polyglot Translator:** Translate code into Python, JavaScript, Go, Rust, Java, C++, C#, and PHP.
- **Idiomatic Conversion:** Leverages OpenAI to re-write code naturally (e.g. converting a traditional `for` loop in Java to an `Array.map()` in JavaScript).
- **Dual-Pane Interface:** A clean side-by-side editing layout.
- **Syntax Highlighting:** Integrated with Prism.js to dynamically colorize the output code based on the selected language.
- **Limit Enforcement:** Enforces a strict 5,000 character limit on both the frontend and backend to protect API budgets from excessive token usage.

## Setup
1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file and add your `OPENAI_API_KEY`:
   ```
   OPENAI_API_KEY=your_sk_key_here
   ```
4. Run `npm start` to launch the server on port 3000.
5. Open your browser to `http://localhost:3000`.

## Testing
Run `npm test` to execute the Jest test suite, which verifies that character limit bounds and payloads are securely handled by the backend API.

---

### White-Hat Educational Disclaimer
*This project is built for educational and productivity purposes as part of a 365-day AI project challenge. Always review AI-generated code before utilizing it in production environments.*
