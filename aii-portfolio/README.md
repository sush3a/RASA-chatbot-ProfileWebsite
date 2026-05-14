# Aii Portfolio Website

A vibrant personal portfolio built with **React + Vite**, styled with CSS Modules, and ready to deploy to **Netlify** for free.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## 📁 Project Structure

```
src/
  components/
    Navbar.jsx / .module.css
    Hero.jsx / .module.css       ← typing animation, avatar, CTAs
    About.jsx / .module.css
    Skills.jsx / .module.css
    Projects.jsx / .module.css   ← add your real projects here
    Experience.jsx / .module.css ← add your real experience here
    Certifications.jsx / .module.css
    Contact.jsx / .module.css    ← Netlify Forms ready
    Chatbot.jsx / .module.css    ← Rasa-ready chatbot
    Footer.jsx / .module.css
  App.jsx
  main.jsx
  index.css                      ← CSS variables (colors, fonts)
```

---

## ✏️ Customisation Checklist

### Personal Info
- [ ] `Hero.jsx` — update your name, description, social links
- [ ] `About.jsx` — update your personal bio
- [ ] `Experience.jsx` — update real job/internship details
- [ ] `Certifications.jsx` — update your real certs and university
- [ ] `Contact.jsx` — update email, LinkedIn, GitHub, WhatsApp links
- [ ] `Footer.jsx` — update year if needed

### Projects
- [ ] `Projects.jsx` — update the `projects` array with your real GitHub links and demo URLs

### Photo
- [ ] Place your photo at `public/avatar.jpg`
- [ ] In `Hero.jsx`, replace the emoji `<div>` with:
  ```jsx
  <img src="/avatar.jpg" alt="Aii" className={styles.photo} />
  ```

### Resume
- [ ] Place your PDF at `public/resume.pdf`

---

## 🤖 Rasa Chatbot Integration

The chatbot works with local keyword replies out of the box.

When your Rasa server is running:

1. Open `src/components/Chatbot.jsx`
2. Set the `RASA_URL` constant:
   ```js
   const RASA_URL = 'http://localhost:5005/webhooks/rest/webhook'
   ```
3. For production, deploy Rasa separately (Railway, Render, or a VPS) and update the URL.

---

## 🌐 Deploy to Netlify (Free)

### Option A — Drag & Drop
```bash
npm run build
# Drag the `dist/` folder to netlify.com/drop
```

### Option B — GitHub Integration (Recommended)
1. Push this project to a GitHub repo
2. Go to [netlify.com](https://netlify.com) → New site from Git
3. Select your repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click Deploy!

Netlify Forms (contact form) work automatically when deployed.

---

## 🎨 Colour Customisation

All colours are CSS variables in `src/index.css`:

```css
--yellow: #FFF3B0;
--yellow-mid: #FFE066;
--yellow-dark: #C9A800;
--pink: #FFD6E7;
--pink-mid: #FF9FC8;
--pink-dark: #B5185F;
--green: #D4EDDA;
--green-mid: #7EC8A0;
--green-dark: #1A6E3F;
```

Change these to retheme the entire site instantly.

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| CSS Modules | Scoped styling |
| Netlify | Hosting + Forms |
| Rasa (optional) | Chatbot backend |
