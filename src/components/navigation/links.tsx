'use client'

import { NAVIGATION_PAGES, Page, PAGES } from '@/lib/pages'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

function pathMatches(currentPath: string, path: string) {
  return currentPath === path || currentPath === `${path}/`
}

function isActivePage(currentPath: string, path: string) {
  if (path === PAGES[Page.HOME].value)
    return pathMatches(currentPath, path) || currentPath.startsWith('/berichten')

  if (path === PAGES[Page.PROGRAM].value) return currentPath.startsWith('/stamblad')
  if (path === PAGES[Page.OUR_TEAM].value) return currentPath.startsWith('/ons-team')
  return pathMatches(currentPath, path)
}

interface Props {
  latestProgramSlug: string | null
}

export default function NavigationLinks({ latestProgramSlug }: Props) {
  const pathname = usePathname()

  return (
    <ul className="flex flex-row items-center flex-wrap">
      {NAVIGATION_PAGES.map((page, index) => {
        const isActive = isActivePage(pathname, page.value)
        const href =
          page.value === PAGES[Page.PROGRAM].value && latestProgramSlug
            ? `${page.value}/${latestProgramSlug}`
            : page.value

        return (
          <li key={`navigation-link-${index}`}>
            <Link
              href={href}
              className={`font-bold px-1.5 py-0.5 transition-colors duration-75 rounded-md cursor-pointer select-none decoration-2 decoration-dotted ${
                isActive ? 'text-red-700 underline' : 'text-slate-600 hover:underline'
              }`}
            >
              {page.label}
            </Link>
          </li>
        )
      })}

      <li key={`navigation-link-portal`}>
        <a
          href="https://inschrijven.chirostam.com/leden"
          target="_blank"
          className="font-bold px-1.5 py-0.5 transition-colors duration-75 rounded-md cursor-pointer select-none decoration-2 decoration-dotted text-slate-600 hover:underline"
        >
          Ledenportaal
        </a>
      </li>
    </ul>
  )
}
