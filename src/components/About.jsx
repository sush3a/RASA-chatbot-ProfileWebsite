import styles from './About.module.css'
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 4, suffix: '+', label: 'Domains Mastered', color: 'var(--pink-dark)' },
  { value: 10, suffix: '+', label: 'Projects Completed', color: 'var(--yellow-dark)' },
  { value: 3, suffix: '+', label: 'Certifications', color: 'var(--green-dark)' },
  { value: null, suffix: '∞', label: 'Coffee Consumed ☕', color: 'var(--pink-dark)' },
]

const tags = ['🔐 Cybersecurity', '⛓ Blockchain', '🤖 Machine Learning', '🧪 QA Testing', '☁ AWS Cloud']

function useCountUp(target, start, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start || target == null) return;
    let raf;
    let startTime = null;
    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

function StatCard({ stat, start }) {
  const count = useCountUp(stat.value, start);
  const display = stat.value == null ? stat.suffix : `${count}${stat.suffix}`;
  return (
    <div className={styles.statCard}>
      <div className={styles.statNum} style={{ color: stat.color }}>{display}</div>
      <div className={styles.statLabel}>{stat.label}</div>
    </div>
  );
}

export default function About() {
  const statsRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>Get to Know Better</p>
        <h2 className={styles.title}>About Me</h2>
        <div className={`${styles.grid} fade-in`}>
          <div className={styles.card}>
            <h3>Hey, I'm Aii!</h3>
            <p>
              DevOps engineer in the making with a strong cybersecurity foundation and hands-on experience in AI chatbot testing, software development and cloud integration.
            </p>
            <p style={{ marginTop: '0.8rem' }}>
              Experienced with AWS cloud environments and Linux systems, focused on building secure, reliable, and automated infrastructure. Passionate about integrating security into development workflows (DevSecOps), with growing expertise in CI/CD pipelines, containerization, and infrastructure automation.
            </p>
            <div className={styles.tags}>
              {tags.map((t, i) => (
                <span
                  key={t}
                  className={styles.tag}
                  style={{ animationDelay: `${i * 0.25}s` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className={styles.statsGrid} ref={statsRef}>
            {stats.map((s) => (
              <StatCard key={s.label} stat={s} start={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}