import { execFile } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const packagePath = join(repositoryRoot, 'packages', 'harness-plugin', 'package.json')
const compatibilityMatrix = new Map([
  ['0.3.0-rc.4', 'supported'],
])
const harnessPackages = [
  '@deepseek-ai/dsh-agent',
  '@deepseek-ai/dsh-commands',
  '@deepseek-ai/dsh-llm',
  '@deepseek-ai/dsh-session',
  '@deepseek-ai/dsh-user-approval',
  '@deepseek-ai/dsh-system-prompt',
  '@deepseek-ai/dsh-tools',
  '@deepseek-ai/dsh-typert-protocol',
]
const requiredClientPackages = [
  '@deepseek-ai/dsh-api-remotes',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-ui-settings',
  '@deepseek-ai/dsh-client-ui-plugin-manager',
]
const requiredProfilePackages = [...requiredClientPackages, '@deepseek-ai/dsh-client-ui-settings-general']

function option(name) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : undefined
}

const harnessVersion = option('--harness-version')
if (!harnessVersion || !compatibilityMatrix.has(harnessVersion)) {
  throw new Error(`Use --harness-version with one of: ${[...compatibilityMatrix.keys()].join(', ')}`)
}

const manifest = JSON.parse(await readFile(packagePath, 'utf8'))
for (const packageName of harnessPackages) {
  const range = manifest.peerDependencies?.[packageName]
  if (typeof range !== 'string') {
    throw new Error(`${packageName} is missing from peerDependencies`)
  }
  if (compatibilityMatrix.get(harnessVersion) === 'supported' && !range.includes(harnessVersion)) {
    throw new Error(`${packageName} does not declare supported Harness ${harnessVersion} compatibility`)
  }
  if (!manifest.peerDependenciesMeta?.[packageName]?.optional) {
    throw new Error(`${packageName} must remain an optional peer supplied by the Harness profile`)
  }
}
if (!manifest.dsh?.bundle?.patch) throw new Error('Missing dsh.bundle.patch metadata')
for (const packageName of requiredClientPackages) {
  if (!manifest.dsh?.client?.inject?.includes(packageName)) {
    throw new Error(`Missing required Harness Web client injection: ${packageName}`)
  }
}

const registryPackages = ['@deepseek-ai/dsh', ...harnessPackages, ...requiredProfilePackages]
await Promise.all(registryPackages.map(async (packageName) => {
  const { stdout } = await run(process.platform === 'win32' ? 'npm.cmd' : 'npm', [
    'view', `${packageName}@${harnessVersion}`, 'version', '--json',
  ], { cwd: repositoryRoot, maxBuffer: 1024 * 1024 })
  if (JSON.parse(stdout) !== harnessVersion) {
    throw new Error(`${packageName}@${harnessVersion} is not available from npm`)
  }
}))

const temporaryRoot = await mkdtemp(join(tmpdir(), 'xy-pet-harness-compat-'))
try {
  const dependencies = Object.fromEntries([
    ['@deepseek-ai/cordis', '4.2.1'],
    ...harnessPackages.map((packageName) => [packageName, harnessVersion]),
  ])
  await writeFile(join(temporaryRoot, 'package.json'), `${JSON.stringify({
    private: true,
    type: 'module',
    dependencies,
  }, null, 2)}\n`)
  await run(process.platform === 'win32' ? 'npm.cmd' : 'npm', [
    'install', '--ignore-scripts', '--no-audit', '--no-fund', '--package-lock=false',
  ], { cwd: temporaryRoot, maxBuffer: 8 * 1024 * 1024 })

  const paths = Object.fromEntries(Object.keys(dependencies).map((packageName) => [
    packageName,
    [join(temporaryRoot, 'node_modules', ...packageName.split('/'))],
  ]))
  const compatibilityConfig = join(temporaryRoot, 'tsconfig.json')
  await writeFile(compatibilityConfig, `${JSON.stringify({
    extends: join(repositoryRoot, 'packages', 'harness-plugin', 'tsconfig.json'),
    compilerOptions: {
      baseUrl: repositoryRoot,
      paths,
      typeRoots: [join(repositoryRoot, 'node_modules', '@types')],
      noEmit: true,
    },
    include: [join(repositoryRoot, 'packages', 'harness-plugin', 'src', '**', '*.ts')],
    exclude: [join(repositoryRoot, 'packages', 'harness-plugin', 'src', '**', '*.test.ts')],
  }, null, 2)}\n`)
  await run(process.execPath, [
    join(repositoryRoot, 'node_modules', 'typescript', 'bin', 'tsc'),
    '--project', compatibilityConfig,
  ], { cwd: repositoryRoot, maxBuffer: 8 * 1024 * 1024 })
} finally {
  await rm(temporaryRoot, { recursive: true, force: true })
}

console.log(`Harness ${harnessVersion} (${compatibilityMatrix.get(harnessVersion)}): registry, plugin metadata, and TypeScript API compatibility passed.`)
