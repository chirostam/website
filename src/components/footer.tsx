import Link from '@/components/link'
import NextLink from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="sticky top-0 z-50 bg-white/90 backdrop-blur border-t border-gray-200">
      <section className="max-w-6xl mx-auto px-6 py-3 flex flex-col sm:flex-row justify-between">
        <h2 className="font-bold">
          <NextLink href="/">Chiro Stam</NextLink> {year}
        </h2>

        <h2 className="font-semibold flex gap-2">
          <Link href="/admin" target="_blank">
            Admin
          </Link>

          <Link href="mailto:contact@chirostam.com" target="_blank">
            Contact
          </Link>

          <Link
            href="https://docs.google.com/document/d/1kbQQoEJtsmlNKkD9AjZOV8XK11hkBOGo0UAcufRyuvk/edit?usp=sharing"
            target="_blank"
          >
            Privacy
          </Link>
        </h2>
      </section>
    </footer>
  )
}
