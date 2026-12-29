import path from 'node:path'

import { defineConfig } from 'vitest/config'

// Тот же «@/», что в tsconfig.json.
export default defineConfig({
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
})
