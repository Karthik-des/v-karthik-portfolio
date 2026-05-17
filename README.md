# V Karthik — Premium Portfolio

Cinematic, futuristic full-stack developer portfolio built with React, Tailwind CSS, Framer Motion, GSAP, Lenis, and Three.js.

## Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4**
- **Framer Motion** + **GSAP ScrollTrigger**
- **Lenis** smooth scrolling
- **Three.js** (@react-three/fiber)
- **EmailJS** contact form
- **React Hot Toast** notifications

## Quick Start

```bash
npm install
cp .env.example .env
# Add your EmailJS keys to .env
npm run dev
```

## EmailJS Setup

1. Create an account at [emailjs.com](https://www.emailjs.com/)
2. Add an email service connected to **karthikvenkatesh7258@gmail.com**
3. Create a template with variables: `from_name`, `reply_to`, `user_email`, `message`
4. Copy Service ID, Template ID, and Public Key into `.env`:

```env
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

## Optional

```env
VITE_CALENDLY_URL=https://calendly.com/your-link
```

Replace `public/resume.pdf` with your actual resume. Update GitHub/LinkedIn URLs in `src/data/portfolio.js`.

## Scripts

| Command        | Description          |
|----------------|----------------------|
| `npm run dev`  | Development server   |
| `npm run build`| Production build     |
| `npm run preview` | Preview production |

## Keyboard Shortcuts

- `Ctrl/Cmd + K` — Command palette
- `H/A/S/P/E/C` — Navigate sections (via palette)

## Deploy

Deploy to Vercel, Netlify, or GitHub Pages. Set environment variables in your hosting dashboard.
