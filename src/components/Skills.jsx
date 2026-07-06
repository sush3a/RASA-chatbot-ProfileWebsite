import styles from './Skills.module.css';

const categories = [
  {
    icon: '💻',
    title: 'Programming',
    pills: ['Python', 'JavaScript', 'Java', 'SQL', 'React'],
    color: 'yellow',
  },
  {
    icon: '🔐',
    title: 'Cybersecurity',
    pills: ['Penetration Testing', 'Network Security', 'Vulnerability Assessment'],
    color: 'pink',
  },
  {
    icon: '🤖',
    title: 'AI / Machine Learning',
    pills: ['TensorFlow', 'AWS SageMaker', 'Data Analysis', 'LightRAG'],
    color: 'green',
  },
  {
    icon: '🧪',
    title: 'QA / Testing',
    pills: ['Katalon', 'Playwright', 'Selenium', 'API Testing', 'Chatbot Evaluation', 'Regression Testing'],
    color: 'blue',
  },
  {
    icon: '⛓️',
    title: 'Blockchain',
    pills: ['Smart Contracts', 'Solidity', 'DApp Development', 'Blockchain Networks'],
    color: 'yellow',
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    pills: ['AWS', 'Linux', 'Docker', 'Github Actions', 'CI/CD Pipelines'],
    color: 'green',
  },
];

const sparkles = Array.from({ length: 14 }, (_, index) => index + 1);

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      {/* animated page sparkles */}
      <div className={styles.sparkleField} aria-hidden="true">
        {sparkles.map((sparkle) => (
          <span
            key={sparkle}
            className={`${styles.sparkle} ${styles[`sparkle${sparkle}`]}`}
          />
        ))}
      </div>

      {/* dreamy side bubbles */}
      <span className={`${styles.sideBubble} ${styles.sideBubbleOne}`} aria-hidden="true" />
      <span className={`${styles.sideBubble} ${styles.sideBubbleTwo}`} aria-hidden="true" />

      {/* ambient floating blobs */}
      <span className={`${styles.blob} ${styles.blob1}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.blob2}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.blob3}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.blob4}`} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.contentBox}>
          <div className={styles.content}>
            <p className={styles.label}>What I'm Practicing</p>

            <h2 className={styles.title}>
              My Skills <span className={styles.titleSparkle} aria-hidden="true">💡</span>
            </h2>

            <p className={styles.sub}>
              Diverse skills in Programming, Cybersecurity, AI, Testing, Blockchain & Cloud —       
              Actively Learning.
            </p>

            <div className={styles.grid}>
              {categories.map((cat, catIndex) => (
                <div
                  key={cat.title}
                  className={styles.card}
                  style={{ '--icon-delay': `${catIndex * 0.35}s` }}
                >
                  <div className={`${styles.iconWrap} ${styles[`icon_${cat.color}`]}`}>
                    <span className={styles.icon}>{cat.icon}</span>
                  </div>

                  <div className={styles.catTitle}>{cat.title}</div>

                  <div className={styles.pills}>
                    {cat.pills.map((p, pillIndex) => (
                      <span
                        key={p}
                        className={`${styles.pill} ${styles[`pill_${cat.color}`]}`}
                        style={{
                          '--pop-delay': `${0.18 + catIndex * 0.08 + pillIndex * 0.05}s`,
                        }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}