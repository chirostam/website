import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import Text from '@/components/text'

export default function NotFound() {
  return (
    <section className={`flex flex-col items-center my-14 ${Gap.SMALL}`}>
      <Text>Oeps! Deze pagina bestaat niet.</Text>
      <Text>
        <Link href="/" target="_self">
          Klik hier
        </Link>{' '}
        om terug te gaan naar de homepagina.
      </Text>
    </section>
  )
}
