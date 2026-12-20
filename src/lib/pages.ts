export enum Page {
  HOME = 'homePage',
  INFORMATION = 'informationPage',
  OUR_TEAM = 'ourTeamPage',
  PROGRAM = 'programPage',
  REGISTER = 'registerPage',
  PRIVACY_POLICY = 'privacyPolicy',
  TERMS_AND_CONDITIONS = 'termsAndConditions',
}

export interface InternalPage {
  label: string
  value: string
}

export const PAGES = {
  [Page.HOME]: { label: 'Home', value: '/' },
  [Page.INFORMATION]: { label: 'Informatie', value: '/informatie' },
  [Page.OUR_TEAM]: { label: 'Ons Team', value: '/ons-team' },
  [Page.PROGRAM]: { label: 'Stamblad', value: '/stamblad' },
  [Page.REGISTER]: { label: 'Inschrijven', value: '/inschrijven' },
  [Page.PRIVACY_POLICY]: { label: 'Privacyverklaring', value: '/privacy-verklaring' },
  [Page.TERMS_AND_CONDITIONS]: { label: 'Algemene Voorwaarden', value: '/algemene-voorwaarden' },
} as const satisfies Record<Page, InternalPage>

export const INTERNAL_PAGES = Object.values(PAGES)
export const NAVIGATION_PAGES = Object.values(PAGES).filter(
  (page) => page !== PAGES[Page.PRIVACY_POLICY] && page !== PAGES[Page.TERMS_AND_CONDITIONS],
)
