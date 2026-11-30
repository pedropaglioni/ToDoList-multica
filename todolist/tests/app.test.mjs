import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('renders the empty task state and logs the error when stored JSON is invalid', async (context) => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
  context.after(() => server.close())
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const storage = new Map([['todolist.tasks', '{invalid']])
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: (key) => storage.get(key) ?? null },
  })
  context.after(() => {
    if (previousStorage) {
      Object.defineProperty(globalThis, 'localStorage', previousStorage)
    } else {
      delete globalThis.localStorage
    }
  })
  const logError = context.mock.method(console, 'error', () => {})

  const markup = renderToStaticMarkup(createElement(App))

  assert.match(markup, /<h1>Minhas tarefas<\/h1>/)
  assert.match(markup, /Nenhuma tarefa cadastrada\./)
  assert.ok(
    logError.mock.calls.some(({ arguments: args }) => args.some((arg) => arg instanceof SyntaxError)),
    'Expected console.error to receive the JSON parsing error',
  )
})
