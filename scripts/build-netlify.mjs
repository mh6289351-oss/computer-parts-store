import { spawnSync } from "node:child_process"
import { createRequire } from "node:module"
const require = createRequire(import.meta.url)
const result = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  stdio: "inherit",
  env: {...process.env, GITHUB_PAGES:"true", NEXT_PUBLIC_BASE_PATH:"", NEXT_PUBLIC_NETLIFY_FORMS:"true", NEXT_PUBLIC_SITE_URL:process.env.URL || "http://localhost:3000"}
})
process.exit(result.status ?? 1)