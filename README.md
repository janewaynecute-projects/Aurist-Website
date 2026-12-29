# Harborview Medical Center Website

A clean, responsive multi-specialty hospital website built with plain **HTML, CSS, and JavaScript** (no build step required). Every form, quick-chat prompt, and department/doctor inquiry is wired directly to your hospital's **WhatsApp number**.

## Quick Start

1. Open `index.html` directly in any web browser.
2. Customize your hospital details in **`js/config.js`**.

## How to Set Your Hospital WhatsApp Number

Open `js/config.js` and edit these lines at the top:

```js
whatsappNumber: "15550192834",        // Country code + number, DIGITS ONLY (no +, spaces, or dashes)
whatsappDisplay: "+1 (555) 019-2834", // Friendly display text shown on the page
```

All of the following automatically update to use your new number:
- Floating WhatsApp Quick-Chat Widget (bottom-right)
- Appointment Request Form submission
- General Contact / Message Form submission
- Every "WhatsApp" button on department and doctor cards
- Header, hero, top bar, contact card, and footer WhatsApp links

You can also customize the hospital name, emergency phone number, address, operating hours, departments, doctors, and quick-chat topics in the same `js/config.js` file.

## How WhatsApp Delivery Works

Because this is a static website (no backend server), it uses WhatsApp's official click-to-chat URL (`https://wa.me/<number>?text=...`). When a patient submits a form or sends a message in the chat widget:
- Their structured message is formatted cleanly and opens in WhatsApp or WhatsApp Web addressed to your hospital number.
- They press **Send** in WhatsApp to deliver it directly to your hospital's WhatsApp chat.
- A confirmation preview with **Open WhatsApp Chat** and **Copy Message** buttons is also shown in case pop-ups are blocked or WhatsApp isn't open.

> **Tip:** If you later want messages to arrive automatically in your WhatsApp Business inbox *without* the visitor pressing Send in WhatsApp, connect the forms to a small backend server calling the **WhatsApp Business Cloud API**.

## File Structure

- `index.html` — Main hospital homepage and semantic sections
- `css/styles.css` — Design system, layout, responsive styles, and WhatsApp chat widget styles
- `js/config.js` — Single source of truth for hospital details, WhatsApp number, departments, and doctors
- `js/app.js` — Interactive filtering, search, booking/contact forms, campus tabs, and WhatsApp widget
- `assets/` — Hospital photography (`hero-hospital.jpg`, `facility-care.jpg`, `medical-team.jpg`)
