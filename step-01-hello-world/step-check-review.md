# Check of step-01-hello-world before commit

Checked on 2027-01-02 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are Claude's reading: check each quote yourself before you act on it.

**Where it ran:** your project thread, with `--run` and `--live`.

## 1. What the code found

2 exceptions:

- [ ] **"NOTES.md: no `Practice:` line: step 22's scorer reads it (not graded)"**. The line still says TODO (`NOTES.md`, under Practice).
- [ ] **"The live server (--live): it answered HTTP 403: ... Error 1010: Access denied"** (shortened here; the full line is in the report). Likely a false alarm. The same `tools/list` request got 403 with Python's default name (`Python-urllib`) and 200 with two other names, and the MCP Inspector listed both tools at the live URL. So Cloudflare seems to refuse the checker's own client, not AI apps.

## 2. Claude's review: leads to check yourself

- [ ] **Fork synced.** Evidence missing: the bootcamp repo has newer commits, including a changed step 01 README and new practice questions.
- [ ] **Code in the step folder and pushed.** Not yet: `src/`, `test/`, `NOTES.md`, the screenshots and the `cloudflare.config.ts` change are not committed.
- [ ] **No secrets.** See the code's report.
- [ ] **Deployed and the URL works.** The Inspector listed `greet` and `get_time` at the live URL.
- [ ] **Works in Claude and ChatGPT.** Evidence found: both screenshots show the Phambra MCP connector used, with a greeting and a time. They are cropped to the conversation.
- [ ] **NOTES.md starts with the live URL.** Evidence found: "Live server: https://learn-mcp-step-01.phambra.workers.dev/mcp" (`NOTES.md`, line 3).
- [ ] **Reflection.** Evidence found for all three lines. Quote: "It was hard to understand how to write a tool." (`NOTES.md`).
- [ ] **NOTES.md in your own words.** Claude drafted "What I built" and "My decisions". Read them and change them to your words.
- [ ] **What the 20-request test proves.** Quote: "gives each of 20 requests at once its own name back" (`test/index.test.ts`). It also passes with one shared server, so it shows that answers don't get mixed up, not that each request has its own server.

## 3. Not checked

The tag, because nothing is tagged yet.

## 4. Your decisions

- [ ] Whether the explanations in `NOTES.md` say what you would say.
- [ ] Whether to commit the two check files. It is optional.
