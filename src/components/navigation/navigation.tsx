import Link from 'next/link'
import NavigationLinks from '@/components/navigation/links'
import { getLatestProgramSlug } from '@/repositories/program'

export default async function Navigation() {
  const latestProgramSlug = await getLatestProgramSlug();

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <section className="max-w-6xl mx-auto px-6 py-3 flex flex-col md:flex-row justify-between">
        <Link href="/">
          <h1 className="font-bold m-0 text-2xl text-slate-900">Chiro Stam</h1>
        </Link>
        <NavigationLinks latestProgramSlug={latestProgramSlug} />
      </section>
    </nav>
  )
}
