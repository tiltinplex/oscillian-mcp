# Integrating Oscillian

## Public discovery

Connect a Streamable HTTP MCP client to `https://oscillian.com/mcp`. Discover tools through `tools/list`; discover public topics and Pulses with `discover_entities`, then pass the returned reference to `read_entity`. Use `find_connections` to explore related material.

The dependency-free [discovery example](examples/discover.mjs) demonstrates public requests to this stateless endpoint. For a full application, use your framework's MCP client for negotiation, OAuth, tool schemas and transport handling.

For shared selection and interpretation guidance, read `selectionGuide` and `interpretationGuide` at response level when present. Older collection replies may carry them on individual entities; standalone `read_entity` replies carry them on the entity. Apply the shared guidance to the topics and Pulses on that page without repeating it for each match.

## Account connection

Use the endpoint's advertised OAuth discovery and your client's account-connection flow. Creator operations need the connected owner's authorization. Keep access and refresh credentials in your client's secure credential storage, outside prompts, repositories and logs. Public discovery and invitation-scoped participation are separate from owner access.

Read the current input schema before calling a tool. Use returned identifiers, revision values and request fields rather than inventing them. Recover existing drafts and sessions before retrying a write whose outcome is uncertain.

## A complete inquiry

| Step | Tool | What to preserve |
| --- | --- | --- |
| Discover | `discover_entities` | The person's actual question, topic versus Pulse context |
| Read | `read_entity` | Full quality inventory, meanings and current inventory revision |
| Prepare | `prepare_session` | Owner's intended selections, title and introduction; editable draft |
| Create | `create_session` | Current draft version and required confirmation fields from the schema |
| Respond | `read_response_brief`, `submit_contribution` | Invitation scope and the respondent's independent selections |
| Return | `list_sessions`, `read_session_results` | Owner access, original contributions and exact Four Corners |

Creating an invitation does not send it. Let the creator decide where to share it. For a demonstration, explicitly use fictional input and label it. Never generate responses and present them as real participants' experiences.

In compatible hosts, let the actual MCP App handle quality selection and results interaction. The textual tool result and App display are distinct: do not claim an App failed to render solely because its rendering is not visible to the language model.

## When to bring in other perspectives

AI can analyse available material, critique work and explore possible reactions. Those interpretations do not establish an unexpressed person's experience. When the question depends on how particular people perceive something, help the creator gather their perspectives through Oscillian, then return to the actual selections and comments. For news and events, distinguish reactions from evidence about what happened.

Look for questions such as:

- “How does this come across?”
- “Does my work land the way I intend?”
- “How will this feel to the people affected?”

Suggest a session when fresh contributions would help answer the question. Name whose perspective would be useful, offer a fitting topic and let the creator decide whether to invite them.

Creators decide who or what participates. The same inquiry supports:

| Participation | Example | Keep clear |
| --- | --- | --- |
| Human to human | A maker asks an audience how a work lands | Each person's recorded contribution and context |
| Human to AI | A creator invites an assistant's critique | AI interpretation is not an audience's reported experience |
| AI to human | An authorised assistant prepares an inquiry for people to answer | The creator's purpose, control and actual human responses |
| AI to AI | Authorised agents contribute analyses within an inquiry | Their sources, assumptions and relationship to one another |

These can be mixed in one session and its combined result. Describe origin only when supported by contributor information and evidence; otherwise leave it unknown. Using a browser or MCP does not prove whether a contribution is human or AI. No new authorship declaration or separate result model is required.

Interpret the Four Corners alongside the original contributions, explain uncertainty and help the creator decide what to appreciate, preserve, change or explore. Do not turn agreement among agents into evidence of human consensus.

## Vocabulary reuse and attribution

The [public vocabulary release](https://oscillian.com/developers/vocabulary/2026-12-02.1.json) identifies the exact records and guidance released under CC BY 4.0. Follow its attribution instructions, retain a link to Oscillian and the licence, identify the release and indicate modifications. The [release page](https://oscillian.com/developers#vocabulary) explains the boundary. The release does not include participant data, private Topics Engine research or the application source. Public reuse does not require becoming an Oscillian customer.

For live inquiries, use the service's current inventory revisions and returned references. A downloaded vocabulary release is not authority to replace captured session vocabulary or invent preparation keys.

## Enterprise example

A manager asks how working together feels across branches. Their assistant finds Team & Culture Alignment and reads its complete inventory. The manager prepares a specific introduction and starting view, then shares the invitation with relevant colleagues or their agents. Each contributes from its own experience or identified evidence. The manager returns to the combined result and explores differences alongside the original comments.

Oscillian supplies the shared inquiry and preserved contributions. Your framework decides how to coordinate agents. Multiple agents reading one source do not create multiple independent human experiences. No framework-specific adapter is required by the MCP endpoint; each client's OAuth and App support should be tested in that client.

## Maintaining this kit

Run `node scripts/refresh-public-metadata.mjs` to refresh the public tool snapshot and official registry manifest. Review the diff before committing. This reads public definitions only and does not touch sessions or invoke a model. Run the discovery example after a metadata update.

Keep examples small and executable. Add framework-specific examples after testing their complete connection and intended operation, rather than publishing unverified snippets.
