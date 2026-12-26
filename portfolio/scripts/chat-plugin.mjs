import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseEnv } from 'node:util'
import { loadEnv, runnerImport } from 'vite'

const portfolioRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const knowledgeModule = resolve(portfolioRoot, 'src/chat/knowledge.js')
const workerModule = resolve(portfolioRoot, '../chat-worker/src/index.js')

// loadEnv lets shell variables win, so a stale GEMINI_API_KEY there would hide the one in .env.local.
const geminiEnv = (mode) => {
  const file = resolve(portfolioRoot, '.env.local')
  return { ...loadEnv(mode, portfolioRoot, 'GEMINI_'), ...(existsSync(file) ? parseEnv(readFileSync(file, 'utf8')) : {}) }
}

const readBody = async (req) => {
  const parts = []
  for await (const part of req) parts.push(part)
  return Buffer.concat(parts)
}

// Build: writes dist/chat-kb/*.json, which the deployed worker reads.
// Dev: serves /api/chat by running the worker code in-process, with GEMINI_API_KEY from .env.local.
export function chatPlugin() {
  let command

  return {
    name: 'portfolio-chat',
    configResolved(config) {
      command = config.command
    },
    configureServer(server) {
      const env = {
        ...geminiEnv(server.config.mode),
        ALLOW_ANY_ORIGIN: 'true',
        loadKnowledge: async (file) => {
          const { allKnowledge } = await server.ssrLoadModule(knowledgeModule)
          return allKnowledge().find((entry) => entry.file === file)?.data ?? null
        },
      }

      server.middlewares.use('/api/chat', async (req, res, next) => {
        try {
          const { default: worker } = await server.ssrLoadModule(workerModule)
          const abort = new AbortController()
          res.on('close', () => abort.abort())
          const response = await worker.fetch(new Request('http://localhost/api/chat', {
            method: req.method,
            headers: req.headers,
            body: ['GET', 'HEAD'].includes(req.method) ? undefined : await readBody(req),
            signal: abort.signal,
          }), env)

          res.writeHead(response.status, Object.fromEntries(response.headers))
          if (response.body) {
            for await (const part of response.body) res.write(part)
          }
          res.end()
        } catch (error) {
          if (res.headersSent) res.end()
          else next(error)
        }
      })
    },
    async closeBundle() {
      if (command !== 'build') return
      const { module } = await runnerImport(knowledgeModule, { configFile: false, root: portfolioRoot })
      const outDir = resolve(portfolioRoot, 'dist/chat-kb')
      mkdirSync(outDir, { recursive: true })
      const entries = module.allKnowledge()
      for (const { file, data } of entries) writeFileSync(resolve(outDir, file), JSON.stringify(data))
      console.log(`Generated ${entries.length} chat knowledge bases.`)
    },
  }
}
