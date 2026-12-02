# LocalClaude

An always-visible band above the Claude Code prompt that tells you **where the model is running right now**:

- 🟢 **USING RTX 4090** · `devstral:24b` (free) — Claude Code is talking to a model on your own GPU (Ollama, LM Studio, llama.cpp, any Anthropic-compatible server on `localhost`).
- ☁️ **CLOUD (Anthropic)** — Claude Code is using Anthropic's API.

While Claude is thinking or running tools the band stays up and adds *working on your GPU…* / *working in the cloud…*, so you never wonder whether a long answer is costing you money or running locally. It works in the terminal and in the Claude desktop app.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install localclaude --marketplace ToziGar/LocalClaude
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```
claude plugin install localclaude --marketplace ToziGar/LocalClaude
```

In the desktop app (where `/plugin` does not run): click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `ToziGar/LocalClaude`, then **Add plugin**.

## How it decides

Local mode is on when `ANTHROPIC_BASE_URL` points at this machine (`localhost`, `127.0.0.1` or `[::1]`). That is what `ollama launch claude` sets, and what you set yourself when you point Claude Code at a local server:

```powershell
$env:ANTHROPIC_BASE_URL = "http://localhost:11434"
$env:ANTHROPIC_AUTH_TOKEN = "ollama"
$env:ANTHROPIC_MODEL = "devstral:24b"
claude
```

The model name comes from `ANTHROPIC_MODEL` (or `ANTHROPIC_DEFAULT_SONNET_MODEL`). Anything else counts as cloud. The desktop app reads environment variables when it starts, so restart it after switching.

## Options

Set them in the plugin's config menu, or in `~/.claude/settings.json`:

```json
{
  "pluginConfigs": {
    "localclaude": { "gpu_name": "RTX 4090", "language": "es" }
  }
}
```

| Option | Default | What it does |
|---|---|---|
| `gpu_name` | `LOCAL GPU` | Label shown in local mode. |
| `language` | `en` | `en` or `es` (Spanish: *USANDO RTX 4090 · gratis · trabajando en tu GPU…*). |

## License

MIT
