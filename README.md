# BrowserAI - AI-Powered Chrome Extension SaaS (MVP Showcase)

> **Status:** *Archived – Publicly released to demonstrate full-stack product development experience.*  
> **Built:** 2023 · **Tech:** Python, Flask, OpenAI, LangChain, JavaScript, Chrome Extension API, Nginx, Docker, Stripe, Google Auth, Zoho Mail, SupervisorD, Cron, Cloudflare, etc.

---

## ✨ Features

🚀 **Introducing BrowserAI** – An AI-powered Chrome extension that turns your browser into a smart assistant!

| Feature | Description |
|--------|-------------|
| **🎬 Chat with YouTube Videos** | Detects YouTube pages, extracts subtitles, and lets you ask questions about the video content. |
| **🌐 Chat with Any Website** | Scrapes page text and answers queries based on the current site’s content. |
| **📑 Chat with PDF Files** | Extracts text from uploaded or viewed PDFs and enables natural Q&A. |
| **📨 Smart Email Replies** | Generates context-aware auto-replies for Gmail using email content. |

🌍 **Multi-Language Support** – Works across languages with tailored prompts per feature.

---

---

## 🚀 TL;DR

A **complete SaaS product** built from scratch:

- **Chrome extension** that sends user queries to a backend AI engine
- **Flask API** powered by **OpenAI + LangChain** for embeddings, prompt engineering, and response generation
- **Landing + user portal** with authentication, subscription billing (Stripe), and account management
- **Admin dashboard** with direct DB access for monitoring & ops
- **Production-grade infra** – Nginx reverse-proxy, rate-limiting via Cloudflare, Docker, SupervisorD, automated backups, cron jobs

> **Purpose of this repo:** *Showcase my ability to design, implement, and ship a production-ready MVP end-to-end.*

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Backend** | Python 3, **Flask**, **uWSGI**, **LangChain**, **OpenAI API**, **embeddings**, **MongoDB** |
| **Frontend** | HTML, CSS, **SCSS**, **JavaScript (ES6+)**, **Webpack**, **JWT** |
| **Chrome Extension** | Manifest V3, **content scripts**, **background service worker**, **chrome.storage**, messaging |
| **Infra / Ops** | **Nginx**, **Docker**, **SupervisorD**, **Cron**, **Cloudflare IP filtering**, **Google Drive backups** |
| **Auth & Payments** | **Google OAuth**, **JWT**, **Stripe webhooks**, **Zoho Mail API** |
| **Database** | **MongoDB** |
| **CI/CD** | Shell scripts, Docker Compose, manual server provisioning |

---

---

## 📂 Repository Structure

```.
├── Admin/          # Minimal admin UI (Flask + raw HTML/CSS/JS)
├── Extension/      # Chrome extension source (manifest, content scripts, background)
├── Landing/        # Marketing site + authenticated user portal (Webpack, SCSS)
├── Nginx/          # Reverse proxy config, maintenance/404 pages, Cloudflare IP allow-list
├── Server/         # Core Flask API (uWSGI, LangChain, OpenAI, Stripe, Google/Zoho integrations)
├── Screenshots     # Product screenshots
├── scripts...      # .sh deployment, automation scripts & load tests.
└── README.md
```

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    B("Chrome Extension") --> D@{ label: "Nginx 'Cloudflare IPs only'" }
    D --> E["Main API Flask/uWSGI"]
    E --> F["OpenAI / LangChain"] & G["Database"] & H["Stripe Webhook"] & I["Google Auth"] & J["Zoho Mail"]
    K["Landing Server Flask/uWSGI"] --> C["Landing Site"] & n1["Landing Portal (UserAccout)"]
    L["Admin UI"] --> D
    M["SupervisorD"] --> N["Cron Jobs → Backup → Google Drive"] & O["Cleanup unverified users"]
    A["User"] --> K & B
    N --> G
    O --> G
    n1 --> D
    n2["Admin"] --> L
    D@{ shape: rect}
    n1@{ shape: rect}
    n2@{ shape: rect}
```

---

## 🔄 Key Flows

#### 1. **Extension → AI Query** content script → background → POST /api/query → Flask → LangChain → OpenAI → response → extension UI
#### 2. **User Management & Payments** Landing → Google OAuth → JWT → DB → Stripe checkout → webhook → DB update (subscription active)
#### 3. **Admin Operations** Admin UI → IP/Secret-protected Flask routes → direct MongoDB read/write
#### 4. **Automated Maintenance** Cron (SupervisorD) → Daily: mongodump → gzip → rclone sync → Google Drive
Cron → Periodic: delete users where verified=false && created_at < X days

---

## 🚀 How to Run Locally (Docker)

> **Prerequisites:** Docker, Docker Compose, `rclone` (for backups), `k6` (optional load testing). You'll need accounts/API keys for: MongoDB, Zoho Mail, OpenAI, Google OAuth, Stripe, Google Drive (via rclone).

1. **Clone the Repository**  
   ```bash  
   git clone https://github.com/yourusername/browserai-saas-showcase.git  
   cd browserai-saas-showcase
   ```
2. **Set Up Environment Variables**  
   ```bash  
   # Copy example and edit with your values  
   cp .env.example .env
   ```
   Required .env variables (replace placeholders with your actual values):
   ```
   MONGO_USER=your_mongo_username  
   MONGO_PASSWORD=your_mongo_password  
   MONGO_AUTH_SOURCE=admin  
   FLASK_SECRET_KEY=your_secret_key  
   SMTP_PASSWORD=your_smtp_password  
   OPENAI_KEY=your_openai_api_key  
   GOOGLE_OAUTH_CLIENT_ID=your_google_client_id  
   GOOGLE_OAUTH_CLIENT_SECRET=your_google_client_secret  
   STRIPE_SECRET_KEY=your_stripe_secret_key  
   STRIPE_PRICE_ID=your_stripe_price_id  
   STRIPE_PUB_KEY=your_stripe_public_key  
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
   ```
   Also configure `DB_HOST_MACHINE_IP` in `Server/app.py`.
   
   For Google Drive backups: Set `GOOGLE_APPLICATION_CREDENTIALS` to the path of your service account JSON file.

4. **Set Up MongoDB**
   
   Ensure auth is enabled and matches your .env.
   

6. **Set Up Zoho Mail (SMTP)**
   
   Configure SMTP settings in the code for email features (password reset, etc.).
   

8. **Build and Run Services**
   
   Main API Server: Build and run via Dockerfile in ./Server (exposes port 5500).
   ```bash
   cd Server  
   docker build -t browserai-server .  
   docker run -p 5500:5500 --env-file ../.env browserai-server
   ```

   Landing Server (for account creation/login): Build and run via Dockerfile in ./Landing/LandingServer (exposes port 5200).
   ```bash
   cd ../Landing/LandingServer  
   docker build -t browserai-landing .  
   docker run -p 5200:5200 --env-file ../../.env browserai-landing
   ```

   Admin Portal: Build and run via Dockerfile in ./Admin (exposes port 5888).
   ```bash
   cd ../../Admin  
   docker build -t browserai-admin .  
   docker run -p 5888:5888 --env-file ../.env browserai-admin
   ```


7. **Chrome Extension**
   
   Load ./Extension as an unpacked extension in Chrome (chrome://extensions).
  
   Configure to point to your local API (e.g., update endpoints to http://localhost:5500), update `userAuth.js` and `apiReq.js` files.


9. **To Enable Backups**

   Install and configure rclone to auth with Google Drive: rclone config.


11. **Load Testing**

    Install k6: https://k6.io/docs/get-started/installation/.
  
    Run: k6 run load-test.js (targets the main server).


Notes: Services interconnect; ensure all are running. For full production simulation, set up Nginx as reverse proxy. Test endpoints like /api/query after setup.
    
---

## 📸 Screenshots 
| Feature | Preview |
|--------|---------|
| **YouTube Chat** | ![YouTube Q&A](screenshots/4.png) |
| **PDF Query** | ![PDF Chat](screenshots/3.png) |
| **Gmail Reply** | ![Email Auto-Reply](screenshots/2.png) |
| **General Chat** | ![General](screenshots/1.png) |

---

## ⚠️ Disclaimer

  This repository is for portfolio/demonstration purposes only.
  Live services (OpenAI, Stripe, Zoho, Google) require your own API keys.
  The original product is no longer operational; code is shared to showcase engineering capability.

Feel free to fork, study, or use as inspiration.

---
