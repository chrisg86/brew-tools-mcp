import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { toolRegistry } from "./registry.js";
import { resolvePath } from "./resolver.js";
import { fetch } from "undici";
import z from "zod";

const NEXT_BASE_URL = process.env.NEXT_BASE_URL ?? "http://localhost:3000";

async function main() {
  const server = new McpServer({
    name: "nextjs-mcp-bridge",
    version: "1.0.0"
  });

  // register tools
  for (const tool of toolRegistry) {
    server.registerTool(
      tool.name,
      {
        title: tool.name,
        description: tool.description,
        inputSchema: z.object({
          uid: z.string().optional(),
          payload: z.any().optional()
        })
      },
      async (args: any) => {
        const resolved = resolvePath(tool.path, args);
        const url = NEXT_BASE_URL + resolved;
        const resp = await fetch(url, {
          method: tool.method,
          headers: { "Content-Type": "application/json" },
          body: ["GET", "DELETE"].includes(tool.method)
            ? undefined
            : JSON.stringify(args.payload ?? {})
        });
        const data = await resp.json();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(data, null, 2)
            }
          ]
        };
      }
    );
  }

  // connect over stdio
  const transport = new StdioServerTransport();
  await server.connect(transport)
}

main().catch(err => {
  console.error("Fatal error starting MCP bridge:", err);
  process.exit(1);
});
