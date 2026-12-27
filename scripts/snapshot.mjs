import { readFile, writeFile } from 'node:fs/promises'

const FILE = new URL('../src/data/snapshot.json', import.meta.url)
const ENDPOINTS = {
  projects: 'projects',
  categories: 'categories',
  technical: 'skills/technical',
  professional: 'skills/professional',
  about: 'about',
  services: 'services',
}

const readEnv = async () => {
  const text = await readFile(new URL('../.env', import.meta.url), 'utf8').catch(() => '')
  return text.match(/^VITE_API_SERVICE=(.+)$/m)?.[1]?.trim()
}

const origin = process.env.VITE_API_SERVICE ?? (await readEnv())

try {
  const entries = await Promise.all(
    Object.entries(ENDPOINTS).map(async ([key, path]) => {
      const res = await fetch(`${origin}/api/${path}?page=1&pageSize=200`, { signal: AbortSignal.timeout(20_000) })
      if (!res.ok) throw new Error(`${path} respondió ${res.status}`)
      const { data } = await res.json()
      if (!Array.isArray(data) || data.length === 0) throw new Error(`${path} vino vacío`)
      if (['about', 'projects'].includes(key) && !data.every((item) => item.from && item.description?.en)) {
        throw new Error('la API aún no devuelve los idiomas y las fechas')
      }
      if (key === 'technical' && !data.every((item) => item.category && item.image)) {
        throw new Error('la API aún no devuelve las categorías')
      }
      return [key, data]
    })
  )
  await writeFile(FILE, `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`)
  console.log(`Contenido actualizado desde ${origin}`)
} catch (error) {
  console.warn(`AVISO: se conserva la copia anterior del contenido (${origin}: ${error.message})`)
}
