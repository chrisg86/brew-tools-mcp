export type McpTool = {
  name: string;
  description: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  inputSchema: {
    type: "object";
    properties: object; // keep this generic
    required?: string[];
  };
};
