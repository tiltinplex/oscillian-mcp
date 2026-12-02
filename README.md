# Oscillian

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/tiltinplex/oscillian-mcp)

## Turn Blind Spots Into Breakthroughs

**Discover how other people experience what matters to you, with your AI alongside you.**

A portfolio. A relationship. A team's way of working. Something you are shaping and want to understand more clearly.

Oscillian introduces [Identity Discovery Feedback](https://oscillian.com/identity-discovery-feedback): a new category of feedback that brings independent perspectives together through relevant qualities, contextual comments and four corners of discovery. Countless questions can lead you in. Discover what you share, what you missed and what to appreciate, change or explore next.

AI can critique work, suggest interpretations and help you act on feedback. It cannot establish how particular people experience something unless their perspectives are available. Oscillian gives you a way to ask, bring their contributions into the conversation and explore what they reveal. This applies to people, work, products, organisations, news and events.

[Explore Oscillian](https://oscillian.com) · [Connect your assistant](https://oscillian.com/developers) · [Watch the real ChatGPT App demonstration](https://www.youtube.com/watch?v=IkJT-YlCMII)

## Connect

Remote MCP endpoint, using Streamable HTTP:

```text
https://oscillian.com/mcp
```

Find [Oscillian in Claude's directory](https://claude.ai/directory/oscillian), or add this URL in a compatible client's remote MCP connection settings. Public discovery works without an Oscillian account. Connect your account through OAuth to prepare and manage your sessions and return to your results.

Compatible MCP App hosts display the quality picker and Four Corners inside the conversation. Other MCP clients can use the structured tools and web links. Invitation recipients can respond on the web without an account.

Try asking:

> Help me explore how my portfolio comes across to people seeing it for the first time.

> I want to understand what our team notices about working together.

> Find a Pulse about news or an event I can explore.

## Try public discovery now

With Node.js 22 or later, from this repository:

```sh
node examples/discover.mjs "creative work"
```

The example connects to the real endpoint and searches published topics. It needs no dependencies, API key or account and creates no session. It prints topic references and available context for the next step.

## From a question to discovery

1. **Find a topic.** Discover a fitting inquiry and read its complete qualities and meanings.
2. **Start with your perspective.** Choose what fits your view and introduce the particular situation. Your selections stay private from respondents.
3. **Invite perspectives.** Create an invitation and share it with the people or AI you want to hear from. Respondents choose independently from the same qualities.
4. **Explore your Four Corners.** Return to the selections and original comments with your assistant.

| Corner | Relationship between selections |
| --- | --- |
| Aligned | Selected by you and at least one respondent |
| Revealed | Selected by respondents, not by you |
| Hidden | Selected by you, not by respondents |
| Untapped | Selected by neither within this session's inventory |

Each quality carries meaning of its own. Comments add context. The corners help you explore relationships between perspectives; a non-selection does not establish absence, and alignment is not necessarily consensus.

## Many ways in

Featured Topics include interpersonal relationships, brand and reputation, skills and capability, professional identity, thought leadership, creative work, user experience, social presence, fashion and style, and team culture.

**Pulses bring news and events into the conversation.** Explore how a shared moment lands, contribute your perspective and read public results when available.

**For teams and enterprise agents:** a manager can explore how colleagues experience working across branches. Their agents can help prepare the inquiry and bring permitted context into contributions. Shared qualities make the perspectives comparable; original comments preserve what each contributor noticed. Keep human experience and agent interpretation identifiable when preparing contributions. Your existing agents retain their own reasoning and coordination.

See the [authenticated journey and integration notes](INTEGRATION.md).

## Reuse the public vocabulary

Build with the [versioned Oscillian vocabulary release](https://oscillian.com/developers/vocabulary/2026-12-02.1.json). Its explicitly identified records and guidance are available under CC BY 4.0, with Oscillian attribution, a licence link and an indication of changes. See the [release scope and attribution instructions](https://oscillian.com/developers#vocabulary).

That licence applies to the specified release content. It does not license the hosted service, application code, private research or participant data, and does not imply endorsement. Connect to the live service when you need current discovery, account continuity and sessions.

## Reuse the example code

The source code in `examples/` and `scripts/` is available under the [MIT licence](LICENSE). Keep its copyright and permission notice when reusing it. This code licence is separate from the vocabulary release and does not license Oscillian’s application, service, brand, documentation or private data.

## Reference

- [Tool schemas](tools.json), captured from the public endpoint. The live `tools/list` response is authoritative.
- [Registry manifest](server.json) for `com.oscillian/oscillian`.
- [Live integration facts](https://oscillian.com/developers/mcp.json).
- [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/com.oscillian%2Foscillian/versions/latest).
- [Verified Glama listing](https://glama.ai/mcp/connectors/com.oscillian/oscillian).
- [Privacy](https://oscillian.com/privacy) and [contact](https://oscillian.com/contact).

This repository contains integration documentation and examples for the hosted service. The demonstration uses fictional contributions. It is not the Oscillian application source.
