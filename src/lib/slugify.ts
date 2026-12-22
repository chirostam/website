export function slugify(input: string, allowedChars: string = 'a-zA-Z0-9_'): string {
  const regex = new RegExp(`[^${allowedChars}]`, 'g')

  return input
    .normalize('NFKD')
    .replaceAll(regex, '-')
    .toLowerCase()
    .replaceAll(/_{2,}/g, '-')
    .replaceAll(/^_+|_+$/g, '')
    .replaceAll('\-\-', '-')
}
