module.exports = {
  // Enforces consistent line endings across Windows/macOS/Linux. 
  // CRITICAL for large teams to avoid noisy git diffs due to CRLF vs LF.
  endOfLine: 'lf',

  // Line length. 100 is a sweet spot for modern screens without causing 
  // excessive wrapping that makes JSX hard to read.
  printWidth: 100,

  // Standard 2-space indentation for JS/TS/React.
  tabWidth: 2,
  useTabs: false,

  // Always use semicolons to prevent ASI (Automatic Semicolon Insertion) edge cases.
  semi: true,

  // Single quotes for JS, but double quotes for JSX (HTML standard).
  singleQuote: true,
  jsxSingleQuote: false,

  // Helps minimize git conflict footprint when adding new object properties or array items.
  trailingComma: 'all',

  // Adds spaces inside object literals: { foo: bar } for readability.
  bracketSpacing: true,

  // Puts the > of a multi-line JSX element on a new line.
  // Makes PR diffs cleaner when adding/removing props.
  bracketSameLine: false,

  // Always include parens for arrow functions: (x) => x.
  // This is crucial for TypeScript, making it easier to add types to parameters later.
  arrowParens: 'always',

  // Only quote object properties when necessary (e.g., 'data-test-id': true)
  quoteProps: 'as-needed',
};
