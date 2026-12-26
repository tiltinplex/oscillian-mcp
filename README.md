# Oscillian

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/tiltinplex/oscillian-mcp)
[![MCP Badge](https://lobehub.com/badge/mcp/tiltinplex-oscillian-mcp)](https://lobehub.com/mcp/tiltinplex-oscillian-mcp)

## Turn Blind Spots Into Breakthroughs

**What do people notice about you that you might be missing?**

In Oscillian’s fictional [Professional Presence demo](https://oscillian.com/session-results/professional-presence-demo), 12 of 24 people chose *Confident*. Twelve chose *Reliable*. Nobody chose both.

Now imagine these were your results. Where would you take the conversation with your AI?

> Compare the comments from the people who chose *Reliable* with those who chose *Confident*. What did each group notice about me? What could I ask them next?

[Oscillian](https://oscillian.com) brings independent perspectives into your AI conversation. Ask about your work, a relationship or how your team works together. Choose the qualities you see, then share a link. Each person chooses independently from the same set and can add a comment.

The [four corners of discovery](https://oscillian.com/glossary#four-corners-of-discovery) show where your choices overlap, where they differ and which qualities nobody picked. Read the comments with your AI and decide what to keep, change or explore next.

[Connect your assistant](https://oscillian.com/developers) · [Watch the ChatGPT App demo](https://www.youtube.com/watch?v=IkJT-YlCMII) · [Explore Identity Discovery Feedback](https://oscillian.com/identity-discovery-feedback)

## Connect

Connect to the remote MCP endpoint over Streamable HTTP.

```text
https://oscillian.com/mcp
```

Find [Oscillian in Claude's directory](https://claude.ai/directory/oscillian), or add this URL in a compatible client's remote MCP connection settings. Public discovery works without an Oscillian account. Connect your account through OAuth to prepare and manage your sessions and return to your results.

Compatible MCP App hosts display the quality picker and four corners of discovery inside the conversation. Other MCP clients can use the structured tools and web links. Invitation recipients can respond on the web without an account.

Try one of these questions.

> Help me explore how my portfolio comes across to people seeing it for the first time.

> I want to understand what our team notices about working together.

> Find a pulse about a news story I can explore.

## Try public discovery now

Run the example from the repository root with Node.js 22 or later.

```sh
node examples/discover.mjs "creative work"
```

The example negotiates MCP `2025-11-25` and searches published topics on the live endpoint. It needs no dependencies, API key or account and creates no session. It prints topic references and available context for the next step.

## Explore the experience

The live [methodology](https://oscillian.com/identity-discovery-feedback) explains the inquiry and the [four corners of discovery](https://oscillian.com/glossary#four-corners-of-discovery). Explore [topics](https://oscillian.com/ontology/topics) and [Oscillian Pulse](https://oscillian.com/pulse). Follow the [integration workflow](INTEGRATION.md) to bring a question from your own application into Oscillian and use the discoveries where the question began.

Product meaning, participation and current connection behavior come from the live website and published MCP responses. This kit provides executable examples and client integration guidance.

## Reuse the public vocabulary

See the live [vocabulary release, licence scope and attribution instructions](https://oscillian.com/developers#vocabulary). Apply the terms of the exact downloaded release. Use the connected service for current discovery and sessions.

## Reuse the example code

The source code in `examples/` and `scripts/` is available under the [MIT licence](LICENSE). Keep its copyright and permission notice when reusing it. This code licence is separate from the vocabulary release and does not license Oscillian’s application, service, brand, documentation or private data.

## Reference

- [Tool schemas](tools.json), captured from the public endpoint. The live `tools/list` response is authoritative.
- [Registry manifest](server.json) for `com.oscillian/oscillian`.
- [Live integration facts](https://oscillian.com/developers/mcp.json).
- [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/com.oscillian%2Foscillian/versions/latest).
- [Oscillian on Glama](https://glama.ai/mcp/connectors/com.oscillian/oscillian).
- [Privacy](https://oscillian.com/privacy) and [contact](https://oscillian.com/contact).

This repository contains integration documentation and examples for the hosted service. It is not the Oscillian application source.
