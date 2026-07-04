import styles from './Experience.module.css'

// TODO: Update with your real experience details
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
    date: 'Sept Aug 2025 - Present',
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

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>My Journey</p>
        <h2 className={styles.title}>Experience </h2>
        <div className={`${styles.timeline} fade-in`}>
          {timeline.map((item) => (
            <div key={item.role} className={styles.item}>
              <div className={styles.dot} style={{ background: item.color }} />
              <div className={styles.date}>{item.date}</div>
              <div className={styles.role}>{item.role}</div>
              <div className={styles.org}>{item.org}</div>
              <ul className={styles.bullets}>
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
