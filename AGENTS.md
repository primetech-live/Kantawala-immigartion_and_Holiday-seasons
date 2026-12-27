# Primary Research Browser

- Prefer **Obscura** (`obscura` MCP server tools such as `browser_navigate`, `browser_snapshot`, `browser_click`, `browser_fill`, `browser_evaluate`, `browser_wait_for`) as the primary browser for web research and page inspection in this workspace.
- If the `obscura` MCP tools are not loaded in the current session, invoke `C:\Users\chirag\AppData\Local\Programs\obscura\obscura.exe` (with `--stealth` when appropriate) before falling back to Chrome/DevTools or `search_web`.
- Keep `--allow-private-network` disabled unless explicitly researching a user-requested local service.
- Fall back to the built-in Chrome `browser` subagent only when a task requires an authenticated user Chrome session, visual debugging, or features Obscura does not support.
