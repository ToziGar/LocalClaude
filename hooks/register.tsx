import type { Register } from 'claude-code'

// LocalClaude: a band above the prompt that always says where the model runs.
// Local mode = ANTHROPIC_BASE_URL points at this machine (Ollama, LM Studio, llama.cpp...).
const TEXT = {
  en: { using: 'USING', local: 'local model', free: 'free', cloud: 'CLOUD (Anthropic)', workLocal: 'working on your GPU…', workCloud: 'working in the cloud…' },
  es: { using: 'USANDO', local: 'modelo local', free: 'gratis', cloud: 'NUBE (Anthropic)', workLocal: 'trabajando en tu GPU…', workCloud: 'trabajando en la nube…' },
} as const

export const register: Register = (on, options) => {
  const gpu = String(options?.gpu_name || 'LOCAL GPU').toUpperCase()
  const t = options?.language === 'es' ? TEXT.es : TEXT.en

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const base = (await $.env.get('ANTHROPIC_BASE_URL')) ?? ''
    const model =
      (await $.env.get('ANTHROPIC_MODEL')) ?? (await $.env.get('ANTHROPIC_DEFAULT_SONNET_MODEL')) ?? ''
    const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/i.test(base)

    const { Box, Text } = $.ui.resolve(e)

    if (isLocal) {
      const work = e.props.isWorking ? ` · ${t.workLocal}` : ''
      return (
        <Box>
          <Text bold color="green">{`🟢 ${t.using} ${gpu}`}</Text>
          <Text dimColor>{` · ${model || t.local} (${t.free})${work}`}</Text>
        </Box>
      )
    }

    const work = e.props.isWorking ? ` · ${t.workCloud}` : ''
    return (
      <Box>
        <Text bold color="cyan">{`☁️ ${t.cloud}`}</Text>
        <Text dimColor>{work}</Text>
      </Box>
    )
  })
}
