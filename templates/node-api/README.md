# Node.js HTTP API

Use Node.js 22 or newer. Run `npm run build` to check the source and `npm start` to serve on port 3000. No dependencies or secrets are required.

Import this folder into Weond Engines. Set the start command to `npm start`, port to `3000` and health check to `/healthz`. The process listens on all interfaces and reads the port from `PORT` when provided.

Request `GET /` for a greeting and `GET /healthz` for `{"ok":true}`. Other paths return 404. Replace the greeting in `server.js` to build your API.

Open `/` in a browser to see the built-in reference page (`docs.js`). API clients receive JSON from the same path.
