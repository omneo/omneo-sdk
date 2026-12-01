import { defineConfig, loadEnv } from 'vite'
import path from 'path'

export default defineConfig(({ command, mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // vite config
    resolve: {
      // An array keeps the order explicit. `@omneo` must not catch the `@omneo/extension-kit` package.
      alias: [
        { find: /^@omneo(?=\/|$)(?!\/extension-kit(?:\/|$))/, replacement: path.resolve(__dirname, 'src/omneo') },
        { find: '@id', replacement: path.resolve(__dirname, 'src/id') },
        { find: '@types', replacement: path.resolve(__dirname, 'src/types') },
        { find: '@lib', replacement: path.resolve(__dirname, 'src/tests/lib') },
        { find: '@', replacement: path.resolve(__dirname, 'src') }
      ]
    },
    test: {
      env,
      testTimeout: 40000,
      // afterAll teardown fires a serial run of live DELETEs, which can exceed
      // the 10s default when the whole suite is running in parallel
      hookTimeout: 40000
    }
  }
})
