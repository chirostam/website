export function getEnvVar(key: string): string {
  if (!process.env[key]) throw new Error(`${key} was not found in environment`)
  return process.env[key]
}
