# 📊 mcp-open-data: An MCP Server for Open Data

> Give Claude, Cursor or any agent direct access to open data: search indicators, fetch data by country, and compare across regions.

## Install
```bash
uvx mcp-open-data
```

**Claude Desktop** (`claude_desktop_config.json`), or in Claude Code: `claude mcp add open-data -- uvx mcp-open-data`
```json
{
  "mcpServers": {
    "open-data": { "command": "uvx", "args": ["mcp-open-data"] }
  }
}
```

## Tools
| Tool | Description |
|---|---|
| `search_indicators` | |
| `get_indicator` | |
| `list_countries` | |
| `compare_countries` | |

## Example conversation
<!-- screenshot / GIF -->

## Evaluation
Success rate on N analytical tasks: –

## Development
```bash
uv sync && make test && npx @modelcontextprotocol/inspector uv run mcp-open-data
```

## Adding a data source
See [CONTRIBUTING.md](CONTRIBUTING.md); a provider template is in `src/providers/_template.py`.
