import ArrowLink from './ArrowLink.jsx'
import { Fragment, useRef, useState } from 'react'
import { useText } from '../../i18n/index.js'

const endpoint = 'https://formspree.io/f/xqpbaqkz'

function ContactForm() {
  const t = useText().contact
  const [status, setStatus] = useState('idle')
  const inFlight = useRef(false)
  const sending = status === 'sending'

  async function submit(event) {
    event.preventDefault()
    if (inFlight.current) return

    const form = event.currentTarget
    const data = new FormData(form)
    for (const [name, value] of data) {
      if (!value.trim()) {
        const field = form.elements.namedItem(name)
        field.setCustomValidity(t.required)
        field.reportValidity()
        return
      }
      data.set(name, value.trim())
    }

    inFlight.current = true
    setStatus('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (response.ok) {
        form.reset()
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  return <form className="contact-form" onSubmit={submit} onChange={event => {
    event.target.setCustomValidity('')
    setStatus('idle')
  }}>
    <input required readOnly={sending} name="name" autoComplete="name" aria-label={t.name} placeholder={t.name}/>
    <input required readOnly={sending} type="email" name="email" autoComplete="email" aria-label={t.email} placeholder={t.email}/>
    <textarea required readOnly={sending} name="message" aria-label={t.question} placeholder={t.question} />
    <button type="submit" className="about-cv" disabled={sending}>{sending ? t.sending : t.submit}</button>
    <p role="status">
      {status === 'success' && t.success}
      {status === 'error' && t.error}
    </p>
  </form>
}

export default function ContactSection() {
  const t = useText().contact
  return <section className="project-contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
    <div><h2 id="contact-title">{t.title.map((line, i) => <Fragment key={i}>{i > 0 && <br/>}{line}</Fragment>)}</h2><p>{t.subtitle}</p></div>
    <address>
      <ArrowLink href="mailto:Lucia.fernandezgazquez@gmail.com">Lucia.fernandezgazquez@gmail.com</ArrowLink>
      <ArrowLink href="tel:+34628842613">+34 628 842 613</ArrowLink>
    </address>
    <ContactForm />
  </section>
}
