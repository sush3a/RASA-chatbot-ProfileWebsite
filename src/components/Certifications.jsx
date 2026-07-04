import styles from './Certifications.module.css'

// TODO: Update with your real certifications and university
const certs = [
  { icon: '🎓', name: 'B.Sc. Cybersecurity', issuer: 'University · Malaysia · 2025' },
  { icon: '☁', name: 'AWS Certified ML Specialty', issuer: 'Amazon Web Services · 2025' },
  { icon: '🔐', name: 'ISC2 CC - Cybersecurity Certificate', issuer: 'ISC2 · 2026' },
  { icon: '⛓', name: 'Certified Blockchain Developer -  Training', issuer: 'Blockchain Council· 2025' },
]

export default function Certifications() {
  return (
    <section id="certifications" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>Credentials</p>
        <h2 className={styles.title}>Education & Certifications</h2>
        <div className={`${styles.grid} fade-in`}>
          {certs.map((c) => (
            <div key={c.name} className={styles.card}>
              <div className={styles.icon}>{c.icon}</div>
              <div className={styles.name}>{c.name}</div>
              <div className={styles.issuer}>{c.issuer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
