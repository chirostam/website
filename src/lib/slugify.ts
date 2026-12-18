export function slugify(input: string, allowedChars: string = 'a-zA-Z0-9_'): string {
  const regex = new RegExp(`[^${allowedChars}]`, 'g')

  return input
    .normalize('NFKD')
    .replace(regex, '-')
    .toLowerCase()
    .replace(/_{2,}/g, '-')
    .replace(/^_+|_+$/g, '')
    .replace('\-\-', '-')
}
