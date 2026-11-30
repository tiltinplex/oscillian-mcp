# Oscillian

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/tiltinplex/oscillian-mcp)

## Turn Blind Spots Into Breakthroughs

**Discover how other people experience what matters to you, with your AI alongside you.**

A portfolio. A relationship. A team's way of working. Something you are shaping and want to understand more clearly.

Oscillian brings your starting perspective together with outside contributions through shared qualities. Explore what connects, what surprises you and what you want to preserve, change or understand next.

[Explore Oscillian](https://oscillian.com) · [Connect your assistant](https://oscillian.com/developers) · [Watch the real ChatGPT App demonstration](https://drive.google.com/file/d/1uQPb0rQj-2vU0fi29wxPEnBNojnYN_zb/view)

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

## Reference

- [Tool schemas](tools.json), captured from the public endpoint. The live `tools/list` response is authoritative.
- [Registry manifest](server.json) for `com.oscillian/oscillian`.
- [Live integration facts](https://oscillian.com/developers/mcp.json).
- [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/com.oscillian%2Foscillian/versions/0.1.1).
- [Verified Glama listing](https://glama.ai/mcp/connectors/com.oscillian/oscillian).
- [Privacy](https://oscillian.com/privacy) and [contact](https://oscillian.com/contact).

This repository contains integration documentation and examples for the hosted service. The demonstration uses fictional contributions. It is not the Oscillian application source.
