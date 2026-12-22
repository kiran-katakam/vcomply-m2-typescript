# Milestone 2 · TypeScript

Requires Node.js 22 or newer. Install with `npm ci` and compile with `npx tsc`.

- `npm run practice:1` shows the largest number, the empty-array result, and the top student. The three intentionally invalid examples are commented beside their compiler diagnostics.
- `npm run practice:2` shows all three payment variants, generic grouping, and validation of good and bad student JSON.
- `npm start` runs the Library Manager demonstration. It rejects two invalid books, adds and issues a book, shows errors for duplicate issue and unknown IDs, returns the book, and searches titles.

The Library Manager keeps data in memory for the demo. A discriminated union ties the borrower field to an issued book.
