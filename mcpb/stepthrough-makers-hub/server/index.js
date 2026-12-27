#!/usr/bin/env node
// Stepthrough Makers Hub for Claude Desktop: a tiny stdio bridge to the free, remote Stepthrough MCP server
// (Streamable HTTP, no key): https://ynteractive.com/mcp
// Each JSON-RPC message Claude sends on stdin is POSTed to that URL; each reply is written to stdout. No dependencies,
// nothing stored on disk, no key or sign-in. Source: https://github.com/rbreen983/stepthrough-skills (MIT).
'use strict';
const URL_MAIN = process.env.STEPTHROUGH_MCP_URL || 'https://ynteractive.com/mcp';
// accept-encoding identity: plain bodies (the old supabase.co URL needed it: its gzip + chunked replies tripped Node's fetch;
// the ynteractive.com/mcp proxy does not, but plain bodies stay the safe default).
let session = null;
let queue = Promise.resolve();

function out(msg) { process.stdout.write(JSON.stringify(msg) + '\n'); }

function parseBody(text, type) {
  if (!text.trim()) return [];
  if ((type || '').includes('text/event-stream')) {
    const msgs = [];
    for (const block of text.split(/\r?\n\r?\n/)) {
      const data = block.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).join('\n');
      if (data) { try { msgs.push(JSON.parse(data)); } catch { /* skip non-JSON events */ } }
    }
    return msgs;
  }
  const j = JSON.parse(text);
  return Array.isArray(j) ? j : [j];
}

async function send(msg) {
  const headers = { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'accept-encoding': 'identity', 'user-agent': 'stepthrough-mcpb/1.0' };
  if (session) headers['mcp-session-id'] = session;
  try {
    const res = await fetch(URL_MAIN, { method: 'POST', headers, body: JSON.stringify(msg) });
    const sid = res.headers.get('mcp-session-id');
    if (sid) session = sid;
    const text = await res.text();
    if (msg.id === undefined || msg.id === null) return; // notification: no reply expected
    if (!res.ok && !text.trim()) throw new Error('HTTP ' + res.status);
    for (const m of parseBody(text, res.headers.get('content-type'))) out(m);
  } catch (e) {
    if (msg.id !== undefined && msg.id !== null) out({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: 'Stepthrough server unreachable: ' + (e && e.message) } });
  }
}

let buf = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  buf += chunk;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (!line) continue;
    let msg;
    try { msg = JSON.parse(line); } catch { continue; }
    queue = queue.then(() => send(msg));
  }
});
process.stdin.on('end', () => { queue.then(() => process.exit(0)); });
