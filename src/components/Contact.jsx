import { useState } from 'react'
import styles from './Contact.module.css'

const MailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const LinkedInIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const GitHubIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const WhatsAppIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
)

const contactLinks = [
  { icon: <MailIcon />, label: 'Email', value: 'ainisadzakurnain.work@gmail.com', href: 'mailto:ainisadzakurnain.work@gmail.com' },
  { icon: <LinkedInIcon />, label: 'LinkedIn', value: 'linkedin.com/in/nurainisadzakurnain', href: 'https://linkedin.com/in/nurainisadzakurnain' },
  { icon: <GitHubIcon />, label: 'GitHub', value: 'github.com/sush3a', href: 'https://github.com/sush3a' },
  { icon: <WhatsAppIcon />, label: 'WhatsApp', value: '+60 13-9146126', href: 'https://wa.me/60139146126?text=Hi%20Aii%2C%20I%20saw%20your%20portfolio%20website.' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const form = e.target
    const data = new FormData(form)

    try {
      await fetch('https://formsubmit.co/ajax/ainisadzakurnain.work@gmail.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: data
      })
      
      setSent(true)
      form.reset()

      setTimeout(() => {
        setSent(false)
      }, 6000)

    } catch (err) {
      alert('Oops! Something went wrong. Please click the email link directly!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.bgBubbleOne}></div>
      <div className={styles.bgBubbleTwo}></div>
      <div className={styles.sparkleOne}></div>
      <div className={styles.sparkleTwo}></div>

      <div className={styles.inner}>
        <h2 className={styles.title}>Get In Touch</h2>
        <p className={styles.sub}>
          Open to full-time roles and exciting collaborations. Drop a message! ✨
        </p>
        
        <div className={`${styles.grid} fade-in`}>
          <div className={styles.links}>
            {contactLinks.map((cl) => (
              <a key={cl.label} href={cl.href} className={styles.link} target="_blank" rel="noreferrer">
                <div className={styles.iconWrapper}>
                  {cl.icon}
                </div>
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
                <div className={styles.successIcon}>🌸</div>
                <h3>Message sent!</h3>
                <p>Thanks for reaching out! I'll get back to you soon.</p>
                <div className={styles.refreshText}>(Ready for a new message in a few seconds...)</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.formContent}>
                <input type="text" name="_honey" style={{ display: 'none' }} />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="New message from Portfolio!" />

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
                
                <button type="submit" className={styles.submit} disabled={loading}>
                  {loading ? 'Sending... ✨' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}