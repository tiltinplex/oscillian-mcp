# Integrating Oscillian

Use the [live developer reference](https://oscillian.com/developers) and advertised MCP schemas for current behavior. This document supplies client workflow guidance; product definitions remain on the live website.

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
| Return | `list_sessions`, `read_session_results` | Owner access, original contributions and exact four corners of discovery |

Creating an invitation does not send it. Let the creator decide where to share it. For a demonstration, explicitly use fictional input and label it. Never generate responses and present them as real participants' experiences.

In compatible hosts, let the actual MCP App handle quality selection and results interaction. The textual tool result and App display are distinct: do not claim an App failed to render solely because its rendering is not visible to the language model.

## Preserve contribution evidence

For when and why to invite fresh perspectives, use the [live AI workflow explanation](https://oscillian.com/developers#perspective-discovery). For result meaning, use returned `interpretationGuide` and the [live reading guidance](https://oscillian.com/glossary#reading-your-results).

Carry original selections, comments and recorded provenance through the client. A session can contain human and AI contributions together. Describe origin only when supported by contributor information and evidence; otherwise leave it unknown. Using a browser or MCP does not prove authorship. Do not introduce a mandatory authorship declaration or separate result model.

## Vocabulary reuse and attribution

Follow the live [vocabulary release, licence scope and attribution instructions](https://oscillian.com/developers#vocabulary) for the exact package you reuse.

For live inquiries, use the service's current inventory revisions and returned references. A downloaded vocabulary release is not authority to replace captured session vocabulary or invent preparation keys.

## Enterprise example

A manager asks how working together feels across branches. Their assistant finds Team & Culture Alignment and reads its complete inventory. The manager prepares a specific introduction and starting view, then shares the invitation with relevant colleagues or their agents. Each contributes from its own experience or identified evidence. The manager returns to the combined result and explores differences alongside the original comments.

Oscillian supplies the shared inquiry and preserved contributions. Your framework decides how to coordinate agents. Multiple agents reading one source do not create multiple independent human experiences. No framework-specific adapter is required by the MCP endpoint; each client's OAuth and App support should be tested in that client.

## Maintaining this kit

Run `node scripts/refresh-public-metadata.mjs` to refresh the public tool snapshot and official registry manifest. Review the diff before committing. This reads public definitions only and does not touch sessions or invoke a model. Run the discovery example after a metadata update.

The refresh script updates metadata, not this prose. When changing a client workflow, check its affected claims and links against the live reference; keep product definitions and licence terms there rather than copying them here.

Keep examples small and executable. Add framework-specific examples after testing their complete connection and intended operation, rather than publishing unverified snippets.
