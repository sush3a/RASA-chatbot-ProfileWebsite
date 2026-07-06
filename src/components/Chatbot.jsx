import { useState, useRef, useEffect } from 'react'
import styles from './Chatbot.module.css'

const BOT_AVATAR = 'src/assets/bot-avatar.png'
const RESUME_PATH = '/Aii_Resume.pdf'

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

const INITIAL_MESSAGE = {
  from: 'bot',
  type: 'text',
  text: "Hi, there! I'm Ainisa's assistant. Ask me about her certifications, projects, experience, or how to hire her! ✨",
}

const PROJECTS = [
  { label: 'Blockchain Archiv3', url: 'https://github.com/sush3a/blockchain-archiv3' },
  { label: 'QA Wiki', url: 'https://github.com/qa-wiki' },
  { label: 'Steganography CNN', url: 'https://github.com/sush3a/Image-Steganography-Malware-Detection-System-Using-CNN' },
  { label: 'Smart Contract NFT', url: 'https://github.com/' },
  { label: 'RASA Portfolio', url: 'https://github.com/sush3a/aii-portfolio' },
  { label: 'ML Pipeline', url: 'https://github.com/' },
]

const CERTIFICATIONS = [
  { id: 'aws', label: 'AWS ML Engineer - Associate', image: '/cert-aws-ml.png', desc: 'Earned in 2024. Validates ability to build, train, tune, and deploy ML models on AWS.' },
  { id: 'degree', label: 'B.Sc. Cybersecurity', image: '/cert-degree.png', desc: 'Bachelor of Science in Cybersecurity. Comprehensive study of network security, ethical hacking, and digital forensics.' },
  { id: 'blockchain', label: 'Certified Blockchain Developer', image: '/cert-blockchain.png', desc: 'Certified in developing decentralized applications, smart contracts, and Web3 integrations.' },
  { id: 'isc2', label: 'ISC2 CC', image: '/cert-isc2.png', desc: 'ISC2 Certified in Cybersecurity, covering security principles, incident response, and risk management.' },
]

const EXPERIENCES = [
  { id: 'tester', label: 'Contract Software Tester', role: 'Software Tester (Contract)', period: '2023 - 2024', desc: 'Performed manual and automated testing on trading systems at Bursa Malaysia. Designed test cases, executed regression suites, and reported bugs using Jira. Collaborated with developers to ensure high-quality releases of financial software.' },
  { id: 'blockchain-dev', label: 'Blockchain Developer', role: 'Blockchain Developer', period: '2022 - 2023', desc: 'Developed decentralized voting applications using Solidity and Web3.js. Audited smart contracts for security vulnerabilities and implemented gas-optimized solutions on Ethereum.' },
  { id: 'current', label: 'Current Position', role: 'Cybersecurity & ML Engineer', period: '2024 - Present', desc: 'Currently focusing on AI-driven cybersecurity solutions. Developing CNN-based steganography detection systems and deploying ML pipelines on AWS SageMaker. Open to new opportunities!' },
]

const QUICK_REPLIES = ['Certifications', 'Projects', 'Contact', 'Experience', 'Resume']

function sanitizeAndValidateInput(text) {
  if (typeof text !== 'string') return { isValid: false, text: '' }
  let trimmed = text.trim()
  if (!trimmed) return { isValid: false, text: '' }
  if (trimmed.length > 250) trimmed = trimmed.substring(0, 250)

  const sqlPattern = /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|ALTER|EXEC|UNION|CREATE|WHERE|FROM|TRUNCATE|DECLARE)\b)|(--)|(\/\*)|(' OR '|\" OR \")/i
  if (sqlPattern.test(trimmed)) return { isMalicious: true, text: '' }

  const xssPattern = /(<script.*?>.*?<\/script>|<.*?javascript:.*?>|<.*?\s+on\w+\s*=\s*.*?>)/i
  if (xssPattern.test(trimmed)) return { isMalicious: true, text: '' }

  const safeText = trimmed.replace(/[<>]/g, '')
  return { isMalicious: false, text: safeText }
}

const RASA_URL = null

async function rasaReply(text) {
  try {
    const res = await fetch(RASA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender: 'user', message: text }),
    })
    const data = await res.json()
    return { type: 'text', text: data.map((d) => d.text).join(' ') || "I didn't understand that. Please select one of the options below! 🌸" }
  } catch {
    return { type: 'text', text: "Server connection issue. Please select one of the buttons below!" }
  }
}

function localReply(text) {
  const t = text.toLowerCase()

  if (/\b(hi|hello|hey|greetings)\b/i.test(t)) {
    return { type: 'text', text: "Hi! Feel free to ask anything about Ainisa ✨" }
  }

  if (t.includes('contact') || t.includes('hire') || t.includes('email') || t.includes('reach')) {
    return {
      type: 'contact',
      text: "Here are Aii's official contact channels! Click any link below to reach out directly:",
    }
  }

  if (t.includes('resume') || t.includes('cv') || t.includes('download')) {
    return {
      type: 'resume',
      text: "You can download Aii's latest resume in PDF format using the button below! 📄✨",
    }
  }

  if (t.includes('project')) {
    return {
      type: 'options',
      text: "Check out Aii's projects! Click any bubble to open its GitHub repository:",
      options: PROJECTS,
    }
  }

  if (t.includes('skill') || t.includes('cert') || t.includes('aws') || t.includes('isc2')) {
    return {
      type: 'options',
      text: "Aii's expertise is backed by industry-recognized certifications! Click one to preview:",
      options: CERTIFICATIONS.map((c) => ({ label: c.label, certId: c.id })),
    }
  }

  if (t.includes('experience') || t.includes('intern') || t.includes('bursa') || t.includes('work')) {
    return {
      type: 'options',
      text: "Here is Aii's professional journey. Select a role to learn more:",
      options: EXPERIENCES.map((e) => ({ label: e.label, expId: e.id })),
    }
  }

  if (t.includes('cyber') || t.includes('security') || t.includes('hack')) {
    return {
      type: 'text',
      text: "Aii has a degree in Cybersecurity with hands-on experience in penetration testing, network vulnerability scanning, SIEM tools, and ethical hacking 🔐",
    }
  }

  return {
    type: 'text',
    text: "I'm not sure about that! Please select one of the options below or ask about her Certifications, Projects, Experience, Contact, or Resume! 🌸",
  }
}

async function getBotReply(text) {
  if (RASA_URL) return rasaReply(text)
  return localReply(text)
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMsg = async (rawText) => {
    const { isMalicious, text } = sanitizeAndValidateInput(rawText)
    if (isMalicious) {
      setMessages((m) => [
        ...m,
        { from: 'user', type: 'text', text: rawText },
        { from: 'bot', type: 'text', text: "⚠️ Safety Alert: Special characters or potential script/SQL patterns detected. Please use regular text or select from the options below! 🌸" },
      ])
      setInput('')
      return
    }
    if (!text) return

    setMessages((m) => [...m, { from: 'user', type: 'text', text }])
    setInput('')
    setTyping(true)

    const reply = await getBotReply(text)
    setTyping(false)
    setMessages((m) => [...m, { from: 'bot', ...reply }])
  }

  const handleOptionClick = (opt) => {
    setMessages((prev) => [...prev, { from: 'user', type: 'text', text: opt.label }])
    setTyping(true)

    setTimeout(() => {
      setTyping(false)
      if (opt.url) {
        window.open(opt.url, '_blank')
        setMessages((prev) => [...prev, { from: 'bot', type: 'text', text: `Opened ${opt.label} on GitHub in a new tab! 🚀` }])
      } else if (opt.certId) {
        const cert = CERTIFICATIONS.find((c) => c.id === opt.certId)
        if (cert) setMessages((prev) => [...prev, { from: 'bot', type: 'certificate', ...cert }])
      } else if (opt.expId) {
        const exp = EXPERIENCES.find((e) => e.id === opt.expId)
        if (exp) {
          setMessages((prev) => [...prev, { from: 'bot', type: 'text', text: `**${exp.role}** | ${exp.period}\n\n${exp.desc}` }])
        }
      }
    }, 600)
  }

  const toggleChat = () => {
    if (open) {
      setMessages([INITIAL_MESSAGE])
      setInput('')
      setTyping(false)
    }
    setOpen((o) => !o)
  }

  return (
    <>
      <button className={styles.fab} onClick={toggleChat} aria-label="Toggle chat">
        {open ? (
          <span className={styles.closeIcon}>✕</span>
        ) : (
          <img src={BOT_AVATAR} alt="Chatbot" className={styles.fabImg} onError={(e) => (e.currentTarget.style.display = 'none')} />
        )}
      </button>

      {open && (
        <div className={styles.window}>
          <div className={styles.header}>
            <div className={styles.headerAvatarWrap}>
              <img src={BOT_AVATAR} alt="Bot Avatar" className={styles.headerAvatarImg} />
            </div>
            <div>
              <div className={styles.headerName}>Assistant</div>
              <div className={styles.headerSub}>Ask me about Ainisa ✨</div>
            </div>
          </div>

          <div className={styles.messages}>
            {messages.map((m, i) => (
              <div key={i} className={`${styles.msg} ${m.from === 'bot' ? styles.msgBot : styles.msgUser}`}>
                {m.type === 'certificate' ? (
                  <div className={styles.certCard}>
                    <img
                      src={m.image}
                      alt={m.label}
                      className={styles.certImage}
                      onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
                    />
                    <div className={styles.certFallback} style={{ display: 'none' }}>
                      <span>📜</span>
                      <span>{m.label}</span>
                    </div>
                    <p className={styles.certDesc}>{m.desc}</p>
                  </div>
                ) : (
                  <>
                    <p className={styles.msgText}>{m.text}</p>
                    {m.type === 'options' && (
                      <div className={styles.optionsRow}>
                        {m.options.map((opt, idx) => (
                          <button key={idx} className={styles.optionBtn} onClick={() => handleOptionClick(opt)}>
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                    {m.type === 'contact' && (
                      <div className={styles.contactList}>
                        {contactLinks.map((link) => (
                          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={styles.contactCard}>
                            <span className={styles.contactIcon}>{link.icon}</span>
                            <div className={styles.contactInfo}>
                              <span className={styles.contactLabel}>{link.label}</span>
                              <span className={styles.contactValue}>{link.value}</span>
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                    {m.type === 'resume' && (
                      <div className={styles.resumeCard}>
                        <div className={styles.resumeInfo}>
                          <span className={styles.resumeIcon}>📄</span>
                          <div>
                            <div className={styles.resumeTitle}>Aii_Resume.pdf</div>
                            <div className={styles.resumeSub}>Official Curriculum Vitae</div>
                          </div>
                        </div>
                        <a href={RESUME_PATH} download="Aii_Resume.pdf" className={styles.downloadBtn}>
                          Download Resume 🌸
                        </a>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}

            {typing && (
              <div className={`${styles.msg} ${styles.msgBot}`}>
                <span className={styles.typingDot} />
                <span className={styles.typingDot} />
                <span className={styles.typingDot} />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className={styles.quickReplies}>
            {QUICK_REPLIES.map((qr) => (
              <button key={qr} className={styles.qr} onClick={() => sendMsg(qr)}>
                {qr}
              </button>
            ))}
          </div>

          <div className={styles.inputRow}>
            <input
              className={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMsg(input)}
              placeholder="Ask me anything..."
            />
            <button className={styles.sendBtn} onClick={() => sendMsg(input)}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  )
}