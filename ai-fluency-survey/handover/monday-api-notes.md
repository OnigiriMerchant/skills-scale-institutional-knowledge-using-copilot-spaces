# Monday.com API notes

Research snapshot from **August 2026**. Treat as a map, not gospel: verify
exact GraphQL signatures against https://developer.monday.com/api-reference
(the schema is versioned and evolves) before finalizing each mutation.

## Basics

- Endpoint: `POST https://api.monday.com/v2` with JSON body
  `{"query": "...", "variables": {...}}`.
- Headers: `Authorization: <MONDAY_API_TOKEN>` (personal API token from the
  user's Monday.com admin/developer settings), `Content-Type:
  application/json`, and `API-Version: <current stable>` — check the docs
  for the current stable version string and pin it in `tools/monday.py`.
- Rate limiting is complexity-based (per-minute complexity budget). Keep
  queries lean, paginate at 100 items, and on a rate-limit error respect the
  `retry_in_seconds` the error returns.

## Forms API (WorkForms) — confirmed to exist

The platform API can read, create, update, and delete WorkForms directly.
Reference: https://developer.monday.com/api-reference/reference/form

- **Query** `form(formToken: ...)` — returns id, title, active state,
  appearance/features settings, and the questions array. Requires access to
  the associated board. This powers `verify_form.py`.
- **Mutations** (names per the reference; verify exact casing/args in the
  schema explorer): `create_form` (creates the form **and its responses
  board**; takes workspace/folder placement; returns board id + form
  token), `create_form_question`, `update_form_question`,
  `delete_question`, `update_form` (title/description/question order),
  `update_form_settings` (features, appearance, accessibility),
  `activate_form` / `deactivate_form`, `set_form_password`,
  `shorten_form_url`.
- **Question types** include `Name`, `Email`, `Phone`, `ShortText`,
  `LongText`, `SingleSelect`, `MultiSelect`, `Rating` — matching what
  `question-bank.json` uses.
- ⚠️ When **updating** a SingleSelect/MultiSelect question, include ALL
  options you want to keep (with their original `value` fields): any option
  omitted from the `options` array is deleted.
- Each form question is backed by a column on the responses board; capture
  the question-id ↔ column-id mapping into `data/form-manifest.json` right
  after building (query the form and the board's `columns { id title type }`).

## Reading responses

```graphql
query ($board: ID!, $cursor: String) {
  boards(ids: [$board]) {
    items_page(limit: 100, cursor: $cursor) {
      cursor
      items {
        id
        name
        created_at
        column_values { id text value column { id title type } }
      }
    }
  }
}
```

Loop until `cursor` is null (use `next_items_page` for subsequent pages if
the schema requires it — check docs). Notes:

- `text` = human-readable rendering; `value` = raw JSON. For MultiSelect
  (dropdown) columns parse `value` for exact label ids/names — `text` is
  comma-joined and our option labels contain commas.
- The respondent's name is the item `name`; email lives in the email column.

## Writing scores back

- Create columns once, at build time:
  `create_column(board_id: ..., title: "Score (auto)", column_type: numbers)`
  — likewise `status` (with labels via `defaults`) and `long_text`. Status
  label defaults are set via the `defaults` JSON argument; verify its exact
  shape in the docs.
- Per item:
  `change_multiple_column_values(board_id: ..., item_id: ..., column_values:
  <JSON>)` — for a status column, `{"<col_id>": {"label": "🚀 Power User"}}`;
  numbers take the number as a string; long_text takes `{"text": "..."}`.
  `change_simple_column_value` works for single updates.
- Deleting a test item: `delete_item(item_id: ...)`.

## Optional accelerator: Monday's official MCP server

Monday.com ships a Platform MCP server (see
https://developer.monday.com/api-reference/docs/platform-mcp-tools) with
tools including a form-questions editor and an "execute API query" tool. If
the work VS Code allows MCP servers, adding it lets the Copilot agent
operate the API interactively — useful for schema exploration and one-off
fixes. **The scripts remain the source of truth** (repeatable, reviewable,
usable for the post-workshop re-run); don't let one-off MCP edits drift the
form away from `question-bank.json` — after any manual/MCP change, run
`verify_form.py`.

## Fallback if the Forms API path hits a wall

If form creation via API turns out to be gated (plan tier, token scope):
1. Create the responses **board + columns** via the regular API from
   `question-bank.json` (exact titles/labels → scoring still never breaks),
2. add a Form view on that board in the UI and toggle the columns into it
   (~10 minutes, intro text pasted from `meta.intro`),
3. run `verify_form.py` against the board schema (skip form-level checks).
Everything downstream (scoring, write-back, analysis) is unaffected — it
only touches the board.
