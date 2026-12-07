import ArrowLink from './ArrowLink.jsx'
import { useRef, useState } from 'react'

const endpoint = 'https://formspree.io/f/xqpbaqkz'

function ContactForm() {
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
        field.setCustomValidity('Please fill out this field.')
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
    <input required readOnly={sending} name="name" autoComplete="name" aria-label="Name" placeholder="Name"/>
    <input required readOnly={sending} type="email" name="email" autoComplete="email" aria-label="Your email" placeholder="Your email"/>
    <textarea required readOnly={sending} name="message" aria-label="Your question" placeholder="Your question" />
    <button type="submit" className="about-cv" disabled={sending}>{sending ? 'SENDING...' : 'SUBMIT'}</button>
    <p role="status">
      {status === 'success' && 'Thank you! Your message has been sent.'}
      {status === 'error' && 'Something went wrong. Please try again.'}
    </p>
  </form>
}

export default function ContactSection() {
  return <section className="project-contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
    <div><h2 id="contact-title">Let’s make<br/>beautiful things<br/>together</h2><p>Let’s connect!</p></div>
    <address>
      <ArrowLink href="mailto:Lucia.fernandezgazquez@gmail.com">Lucia.fernandezgazquez@gmail.com</ArrowLink>
      <ArrowLink href="tel:+34628842613">+34 628 842 613</ArrowLink>
    </address>
    <ContactForm />
  </section>
}
