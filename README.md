# Aurist Health Care Website

A clean, responsive 24/7 multi-specialty, ENT & Dental hospital website for **Aurist Health Care** (`Gaa-Odota, Ilorin, Kwara State, Nigeria`) built with plain **HTML, CSS, and JavaScript** (no build step required). Every form, quick-chat prompt, HMO check, and department/specialist inquiry connects directly to the hospital's **WhatsApp number (`09017574187`)**.

## Live Site

- **GitHub Pages:** https://janewaynecute-projects.github.io/Aurist-Website/
- **Emergency & WhatsApp Care Desk:** `09017574187` (`+234 901 757 4187`)
- **Official Emails:** `ibrahim.m@auristhealthcare.com`, `auristltd@gmail.com`
- **Address:** Gaa-Odota, Ilorin, Kwara State, Nigeria (Open 24/7)

## Quick Customization

Edit **`js/config.js`** to update any hospital details in one place:
- Hospital name, tagline, WhatsApp & emergency phone numbers, emails, and address
- 10 medical departments & services (including ENT, Dental, Emergency, Surgery & Theatre, Cardiology, Pediatrics, Internal Medicine, Women's Health, Diagnostics, and Pharmacy)
- Specialist directory (UITH & KWASUTH consultants)
- HMO/NHIA payment options, Patient FAQs, and WhatsApp quick-chat topics

## How WhatsApp Delivery Works

Because this is a static website hosted on GitHub Pages, it uses WhatsApp's official click-to-chat URL (`https://wa.me/2349017574187?text=...`). When a patient submits an appointment request, contact message, or quick-chat prompt:
1. Their structured message opens directly in WhatsApp or WhatsApp Web addressed to **Aurist Health Care (`09017574187`)**.
2. They tap **Send** in WhatsApp to deliver it straight to the hospital care desk.
3. A confirmation preview with **Open WhatsApp Chat**, **Copy Message**, and **New Request** actions is always displayed as a reliable fallback.

## File Structure

- `index.html` — Semantic hospital website markup, Open Graph/WhatsApp preview metadata, and Hospital Schema.org JSON-LD
- `css/styles.css` — Aurist brand color system, responsive layout (`320px`–`1440px+`), and sticky mobile quick-action bar
- `js/config.js` — Single source of truth for hospital details, departments, specialists, HMO options, and FAQs
- `js/app.js` — Interactive filtering, institution & search filters, scroll-spy navigation, form validation, FAQ accordion, and WhatsApp chat widget
- `assets/` — Official Aurist logos (`aurist-logo.png`, `aurist-emblem.png`) and hospital imagery (`hero-hospital.jpg`, `facility-care.jpg`, `medical-team.jpg`)
