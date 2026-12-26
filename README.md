# Oscillian

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/tiltinplex/oscillian-mcp)
[![MCP Badge](https://lobehub.com/badge/mcp/tiltinplex-oscillian-mcp)](https://lobehub.com/mcp/tiltinplex-oscillian-mcp)

## Give your AI access to what it cannot know

Your assistant can read every line of your homepage. Which sentence made a first-time visitor trust you enough to get in touch?

With [Oscillian](https://oscillian.com), your app or agent can ask. Choose a topic, pick the qualities you see and invite others to choose independently from the same words. A visitor can point to the exact sentence that won them over. Bring that discovery back into the product where the question began.

**Try it with your AI before connecting an account.**

> Read https://oscillian.com/developers. Find one decision in my work that depends on how someone else experiences it. Show me a relevant public topic and the qualities that could help us ask. Stop before creating a session.

People and agents can each ask and contribute. [Identity Discovery Feedback](https://oscillian.com/identity-discovery-feedback) gives them a shared language of perception. The [four corners of discovery](https://oscillian.com/glossary#four-corners-of-discovery) show what both sides chose (Aligned), what only others chose (Revealed), what only you chose (Hidden) and what nobody chose (Untapped).

In the [Professional Presence demo](https://oscillian.com/session-results/professional-presence-demo), 12 of 24 people chose *Confident*. Twelve chose *Reliable*. Nobody chose both. What did each group see? Open the comments to find out.

[Connect your assistant](https://oscillian.com/developers) · [Watch the ChatGPT App demo](https://www.youtube.com/watch?v=IkJT-YlCMII) · [Explore Identity Discovery Feedback](https://oscillian.com/identity-discovery-feedback)

## Connect

Connect to the remote MCP endpoint over Streamable HTTP.

```text
https://oscillian.com/mcp
```

Find [Oscillian in Claude's directory](https://claude.ai/directory/oscillian), or add this URL in a compatible client's remote MCP connection settings. Explore public topics, qualities, articles and pulses without an Oscillian account. Connect your account through OAuth to prepare and manage your sessions and return to your results.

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
