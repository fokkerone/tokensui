/**
 * Token UI MCP server (Streamable HTTP, stateless, read-only)
 *
 * Serves components, tokens, themes, wiki and llms.txt from lib/mcp/index.generated.json,
 * which scripts/build-mcp-index.mjs writes during the build.
 */

import { createMcpHandler } from 'mcp-handler'
import { registerToui, SERVER_INSTRUCTIONS } from '@/lib/mcp/server'
import pkg from '@/package.json'

const handler = createMcpHandler(registerToui, {
  serverInfo: { name: 'toui', version: pkg.version },
  instructions: SERVER_INSTRUCTIONS,
})

export { handler as GET, handler as POST, handler as DELETE }
