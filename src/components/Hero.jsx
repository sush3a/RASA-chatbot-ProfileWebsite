import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

const ROLES = [
  'Cybersecurity Graduate',
  'Blockchain Developer Intern',
  'Certified AWS Machine Learning Engineer - Associate',
  'Quality Assurance / Software Tester -  Automated and Manual Testing',
  'Cloud Enthusiast',
]

export default function Hero() {
  const [display, setDisplay] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = ROLES[roleIdx]
    let timeout

    if (!deleting) {
      if (charIdx < word.length) {
        timeout = setTimeout(() => setCharIdx((c) => c + 1), 100)
      } else {
        timeout = setTimeout(() => setDeleting(true), 1500)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx((c) => c - 1), 60)
      } else {
        setDeleting(false)
        setRoleIdx((r) => (r + 1) % ROLES.length)
      }
    }

    setDisplay(word.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, roleIdx])

  return (
    <section id="home" className={styles.hero}>
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      <div className={styles.inner}>
        <div className={`${styles.text} fade-in`}>
          <span className={styles.badge}>🌼 Open for Work</span>
          <h1 className={styles.name}>
            <span className={styles.hi}>Hi there 👋 I'm</span>
            Ainisa Dzakurnain
          </h1>
          <p className={styles.typing}>{display}<span className={styles.cursor}>|</span></p>
          <p className={styles.desc}>
            A versatile tech talent who codes, tests, hacks, analyzes data,
            trains ML models, and writes airtight test cases. All in one. 🚀
          </p>
          <div className={styles.btns}>
            <button
              className={styles.btnPrimary}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects ✦
            </button>
            <button
              className={styles.btnOutline}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Hire Me 🌸
            </button>
            <a className={styles.btnGreen} href="/resume.pdf" download>
              ⬇ Resume
            </a>
          </div>
          <div className={styles.socials}>
            <a className={styles.socialBtn} href="https://github.com/sush3a" target="_blank" rel="noreferrer" title="GitHub">🐱</a>
            <a className={styles.socialBtn} href="http://linkedin.com/in/nurainisadzakurnain" target="_blank" rel="noreferrer" title="LinkedIn">💼</a>
            <a className={styles.socialBtn} href="mailto:ainisadzakurnain.work@gmail.com" title="Email">📧</a>
            <a className={styles.socialBtn} href="https://wa.me/60139146126" target="_blank" rel="noreferrer" title="WhatsApp">💬</a>
          </div>
        </div>

        <div className={`${styles.imageWrap} fade-in`} style={{ transitionDelay: '0.15s' }}>
          {/* 
            REPLACE: swap the emoji below with your actual photo:
            <img src="/your-photo.jpg" alt="Aii" className={styles.photo} />
          */}
          <div className={styles.avatar}>🧑‍💻</div>
          <div className={styles.statusPill}>
            <span className={styles.dot} />
            Open to Opportunities
          </div>
        </div>
      </div>
    </section>
  )
}
