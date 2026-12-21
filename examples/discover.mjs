// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Oscillian
// Node.js 22+. Public discovery only: no account, API key or model required.
const protocolVersion = '2025-11-25';

export async function rpc(method, params = {}, id = 1) {
  const headers = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' };
  if (method !== 'initialize') headers['MCP-Protocol-Version'] = protocolVersion;
  const notification = method === 'notifications/initialized';
  const response = await fetch('https://oscillian.com/mcp', {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id: notification ? undefined : id, method, params }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`MCP HTTP ${response.status}`);
  if (notification) return;
  const text = await response.text();
  const messages = response.headers.get('content-type')?.includes('text/event-stream')
    ? text.split(/\r?\n\r?\n/).map(event => event.split(/\r?\n/).filter(line => line.startsWith('data:')).map(line => line.slice(5).trimStart()).join('\n')).filter(Boolean).map(JSON.parse)
    : [JSON.parse(text)];
  const message = messages.find(item => item.id === id);
  if (!message || message.error) throw new Error(JSON.stringify(message?.error || 'Missing RPC response'));
  if (message.result?.isError) throw new Error(JSON.stringify(message.result));
  return message.result;
}

export async function initialize() {
  const initialized = await rpc('initialize', {
    protocolVersion, capabilities: {},
    clientInfo: { name: 'oscillian-public-example', version: '1.0.0' },
  });
  if (initialized.protocolVersion !== protocolVersion) throw new Error('Unsupported MCP version: ' + initialized.protocolVersion);
  await rpc('notifications/initialized');
  return initialized;
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  const initialized = await initialize();
  console.log('Connected:', initialized.serverInfo.name);
  const result = await rpc('tools/call', {
    name: 'discover_entities',
    arguments: { query: process.argv.slice(2).join(' ') || 'creative work', kind: 'topic', limit: 3 },
  }, 2);
  console.log(JSON.stringify(result.structuredContent || result.content, null, 2));
}
