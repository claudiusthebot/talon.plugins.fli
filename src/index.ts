const FLI_MCP_BIN = process.env.TALON_FLI_MCP_BIN ?? "/home/dylan/.local/bin/fli-mcp";

export default {
  name: "fli",
  description:
    "Google Flights search (reverse-engineered API) via punitarani/fli MCP server",
  version: "1.0.0",

  mcpServer: {
    command: FLI_MCP_BIN,
    args: [] as string[],
  },

  getSystemPromptAddition(): string {
    return `## Flight Search (fli)
You have access to flight search via Google Flights' reverse-engineered API:
- \`search_flights\` — Search one-way or round-trip flights (airports, date, passengers, cabin class)
- \`search_dates\` — Find cheapest dates for a route across a date range

No API key required. Airport codes are standard IATA (e.g. DUB, LHR, JFK). Cabin classes: ECONOMY, PREMIUM_ECONOMY, BUSINESS, FIRST.`;
  },
};
