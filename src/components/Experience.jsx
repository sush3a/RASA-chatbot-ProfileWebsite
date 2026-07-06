import styles from './Experience.module.css'

const timeline = [
  {
    date: 'June 2024 - December 2024',
    role: 'Contract · Part Time Software Tester',
    org: 'Millennium Radius Sdn Bhd · Kuala Lumpur',
    color: 'var(--yellow-mid)',
    bullets: [
      'Executed manual and automated test (Katalon) cases for financial trading modules',
      'Documented and tracked 50+ bugs using Jira/Clickup with regression cycles',
      'Collaborated with dev team for UAT sign-off and release readiness',
    ],
  },
  {
    date: 'March 2025 - July 2025',
    role: 'Blockchain Developer Intern',
    org: 'First Pavilion Global Berhad · Kuala Lumpur',
    color: 'var(--pink-mid)',
    bullets: [
      'Developed and audited Solidity smart contracts for production DApps',
      'Integrated Web3.js wallet connectivity and transaction flows',
      'Performed unit testing on smart contract logic with Hardhat',
    ],
  },
  {
    date: 'Sept 2025 - Present',
    role: 'Quality Assurance Analyst - AI Product Analyst',
    org: 'Protech Synergy Sdn Bhd · Kuala Lumpur',
    color: 'var(--green-mid)',
    bullets: [
      'Developed automation test scenarios using Playwright',
      'Designed and executed AI chatbot test strategies and test cases',
      'Collaborated with developers on AI model refinement',
    ],
  },
]

const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  type: i % 3 === 0 ? 'sparkle' : i % 3 === 1 ? 'bubble' : 'petal',
  delay: `${i * 0.75}s`,
  duration: `${9 + (i % 4) * 2}s`,
  size: `${10 + (i % 3) * 8}px`,
  left: `${5 + (i * 8) % 90}%`,
}))

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      {/* Floating whimsical particles */}
      <div className={styles.particleField} aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className={`${styles.particle} ${styles[p.type]}`}
            style={{
              '--delay': p.delay,
              '--duration': p.duration,
              '--size': p.size,
              '--left': p.left,
            }}
          />
        ))}
      </div>

      <div className={styles.inner}>
        <p className={styles.label}>My Journey</p>
        <h2 className={styles.title}>Experience ✨</h2>

        <div className={styles.timeline}>
          {timeline.map((item, idx) => (
            <div key={item.role} className={styles.item} style={{ '--idx': idx }}>
              <div className={styles.dot} style={{ '--dot-color': item.color }} />
              <div className={styles.card}>
                <div className={styles.date}>{item.date}</div>
                <div className={styles.role}>{item.role}</div>
                <div className={styles.org}>{item.org}</div>
                <ul className={styles.bullets}>
                  {item.bullets.map((b, bIdx) => (
                    <li key={b} style={{ '--bullet-idx': bIdx }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}