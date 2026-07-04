import { useState } from 'react'
import styles from './Contact.module.css'

// TODO: Update all links and contact details to your real info
const contactLinks = [
  { icon: '📧', label: 'Email', value: 'ainisadzakurnain.work@gmail.com', href: 'mailto:ainisadzakurnain.work@gmail.com' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/nurainisadzakurnain', href: 'https://linkedin.com/in/nurainisadzakurnain' },
  { icon: '🐱', label: 'GitHub', value: 'github.com/sush3a', href: 'https://github.com/sush3a' },
  { icon: '💬', label: 'WhatsApp', value: '+60 13-9146126', href: 'https://wa.me/60139146126?text=Hi%20Aii%2C%20I%20saw%20your%20portfolio%20website.' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  // Netlify Forms handler
  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
      setSent(true)
    } catch (err) {
      alert('Something went wrong. Please email directly!')
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>Get In Touch</p>
        <h2 className={styles.title}>Let's Talk 📬</h2>
        <p className={styles.sub}>
          Open to full-time roles, freelance work, and exciting collaborations. Drop me a message!
        </p>
        <div className={`${styles.grid} fade-in`}>
          <div className={styles.links}>
            {contactLinks.map((cl) => (
              <a key={cl.label} href={cl.href} className={styles.link} target="_blank" rel="noreferrer">
                <span className={styles.linkIcon}>{cl.icon}</span>
                <div>
                  <div className={styles.linkLabel}>{cl.label}</div>
                  <div className={styles.linkVal}>{cl.value}</div>
                </div>
              </a>
            ))}
          </div>

          <div className={styles.formCard}>
            {sent ? (
              <div className={styles.successMsg}>
                <div style={{ fontSize: '2.5rem' }}>🌸</div>
                <h3>Message sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              /* data-netlify="true" enables Netlify Forms — no backend needed */
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="form-name" value="contact" />
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Your Name</label>
                  <input type="text" name="name" className={styles.formInput} placeholder="John Smith" required />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Email</label>
                  <input type="email" name="email" className={styles.formInput} placeholder="john@company.com" required />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Message</label>
                  <textarea name="message" className={styles.formTextarea} placeholder="Hi Aii, I'd love to work with you on..." required />
                </div>
                <button type="submit" className={styles.submit}>Send Message 🌸</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
