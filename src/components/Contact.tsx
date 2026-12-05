import { useState, type FormEvent } from 'react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { contact, profile } from '../data/content'
import './Contact.css'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact" data-reveal>
      <div className="section-head">
        <p className="eyebrow">Contact</p>
        <h2>{contact.heading}</h2>
        <p>{contact.subheading}</p>
      </div>

      <div className="contact__grid">
        <form className="contact__form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" required autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" name="email" required autoComplete="email" />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required />
          </label>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={status === 'sending'}
            data-magnetic
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'sent' && <p className="contact__status contact__status--ok">Thanks — I&apos;ll get back to you soon.</p>}
          {status === 'error' && (
            <p className="contact__status contact__status--err">
              Something went wrong. Please reach out via LinkedIn instead.
            </p>
          )}
        </form>

        <div className="contact__socials">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="contact__social-link"
            data-magnetic
          >
            <FiGithub /> GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact__social-link"
            data-magnetic
          >
            <FiLinkedin /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
