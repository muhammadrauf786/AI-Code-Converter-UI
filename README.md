# AI Code Converter UI: Dual Pane Code Translator

A dual pane converter sketch: paste a snippet, pick one of eight target languages, and read highlighted idiomatic code with a copy button, backed by a small Express proxy that holds the model key.

Write-up with honest limits: https://muhammadrauf.com/ai-code-converter-ui-code-translator/

## Honest scope

- There is no source language selector or detection display. The model guesses what it is reading, ambiguous snippets can be misread silently, and there is no swap button or same language guard.
- The target language field is interpolated directly into the system prompt and never checked against the eight dropdown values. A direct caller can steer the system instruction, and the code field type is unchecked, so non string values slip past the length test.
- Compiles is a prompt request, not a result. Output is never parsed, compiled, linted or tested, there is no diff view or behaviour difference notes, preamble and truncation pass unnoticed, the finish reason is ignored, and default temperature means results vary by run.
- The 5,000 character cap means one snippet only: no file upload, project context, imports, types or package list. No history, save, download or share link, refresh loses both panes, and the copy toast fires before the clipboard promise confirms.
- Pasted code is sent to a third party model with no privacy notice, secret warning or redaction scan on the page. The route is unauthenticated with no rate limit, quota, timeout or cost ceiling, so unlimited requests can spend the owner key.
- Source pane is a plain textarea with no line numbers and Tab moves focus. Labels and announcements are missing, CDN assets load without integrity hashes, and mid flight changes can mismatch the arriving result. Credit: live counter with limit disabling, spinner, error banner, safe text rendering before Prism highlighting, fence stripping, presence and length validation, missing key response, responsive stacking, and real Supertest tests for validation and static files.

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Code-Converter-UI.git
cd AI-Code-Converter-UI
npm install
# Create a .env file with OPENAI_API_KEY, then:
npm start
```

## Usage

Paste a self contained snippet you already understand, pick the target language, convert, then compile and test the result against the original behaviour before using it. Do not paste secrets, credentials or client code, and do not expose the endpoint publicly until the target allowlist, rate limit and privacy notice exist.

## Testing

Syntax checks passed on all three JavaScript files on 28 December 2026. The existing Jest and Supertest suite covers missing code, over limit code and static file serving, but was not run in this check because dependencies are not installed. No server, browser or model was run. This README is based on a static trace of the committed source.

## Build order

1. Allowlist target language, type check code.
2. Source selector with visible detection.
3. Compile or parse output, report failures.
4. Behaviour difference notes beside result.
5. Finish reason and preamble handling.
6. Rate limit, quota, timeout, cancel.
7. Privacy notice and secret scan warning.
8. Download with extension, save history.
9. Confirm clipboard before showing toast.
10. Labels, announcements, editor Tab handling.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Treat every caller field as hostile until validated.

## License

MIT, see [LICENSE](LICENSE).
