import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

async function callTool(id: number, name: string, args: object) {
	const response = await exports.default.fetch("http://localhost/mcp", {
		method: "POST",
		headers: {
			Host: "localhost",
			"Content-Type": "application/json",
			Accept: "application/json, text/event-stream",
			"MCP-Protocol-Version": "2026-07-28",
			"Mcp-Method": "tools/call",
			"Mcp-Name": name,
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: {
				name,
				arguments: args,
				_meta: {
					"io.modelcontextprotocol/protocolVersion": "2026-07-28",
					"io.modelcontextprotocol/clientInfo": { name: "test", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});
	return { status: response.status, body: await response.text() };
}

it("gives each of 20 requests at once its own name back", async () => {
	const names = Array.from({ length: 20 }, (_, i) => `Person-${i}-end`);
	const languages = Array.from({ length: 20 }, (_, i) => `Language-${i}`);
	const replies = await Promise.all(names.map((name, i) => callTool(i, "greet", { name, language: languages[i] })));
	replies.forEach((reply, i) => {
		expect(reply.status).toBe(200);
		expect(reply.body).toContain(`Hello, ${names[i]}!`);
	});
});

it("explains how to fix an unknown timezone", async () => {
	const reply = await callTool(1, "get_time", { timezone: "Mars/Base" });
	expect(reply.body).toContain("Unknown timezone");
});

it("uses UTC when no timezone is given", async () => {
	const reply = await callTool(1, "get_time", {});
	expect(reply.body).toContain("(UTC)");
});
