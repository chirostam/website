import Link from '@/components/link'
import NextLink from 'next/link'

export default async function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="sticky top-0 z-50 bg-white/90 backdrop-blur border-t border-gray-200">
      <section className="max-w-6xl mx-auto px-6 py-3 flex flex-col md:flex-row justify-between">
        <h2 className="font-bold">
          <NextLink href="/">Chiro Stam</NextLink> {year}
        </h2>

        <h2 className="font-semibold flex flex-wrap gap-2">
          <Link href="/admin" target="_blank">
            Admin
          </Link>

          <Link href="/algemene-voorwaarden">
            Algemene Voorwaarden
          </Link>

          <Link href="/privacy-verklaring">
            Privacyverklaring
          </Link>

          <Link href='https://github.com/chirostam/website' target='_blank'>
            Source Code
          </Link>

          <Link href="mailto:contact@chirostam.com" target="_blank">
            Contact
          </Link>
        </h2>
      </section>
    </footer>
  )
}
