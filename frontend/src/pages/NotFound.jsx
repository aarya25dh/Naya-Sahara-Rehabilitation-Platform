import { Link } from 'react-router-dom'
import SlotImage from '../components/SlotImage.jsx'
import { tx } from '../i18n.js'

export default function NotFound({ language = 'en' }) {
  return (
    <section className="public-section public-section-paper">
      <div className="container not-found-page">
        <SlotImage className="not-found-illustration" slot="empty.notfound" />
        <h1>{tx(language, 'Page not found', 'पृष्ठ फेला परेन')}</h1>
        <Link className="button button-primary" to="/">{tx(language, 'Return home', 'गृहपृष्ठमा फर्कनुहोस्')}</Link>
      </div>
    </section>
  )
}
