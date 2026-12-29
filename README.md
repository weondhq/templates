<a href="https://weond.com"><img align="right" src="https://weond.com/brand/badge/runs-on-weond-dark.svg" alt="Runs on Weond"></a>

# Weond starters

Choose a folder, copy it into a new Git repository and import the repository in Weond. To deploy directly from a fork, select the folder in the first column as the project root.

| Starter | Runtime | Build | Publish or start |
| --- | --- | --- | --- |
| [templates/nextjs-starter](templates/nextjs-starter) | Pages | `npm run build` | `out` |
| [templates/vite-react-starter](templates/vite-react-starter) | Pages | `npm run build` | `dist` |
| [templates/astro-portfolio](templates/astro-portfolio) | Pages | `npm run build` | `dist` |
| [templates/node-api](templates/node-api) | Engines | `npm run build` | `npm start` on port 3000 |
| [templates/static-landing](templates/static-landing) | Pages | None | `.` |

For the npm projects use Node.js 22.23.4 or newer and run `npm ci` from the selected folder. If you created a repository through the Weond catalog without a lockfile, use `npm install` first. Each starter includes instructions for local testing. Keep secrets out of the repository and browser code.

See the [deployment guide](https://docs.weond.com/) for connecting GitHub, inspecting build logs and finding your HTTPS URL.

## Contributing

Create a folder under `templates/` with a unique slug, a `template.json` manifest, source files and a README. Test a clean build from inside the folder before opening a pull request.

The Next.js, React, Astro and Node.js starters are MIT licensed. See the LICENSE file in each directory.
