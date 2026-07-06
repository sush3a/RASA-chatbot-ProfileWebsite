import styles from './Certifications.module.css'

const certs = [
  {
    logo: 'src/assets/uni.png',
    name: 'B.Sc. Computer System Security',
    issuer: 'UniKL MIIT · 2025',
  },
  {
    logo: 'src/assets/blockchain.png',
    name: 'Certified Blockchain Developer - Training',
    issuer: 'Blockchain Council · 2025',
  },
  {
    logo: 'src/assets/aws.png',
    name: 'AWS Certified ML Specialty',
    issuer: 'Amazon Web Services · 2025',
  },
  {
    logo: 'src/assets/isc2.png',
    name: 'ISC2 CC - Cybersecurity Certificate',
    issuer: 'ISC2 · 2026',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className={styles.section}>
      <div className={styles.sparkleOne}></div>
      <div className={styles.sparkleTwo}></div>
      <div className={styles.bubbleOne}></div>
      <div className={styles.bubbleTwo}></div>
      <div className={styles.flower}></div>

      <div className={styles.inner}>
        <p className={styles.label}>Credentials</p>
        <h2 className={styles.title}>Education & Certifications</h2>

        <div className={`${styles.grid} fade-in`}>
          {certs.map((c) => (
            <div key={c.name} className={styles.card}>
              <div className={styles.logoWrap}>
                <img src={c.logo} alt={c.name} className={styles.logo} />
              </div>
              <div className={styles.name}>{c.name}</div>
              <div className={styles.issuer}>{c.issuer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}