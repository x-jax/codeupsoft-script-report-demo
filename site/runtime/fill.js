// Each explicit execution runs in a disposable worker. Only run scripts from trusted projects.
self.onmessage = async ({ data: { step, base, rows } }) => {
  try {
    const calls = []
    const api = new Proxy(
      {},
      {
        get:
          (_, k) =>
          (...args) => {
            calls.push([k, ...args])
          }
      }
    )
    const data = { rows, fields: Object.keys(rows[0] || {}), cell: step.cell, offset: 0, params: {} }
    if (step.language === 'python') {
      importScripts(base + 'pyodide.js')
      const py = await loadPyodide({ indexURL: base })
      self.postMessage({ ready: true })
      py.globals.set('payload', JSON.stringify(data))
      const script =
        `import json
from types import SimpleNamespace
data = SimpleNamespace(**json.loads(payload))
calls = []
class Sheet:
    def __getattr__(self, key):
        return lambda *args: calls.append([key,*args])
report = sheet = Sheet()
def render(data):
` +
        step.source
          .split('\n')
          .map((x) => '    ' + x)
          .join('\n') +
        '\nrender(data)\njson.dumps(calls)'
      calls.push(...JSON.parse(await py.runPythonAsync(script)))
    } else {
      self.postMessage({ ready: true })
      const render = new Function(
        'report',
        'sheet',
        'params',
        'data',
        '"use strict"; return (function render(data){\n' + step.source + '\n})(data)'
      )
      render(api, api, {}, data)
    }
    self.postMessage({ rows: calls })
  } catch (e) {
    self.postMessage({ error: e.message })
  }
}
