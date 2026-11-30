# FAST AI

**Think Fast. Create Faster.**

A modern, clean, no-login AI assistant web app designed to work as both a website and a Progressive Web App (PWA) that can be published on the Google Play Store.

## Features

- Beautiful splash screen (2.8 seconds animation)
- Clean dark chat interface
- File attach support
- Photo select support
- Search mode trigger
- Full History & Library (Chats / Images / Files)
- Local storage (no login required)
- Mobile-first responsive design
- PWA ready (installable on Android)

## How to Run

1. Extract the ZIP
2. Open `index.html` in any modern browser
3. Or host the folder on any static hosting (GitHub Pages, Vercel, Netlify, etc.)

## Project Structure

```
FAST-AI/
├── index.html      → Main HTML (structure)
├── style.css       → All styling
├── app.js          → All logic (chat, history, files, splash)
├── manifest.json   → PWA configuration
└── README.md       → This file
```

All files are connected:
- `index.html` loads `style.css` and `app.js`
- `app.js` controls splash → main app → history panel
- History is saved in browser localStorage
- File & Photo inputs are linked to UI buttons

## For Play Store

1. Host this folder on HTTPS (required)
2. Use **Bubblewrap** (Google) or **PWABuilder** or **Capacitor** to convert to Android App Bundle (.aab)
3. Upload the .aab to Google Play Console

## Making it Fully Working with Real AI

Currently it runs in **Demo Mode** (smart placeholder replies).

To connect real AI:

1. Get an API key from OpenAI / Groq / Gemini / Together / OpenRouter
2. In `app.js`, replace the `generateDemoReply()` function with a real API call
3. Example structure is already ready — just replace the setTimeout part inside `sendMessage()`

## Creator Notes

- No login system (as requested)
- All history stays on the user's device
- Clean modern UI matching current trending AI apps
- Ready for further expansion (image generation, voice, etc.)

---

**FAST AI** — Simple. Fast. Powerful.
