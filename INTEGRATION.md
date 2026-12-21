# Integrating Oscillian

Start with the question your user is trying to answer. Whose experience could change what they decide? An assistant can help identify that person, frame the question and bring their response back to the work that prompted it.

## Public discovery

Use the [live developer reference](https://oscillian.com/developers) and [machine-readable connection guide](https://oscillian.com/developers/mcp.json). Connect a Streamable HTTP client to `https://oscillian.com/mcp`. The [discovery example](examples/discover.mjs) connects and searches without an account. For an application, use your framework’s MCP client for negotiation, transport and OAuth.

Read `tools/list` for current input and output schemas and `oscillian://inquiry-contract` for the meaning of identifiers, revisions and results. The contract, protocol and vocabulary have separate versions.

Search published topics and pulses with `discover_entities`. Pass a returned `ref` to `read_entity` for the complete inventory or explore relationships with `find_connections`. To get up to three complete inventories during discovery, pass `include_preparation: true` and follow `nextOffset` for more.

Read `selectionGuide` and `interpretationGuide` once per page when supplied at the response level. A standalone `read_entity` carries guidance on the entity. Older collection replies may also provide guidance on individual entities.

## Account connection

Use the endpoint’s advertised OAuth flow and request only the permissions the owner needs for this workflow. Store credentials in the client’s secure credential store. Keep them out of prompts, repositories and logs. A new client needs its own authorised access to private history. Recover existing drafts and sessions before retrying a write whose outcome is uncertain.

## A complete inquiry

| Step | Tool | What to preserve |
| --- | --- | --- |
| Discover | `discover_entities`, `find_connections` | The question, the situation and whose perspective matters |
| Read | `read_entity` | The exact topic or pulse, its inventory revision, meanings and preparation keys |
| Prepare | `prepare_session`, `read_draft` | The creator’s private choices, title, introduction and editable draft |
| Create | `create_session` | The reviewed `draft_id`, `draft_version` and `content_hash` |
| Share | `read_invitation`, `manage_session` | The respondent link, invitation status and optional [website embed](https://oscillian.com/developers#website-responses) |
| Respond | `read_response_brief`, `submit_contribution` | The invitation and the respondent’s independent choices using the item IDs in that brief |
| Return | `list_sessions`, `read_session_results` | Owner access, original contributions, comments and the four corners of discovery |

Use a fresh UUID as `request_id` for each draft save or contribution. Reuse it only for an identical retry. To reopen a saved draft in the picker, use `prepare_session` with `resume: true` and its `draft_id`. If a draft or inventory has changed, reread it before continuing.

Creating an invitation sends no messages. Share the respondent link through the creator’s chosen channel. Keep the creator’s results link private. Respondents need no account. They choose without seeing the creator’s selections or other individual responses.

For a pulse, check the preview and response brief for public participation details. Explain when selections contribute to combined public totals. Names, comments and starting selections stay within the session. Preserve any withdrawal link for the respondent.

Compatible MCP App hosts display the picker and results inside the conversation. Verify the interactive view in the host separately from the tool response. Other clients can use structured results and returned links.

## Preserve contribution evidence

Follow the [AI workflow guidance](https://oscillian.com/developers#perspective-discovery) and [guidance for reading results](https://oscillian.com/glossary#reading-your-results). Preserve original selections, comments and recorded provenance. Describe authorship only when supported by the evidence. Neither a browser nor an MCP connection identifies who contributed. If the origin is unknown, leave it unknown. No authorship declaration is required.

An interview, review or observation can inspire an inquiry. Keep the original account distinct from an assistant’s interpretation. If an assistant maps a customer’s words to qualities, those choices are the assistant’s interpretation. To hear from that customer, invite them to choose independently. Label fictional demonstrations and simulations clearly.

## Vocabulary reuse and attribution

Follow the [vocabulary release, licence scope and attribution instructions](https://oscillian.com/developers#vocabulary) for the exact package you reuse. Use current preparation keys for the selected inventory and captured item IDs for the invitation. A downloaded vocabulary package grants no access to private sessions.

## Enterprise example

A manager wants to understand how working together feels across branches. Their assistant finds Team & Culture Alignment, reads its inventory and helps the manager prepare a specific introduction and private starting view. Colleagues or their agents contribute independently. Several agents interpreting the same report still draw on one source.

Back in the team’s planning tool, the manager reviews the permitted results alongside the original comments. Which practice should another branch try? Whose experience would help the team decide? Keep the evidence, interpretation and proposed action distinct. Check access before sharing anything with another team or application.

Each client can use the same hosted endpoint without a framework-specific adapter. Verify OAuth, independent participation, results access and App support in each host before recommending the workflow.

## Maintaining this kit

Run `node scripts/refresh-public-metadata.mjs` to refresh the public tool snapshot and registry manifest. Review the diff and run the discovery example. Both commands use public data and leave sessions untouched.

Check affected instructions, examples and links against the live reference. The refresh script updates metadata only. Test a framework’s complete connection and intended operation before publishing a framework-specific example.
