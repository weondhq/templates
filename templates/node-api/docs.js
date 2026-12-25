// The page a browser sees at "/". API clients get JSON from the same path.
export const docsPage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Node API — reference</title>
<style>
  :root { --page: #f6f7f9; --card: #fff; --ink: #17202b; --muted: #5a6573; --line: #dfe3e9; --accent: #1f6f43; color-scheme: light dark; }
  @media (prefers-color-scheme: dark) { :root { --page: #11151b; --card: #181e27; --ink: #e7ebf0; --muted: #98a3b2; --line: #2a333f; --accent: #6fd29b; } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--page); color: var(--ink); font: 15px/1.6 system-ui, -apple-system, 'Segoe UI', sans-serif; }
  main { width: min(760px, 100% - 32px); margin: 0 auto; padding: 56px 0; }
  h1 { margin: 0; font-size: 30px; letter-spacing: -0.02em; }
  h2 { margin: 40px 0 12px; font-size: 17px; }
  p { margin: 8px 0 0; color: var(--muted); }
  ul { margin: 0; padding: 0; list-style: none; background: var(--card); border: 1px solid var(--line); border-radius: 8px; }
  li { display: grid; grid-template-columns: 62px minmax(120px, 160px) 1fr; gap: 12px; padding: 14px 18px; }
  li + li { border-top: 1px solid var(--line); }
  b { color: var(--accent); font-weight: 600; }
  code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; }
  pre { margin: 0; padding: 16px 18px; overflow-x: auto; background: var(--card); border: 1px solid var(--line); border-radius: 8px; }
  a { color: var(--accent); }
  @media (max-width: 520px) { li { grid-template-columns: 62px 1fr; } li span { grid-column: 1 / -1; } }
</style>
</head>
<body>
<main>
  <h1>Node API</h1>
  <p>A small JSON service with no dependencies. The service is running.</p>
  <h2>Endpoints</h2>
  <ul>
    <li><b>GET</b><a href="/">/</a><span>Greeting as JSON; this page in a browser.</span></li>
    <li><b>GET</b><a href="/healthz">/healthz</a><span>Readiness check used before traffic is switched.</span></li>
  </ul>
  <h2>Try it</h2>
  <pre>curl -H 'Accept: application/json' https://your-project.example/</pre>
  <h2>Errors</h2>
  <p>Errors are JSON with an <code>error</code> field: 404 for unknown paths, 405 for methods other than GET and HEAD.</p>
</main>
</body>
</html>
`;
