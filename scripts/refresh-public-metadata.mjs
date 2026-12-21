// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Oscillian
import { writeFile } from 'node:fs/promises';
import { initialize, rpc } from '../examples/discover.mjs';
const root = new URL('../', import.meta.url);
const { serverInfo } = await initialize();
const tools = await rpc('tools/list', {}, 2);
if (!Array.isArray(tools.tools) || !tools.tools.length) throw new Error('No public tool definitions returned');
if (tools.nextCursor) throw new Error('Paginated tool list. Read all pages before updating the snapshot.');
const response = await fetch('https://registry.modelcontextprotocol.io/v0.1/servers/com.oscillian%2Foscillian/versions/latest', { signal: AbortSignal.timeout(30000) });
if (!response.ok) throw new Error(`Registry HTTP ${response.status}`);
const entry = await response.json();
const server = entry.server;
if (server?.name !== 'com.oscillian/oscillian' || !server.remotes?.some(r => r.url === 'https://oscillian.com/mcp')) throw new Error('Unexpected registry identity');
if (server.name !== serverInfo.name) throw new Error('Live server and registry identities differ');
await writeFile(new URL('tools.json', root), JSON.stringify(tools, null, 2) + '\n');
await writeFile(new URL('server.json', root), JSON.stringify(server, null, 2) + '\n');
console.log(`Refreshed ${tools.tools.length} tools; registry ${server.version}. Review before publishing.`);
