import type { McpTool } from "./types";

export const toolRegistry: McpTool[] = [
  {
    name: "listRecipes",
    description: "List all recipes in the system.",
    method: "GET",
    path: "/api/recipe",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "getRecipeById",
    description: "Fetch a specific recipe by UID.",
    method: "GET",
    path: "/api/recipe/:uid",
    inputSchema: {
      type: "object",
      properties: {
        uid: { type: "string" }
      },
      required: ["uid"]
    }
  }
];
