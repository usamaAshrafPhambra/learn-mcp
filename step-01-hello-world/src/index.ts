import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server.ts";

// Created once. It keeps no request data: it calls createServer for every request.
const handler = createMcpHandler(createServer, { route: "/mcp" });

export default {
	fetch(request, env, ctx) {
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
