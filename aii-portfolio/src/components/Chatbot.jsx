import { useState, useRef, useEffect } from 'react'
import styles from './Chatbot.module.css'

// ─────────────────────────────────────────────────────────
// RASA INTEGRATION
// When your Rasa server is running, set this URL:
// const RASA_URL = 'http://localhost:5005/webhooks/rest/webhook'
// Then replace getBotReply() with rasaReply() below.
// ─────────────────────────────────────────────────────────
const RASA_URL = null // set to your Rasa endpoint when ready

async function rasaReply(text) {
  const res = await fetch(RASA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender: 'user', message: text }),
  })
  const data = await res.json()
  return data.map((d) => d.text).join(' ') || "I didn't understand that. Try asking about skills or projects!"
}

// Local fallback replies (used when RASA_URL is null)
const LOCAL_REPLIES = {
  skills: " Python, Solidity, JavaScript, AWS SageMaker, TensorFlow, Penetration Testing, SIEM, and QA automation. A true multi-domain engineer! 💪",
  blockchain: "He built a decentralised voting app, a smart contract NFT marketplace, and interned as a blockchain developer writing production Solidity code! ⛓",
  projects: "Top projects: Blockchain Voting App, AWS ML Prediction System, Bursa Trading QA Suite, and a Cybersecurity Scanner Tool! 🚀",
  contact: "email aii@email.com or WhatsApp him. He's open for full-time roles, internships, and freelance work! 🌸",
  cybersecurity: "Aii has hands-on experience in penetration testing, network vulnerability scanning, SIEM tools, and ethical hacking. His degree is in Cybersecurity! 🔐",
  experience: "He interned as a Blockchain Developer, worked as a Software Tester on Bursa's BSAS trading system, and holds an AWS ML Specialty cert! 🏆",
  ml: "He built and deployed ML pipelines on AWS SageMaker using TensorFlow and is AWS Certified in Machine Learning! 🤖",
}

function localReply(text) {
  const t = text.toLowerCase()
  if (t.includes('skill')) return LOCAL_REPLIES.skills
  if (t.includes('blockchain') || t.includes('smart') || t.includes('solidity')) return LOCAL_REPLIES.blockchain
  if (t.includes('project')) return LOCAL_REPLIES.projects
  if (t.includes('hire') || t.includes('contact') || t.includes('work')) return LOCAL_REPLIES.hire
  if (t.includes('cyber') || t.includes('security') || t.includes('hack')) return LOCAL_REPLIES.cybersecurity
  if (t.includes('experience') || t.includes('intern') || t.includes('bursa')) return LOCAL_REPLIES.experience
  if (t.includes('ml') || t.includes('machine') || t.includes('aws') || t.includes('tensor')) return LOCAL_REPLIES.ml
  return "Great question! Aii is a cybersecurity grad who also does blockchain, ML, and QA. Ask me about his skills, projects, or how to hire him! 🌼"
}

async function getBotReply(text) {
  if (RASA_URL) return rasaReply(text)
  return localReply(text)
}

const QUICK_REPLIES = ['Skills', 'Projects', 'Contact', 'Experience', 'Resume']

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi there! 👋 I'm Aii's assistant. Ask me about his skills, projects, or how to hire him!" },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMsg = async (text) => {
    if (!text.trim()) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')
    setTyping(true)
    const reply = await getBotReply(text)
    setTyping(false)
    setMessages((m) => [...m, { from: 'bot', text: reply }])
  }

  return (
    <>
      <button className={styles.fab} onClick={() => setOpen((o) => !o)} aria-label="Open chat">
        {open ? '✕' : '🤖'}
      </button>

      {open && (
        <div className={styles.window}>
          <div className={styles.header}>
            <div className={styles.headerAvatar}>🤖</div>
            <div>
              <div className={styles.headerName}>Aii Assistant</div>
              <div className={styles.headerSub}>Always here to help ✨</div>
            </div>
          </div>

          <div className={styles.messages}>
            {messages.map((m, i) => (
              <div key={i} className={`${styles.msg} ${m.from === 'bot' ? styles.msgBot : styles.msgUser}`}>
                {m.text}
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
              <button key={qr} className={styles.qr} onClick={() => sendMsg(qr)}>{qr}</button>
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
            <button className={styles.sendBtn} onClick={() => sendMsg(input)}>➤</button>
          </div>
        </div>
      )}
    </>
  )
}
