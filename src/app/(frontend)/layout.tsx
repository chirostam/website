export const dynamic = 'force-dynamic'
import React from 'react'
import 'src/app/(frontend)/globals.css'
import Navigation from '@/components/navigation/navigation'
import Footer from '@/components/footer'
import { Nunito } from 'next/font/google'
import { Gap } from '@/components/layout/gap'
import { Justify } from '@/components/layout/flex/justify'
import { Metadata } from 'next'
import { getSiteSettings } from '@/repositories/site-settings'
import { getImage } from '@/repositories/images'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const image = await getImage(settings.ogImage)

  return {
    title: {
      default: 'Chiro Stam',
      template: `Chiro Stam - %s`,
    },
    description: 'Plezier, avontuur, vrienden, spelletjes en vooral ‘(st)ambiance’!',
    openGraph: {
      title: 'Chiro Stam',
      siteName: 'Chiro Stam',
      description: 'Plezier, avontuur, vrienden, spelletjes en vooral ‘(st)ambiance’!',
      type: 'website',
      images: image.url ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  }
}

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
})

interface Props {
  children: React.ReactNode
}

export default async function RootLayout({ children }: Props) {
  return (
    <html lang="nl">
      <body
        className={`${nunito.className} cursor-default text-slate-700 font-semibold flex flex-col min-h-screen ${Justify.BETWEEN} ${Gap.MEDIUM}\``}
      >
        <Navigation />

        <main className={`flex flex-col grow ${Gap.EXTRA_LARGE} mx-auto max-w-4xl p-4 w-full`}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}
