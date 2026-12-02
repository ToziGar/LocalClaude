import { expect, mock, test } from 'claude-code/testing'

const BAND = { plugin: 'localclaude', surface: 'desktop', component: 'AbovePrompt' } as const
const idle = { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 10 }

test('local base URL shows the GPU band with the configured name and model', { options: { gpu_name: 'rtx 3090 ti', language: 'es' } }, async ($, on) => {
  mock.env(on, { ANTHROPIC_BASE_URL: 'http://localhost:11434', ANTHROPIC_MODEL: 'devstral:24b' })

  const ui = await $.ui.mount({ ...BAND, props: { ...idle, isWorking: true } })

  expect(await ui.find({ text: /USANDO RTX 3090 TI/ })).toBeDefined()
  expect(await ui.find({ text: /devstral:24b \(gratis\) · trabajando en tu GPU/ })).toBeDefined()
  await ui.unmount()
})

test('127.0.0.1 counts as local; defaults are English', async ($, on) => {
  mock.env(on, { ANTHROPIC_BASE_URL: 'http://127.0.0.1:11434' })

  const ui = await $.ui.mount({ ...BAND, props: idle })

  expect(await ui.find({ text: /USING LOCAL GPU/ })).toBeDefined()
  await ui.unmount()
})

test('no base URL shows the cloud band', async ($, on) => {
  mock.env(on, {})

  const ui = await $.ui.mount({ ...BAND, props: idle })

  expect(await ui.find({ text: /CLOUD \(Anthropic\)/ })).toBeDefined()
  expect(await ui.find({ text: /USING/ })).toBeUndefined()
  await ui.unmount()
})

test('a remote gateway that merely contains "localhost" in its path is not local', async ($, on) => {
  mock.env(on, { ANTHROPIC_BASE_URL: 'https://gateway.example.com/localhost' })

  const ui = await $.ui.mount({ ...BAND, props: idle })

  expect(await ui.find({ text: /CLOUD/ })).toBeDefined()
  await ui.unmount()
})
