# LocalClaude

**Know at a glance whether Claude Code is running on your own GPU or in the cloud.**

LocalClaude adds an always-visible band above the Claude Code prompt:

```
🟢 USING RTX 4090 · devstral:24b (free) · working on your GPU…
```
```
☁️ CLOUD (Anthropic) · working in the cloud…
```

If you switch Claude Code between a local model (Ollama, LM Studio, llama.cpp…) and Anthropic's API, it's easy to lose track of which one you're talking to — and whether that long answer is free or billed. LocalClaude keeps the answer on screen the whole time, including while Claude is thinking or running tools.

[Español más abajo ↓](#español)

## Features

- **Always visible** — a band above the prompt, not a message that scrolls away.
- **Live status** — adds *working on your GPU…* / *working in the cloud…* while a turn is running.
- **Shows the model** — the local model's name (e.g. `devstral:24b`, `qwen3-coder:30b`).
- **Your GPU's name** — configurable label (`RTX 4090`, `RX 7900 XTX`, `M3 Max`…).
- **English and Spanish.**
- **Terminal and desktop app** — works in both.
- **Zero cost** — no model calls, no network, no tokens. It only reads two environment variables.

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

In the Claude desktop app (where `/plugin` does not run): click **+** next to the prompt box → **Plugins** → **Add marketplace** with `ToziGar/LocalClaude` → **Add plugin**.

## Using it with a local model

LocalClaude shows local mode when `ANTHROPIC_BASE_URL` points at your own machine (`localhost`, `127.0.0.1` or `[::1]`).

**Easiest — Ollama's launcher** (sets everything for you):

```
ollama launch claude --model devstral:24b
```

**By hand** (PowerShell):

```powershell
$env:ANTHROPIC_BASE_URL   = "http://localhost:11434"
$env:ANTHROPIC_AUTH_TOKEN = "ollama"
$env:ANTHROPIC_MODEL      = "devstral:24b"
claude
```

**By hand** (bash/zsh):

```bash
export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=devstral:24b
claude
```

Back to the cloud: close that terminal (or unset `ANTHROPIC_BASE_URL`) and start `claude` again.

**Desktop app:** it reads environment variables when it starts. Set them as user environment variables and restart the app; new sessions will show the green band.

## Options

From the plugin's config menu, or in `~/.claude/settings.json`:

```json
{
  "pluginConfigs": {
    "localclaude@localclaude": {
      "options": { "gpu_name": "RTX 4090", "language": "en" }
    }
  }
}
```

| Option | Default | What it does |
|---|---|---|
| `gpu_name` | `LOCAL GPU` | Label shown in local mode (shown in capitals). |
| `language` | `en` | `en` or `es`. |

## How it decides

| `ANTHROPIC_BASE_URL` | Band |
|---|---|
| `http://localhost:11434`, `http://127.0.0.1:1234`, `http://[::1]:8080` | 🟢 local |
| unset | ☁️ cloud |
| any other host (including a remote gateway) | ☁️ cloud |

The model name comes from `ANTHROPIC_MODEL`, or `ANTHROPIC_DEFAULT_SONNET_MODEL` (which `ollama launch` sets).

## Troubleshooting

- **No band at all** — run `claude plugin list` and check `localclaude` is enabled; start a new session.
- **Shows cloud while using a local model** — the session was started before you set `ANTHROPIC_BASE_URL`. Start a new one (restart the desktop app).
- **Shows "local model" instead of the name** — set `ANTHROPIC_MODEL`.

## Privacy

LocalClaude makes no network requests and sends nothing anywhere. It reads `ANTHROPIC_BASE_URL`, `ANTHROPIC_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL` from the environment — never your API key.

---

## Español

**Saber de un vistazo si Claude Code está usando tu propia GPU o la nube.**

LocalClaude añade una franja siempre visible encima del cuadro de texto de Claude Code:

```
🟢 USANDO RTX 3090 TI · devstral:24b (gratis) · trabajando en tu GPU…
```
```
☁️ NUBE (Anthropic) · trabajando en la nube…
```

Si alternas Claude Code entre un modelo local (Ollama, LM Studio, llama.cpp…) y la API de Anthropic, es fácil perder la cuenta de con cuál estás hablando y de si esa respuesta larga es gratis o se cobra. LocalClaude lo deja a la vista todo el rato, también mientras Claude piensa o usa herramientas.

### Qué hace

- **Siempre visible**: una franja fija sobre el cuadro de texto, no un mensaje que se pierde.
- **Estado en vivo**: añade *trabajando en tu GPU…* / *trabajando en la nube…* mientras hay un turno en marcha.
- **Muestra el modelo** local (p. ej. `devstral:24b`).
- **El nombre de tu GPU**, configurable.
- **Inglés y español.**
- **Terminal y app de escritorio.**
- **Coste cero**: no llama a ningún modelo ni a la red; solo lee dos variables de entorno.

### Instalación

En una sesión de Claude Code en la terminal:

```
/plugin install localclaude --marketplace ToziGar/LocalClaude
```

Responde `y` para añadir el marketplace y elige el ámbito.

Desde una shell:

```
claude plugin install localclaude --marketplace ToziGar/LocalClaude
```

En la app de escritorio de Claude: pulsa **+** junto al cuadro de texto → **Plugins** → **Add marketplace** con `ToziGar/LocalClaude` → **Add plugin**.

### Ponerlo en español con tu GPU

En `~/.claude/settings.json`:

```json
{
  "pluginConfigs": {
    "localclaude@localclaude": {
      "options": { "gpu_name": "RTX 3090 Ti", "language": "es" }
    }
  }
}
```

### Usarlo con un modelo local

La franja se pone en verde cuando `ANTHROPIC_BASE_URL` apunta a tu propio equipo (`localhost`, `127.0.0.1` o `[::1]`).

Lo más fácil, con el lanzador de Ollama:

```
ollama launch claude --model devstral:24b
```

A mano (PowerShell):

```powershell
$env:ANTHROPIC_BASE_URL   = "http://localhost:11434"
$env:ANTHROPIC_AUTH_TOKEN = "ollama"
$env:ANTHROPIC_MODEL      = "devstral:24b"
claude
```

Para volver a la nube, cierra esa terminal (o borra `ANTHROPIC_BASE_URL`) y abre `claude` de nuevo.

**App de escritorio:** lee las variables de entorno al arrancar. Ponlas como variables de usuario de Windows y reinicia la app; las sesiones nuevas saldrán en verde.

### Problemas frecuentes

- **No aparece la franja**: ejecuta `claude plugin list`, comprueba que `localclaude` está activado y abre una sesión nueva.
- **Dice nube y estoy en local**: la sesión empezó antes de poner `ANTHROPIC_BASE_URL`. Abre una nueva (reinicia la app de escritorio).
- **Pone «modelo local» en vez del nombre**: define `ANTHROPIC_MODEL`.

### Privacidad

LocalClaude no hace ninguna petición de red ni envía nada. Solo lee `ANTHROPIC_BASE_URL`, `ANTHROPIC_MODEL` y `ANTHROPIC_DEFAULT_SONNET_MODEL`; nunca tu clave de API.

## License / Licencia

MIT — see [LICENSE](LICENSE).
