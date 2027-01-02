# Step 01 notes: Hello World: A Minimal Remote MCP Server on Cloudflare

Live server: https://learn-mcp-step-01.phambra.workers.dev/mcp
Route: On my own
Hours: total 2h

## What I built and how to run it

A small remote MCP server on Cloudflare Workers. It has two tools and no sign-in:

- `greet` takes a required `name` and returns a greeting.
- `get_time` takes an optional IANA `timezone` (UTC if it is missing) and returns the current time. An unknown timezone returns an error that says how to fix it.

Where the code is:

- `src/index.ts` receives each request and passes it to the MCP handler.
- `src/server.ts` builds a new MCP server for each request and defines the tools.
- `test/index.test.ts` has the 3 tests.

Run these in `step-01-hello-world/`:

| Command | What it does |
| --- | --- |
| `npm install` | Installs the packages |
| `npm run dev` | Runs the server at `http://localhost:5173/mcp` |
| `npm run typecheck` | Checks the types |
| `npm test -- --run` | Runs the tests once |
| `npm run deploy` | Deploys to Cloudflare (sign in first with `npx cf auth login`) |

To try the tools in the MCP Inspector while `npm run dev` is running:

```bash
npx -y @modelcontextprotocol/inspector@2.22.0 --web --server-url http://localhost:5173/mcp --transport http --protocol-era modern
```

## My decisions

- `compatibilityDate` is 2026-12-31, not the day I built it (2027-01-02), because the installed Workers runtime supports dates only up to 2026-12-31.
- `vite-plus` is 1.12.0, newer than the version `cf init` chose, because the older one had security warnings.
- The test with 20 requests at once shows that answers don't get mixed up. It also passes with one shared server, so it does not prove that each request gets its own. Passing the `createServer` function to `createMcpHandler` does that.
- Before I agreed to the install, I asked what the 280 MB of packages were. I had the packages installed first, and asked to see the code before it was written.
- I asked how the whole flow works before I let Claude write the files, and I ran the deploy to Cloudflare myself.

## Practice

Practice: TODO (Usama)

## Reflection

- What I learned: basic tools, and how to build and test them
- What was hard, and how I got past it: It was hard to understand how to write a tool. Claude wrote it first, and then I asked Claude to teach me what is here and what it can do. I was also curious about how I can change a tool myself if I need to.
- What I will learn next on my own: I want to know how I can write complex tools and use them
