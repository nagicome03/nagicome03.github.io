import { Link } from 'react-router-dom'
import Stamp from '../components/Stamp'
import { useLang } from '../i18n'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="wrap" style={{ padding: '6rem 0', textAlign: 'center' }}>
      <Stamp tilt={-6}>{t('notfound.stamp')}</Stamp>
      <p style={{ marginTop: '2rem' }}>
        <Link to="/" className="section-head__link">
          {t('notfound.back')}
        </Link>
      </p>
    </section>
  )
}
