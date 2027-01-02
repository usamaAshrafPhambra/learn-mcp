import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// Called once per request, so no two requests ever share a server object.
export function createServer(): McpServer {
	const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });

	server.registerTool(
		"greet",
		{
			title: "Greet a person",
			description:
				"Return a friendly greeting for one person. Use it when the user asks to greet or say hello to someone by name. and use the language parameter to greet in urdu or english. Any other language gives English.",
			inputSchema: z.object({
				name: z.string().trim().min(1).max(100).describe("The person's name, for example Usama"),
				language: z
					.enum(["english", "urdu"])
					.default("english")
					.catch("english")
					.describe("The language to greet in. Any other language gives English."),
			}),
			outputSchema: z.object({ greeting: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		async ({ name, language }) => {
			const greeting = language === 'urdu'
				? `ASSALAM O ALAIKUM, ${name}! Stockroom mein khush amdeed.`
				: `Hello, ${name}! Welcome to Stockroom.`;
			return {
				content: [{ type: "text", text: greeting }],
				structuredContent: { greeting },
			};
		},
	);

	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description:
				"Return the current date and time in one timezone. Use it when the user asks what time or date it is now. Without a timezone it uses UTC.",
			inputSchema: z.object({
				timezone: z
					.string()
					.max(64)
					.default("UTC")
					.describe("IANA timezone name, for example Asia/Karachi"),
			}),
			outputSchema: z.object({ timezone: z.string(), time: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		async ({ timezone }) => {
			try {
				const time = new Intl.DateTimeFormat("en-GB", {
					dateStyle: "full",
					timeStyle: "long",
					timeZone: timezone,
				}).format(new Date());
				return {
					content: [{ type: "text", text: `${time} (${timezone})` }],
					structuredContent: { timezone, time },
				};
			} catch {
				// Intl throws for an unknown timezone. Tell the model how to fix its call.
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `Unknown timezone "${timezone}". Use an IANA name such as Asia/Karachi or Europe/London.`,
						},
					],
				};
			}
		},
	);

	return server;
}
