import ArrowLink from './ArrowLink.jsx'
import { useState } from 'react'

function ContactForm() {
  const [validated, setValidated] = useState(false)
  return <form className="contact-form" onChange={() => setValidated(false)} onSubmit={e => {
    e.preventDefault()
    setValidated(true)
  }}>
    <input required name="name" autoComplete="name" aria-label="Name" placeholder="Name"/>
    <input required type="email" name="email" autoComplete="email" aria-label="Your email" placeholder="Your email"/>
    <textarea required name="question" aria-label="Your question" placeholder="Your question" />
    <button type="submit" className="about-cv">SUBMIT</button>
    {validated && <p role="status">Form delivery is pending. Please use the email link to get in touch.</p>}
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
