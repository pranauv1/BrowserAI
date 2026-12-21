# BrowserAI: AI-Powered Chrome Extension SaaS (MVP Showcase)
 
> A complete SaaS product built from scratch: Chrome extension, AI backend, payments, auth, admin tools and deployment.
 
**Status:** Archived (publicly released to demonstrate full-stack product development)

**Built:** 2023

**Stack:** Python, Flask, OpenAI, LangChain, MongoDB, JavaScript, Chrome Extension (Manifest V3), Nginx, Docker, Stripe, Google OAuth, Zoho Mail, Cloudflare
 
<p align="center">
  <img src="screenshots/4.png" alt="BrowserAI answering questions about a YouTube video" width="720">
</p>

## What it does
 
BrowserAI turns your browser into a smart assistant.
 
| Feature | Description |
|---|---|
| 🎬 Chat with YouTube videos | Detects YouTube pages, extracts subtitles, and answers questions about the video. |
| 🌐 Chat with any website | Scrapes the page text and answers queries based on the current site's content. |
| 📑 Chat with PDF files | Extracts text from uploaded or viewed PDFs and enables natural Q&A. |
| 📨 Smart email replies | Generates context-aware replies in Gmail using the email content. |
| 🌍 Multi-language support | Works across languages with tailored prompts per feature. |

---

## What this project demonstrates
 
- **AI product features:** LLM integration with OpenAI and LangChain, including embeddings-based retrieval over long content, prompt design per feature, and per-call cost control.
- **End-to-end SaaS mechanics:** Google OAuth, JWT sessions shared between the web app and the extension, Stripe Checkout with webhook-driven prepaid credits, and a user portal.
- **Deployment and operations:** Nginx reverse proxy, Cloudflare rate limiting, Docker, SupervisorD, automated database backups, scheduled cleanup jobs, and load testing with k6.

---

## Architecture
 
The system is split into four deployable parts: the Chrome extension, the landing site and user portal, the core AI API, and a small admin service. All of them sit behind Nginx and Cloudflare.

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

## 🔄 Key Flows & Business Logic

```mermaid
sequenceDiagram
    participant U as User
    participant E as Extension
    participant L as Landing
    participant A as API
    participant O as OpenAI
    participant D as DB
    participant S as Stripe

    U->>L: Login → JWT cookie
    U->>E: Query + feature
    E->>A: POST /query (JWT)
    A->>A: Extract content (YT/PDF/Web/Email)
    alt Long content
        A->>A: Store in vector DB
    end
    A->>O: Call LLM + prompt
    O-->>A: Response + tokens
    A->>D: Deduct tokens
    alt No tokens
        A-->>E: Out of tokens
    else
        A-->>E: Answer
    end
    U->>L: Buy tokens
    L->>A: Create Stripe session
    A->>S: Checkout
    S->>A: Webhook success
    A->>D: Add tokens
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Backend** | Python 3, **Flask**, **uWSGI**, **LangChain**, **OpenAI API**, **embeddings** |
| **Database** | **MongoDB** |
| **Frontend** | HTML, CSS, **SCSS**, **JavaScript (ES6+)**, **Webpack** |
| **Chrome Extension** | Manifest V3, **content scripts**, **background service worker**, **chrome.storage**, messaging |
| **Auth & Payments** | **Google OAuth**, **JWT**, **Stripe webhooks**, **Zoho Mail API** |
| **Infra and Ops** | **Nginx**, **Docker**, **SupervisorD**, **Cron**, **Cloudflare IP filtering**, **Google Drive backups (rclone)** |
| **Delivery** | Shell scripts, Docker, manual server provisioning |
| Testing | k6 load tests |

---

## 📂 Repository Structure

```.
├── Admin/          # Minimal admin UI (Flask + raw HTML/CSS/JS)
├── Extension/      # Chrome extension source (manifest, content scripts, background)
├── Landing/        # Marketing site + authenticated user portal (Webpack, SCSS)
├── Nginx/          # Reverse proxy config, maintenance/404 pages, Cloudflare IP allow-list
├── Server/         # Core Flask API (uWSGI, LangChain, OpenAI, Stripe, Google/Zoho integrations)
├── Screenshots     # Product screenshots
├── cronjobs.sh     # Scheduled jobs
├── db_backup.sh    # Database dump + Google Drive upload
├── delete_unverified_users.py #Deletes all unverified users whos accounts are older than 24 hours.
├── load-test.js    # k6 load test
├── .env.example    # Environment variable template
└── README.md
```
---

### Key Flows & Business Logic Summary

| Flow | Logic |
|------|-------|
| **Authentication** | JWT stored in **HttpOnly, Secure** cookie; shared between Landing & Extension |
| **Feature Routing** | API selects **prompt + content extractor** based on `feature` flag |
| **Long Content Handling** | Chunked & stored in **session-scoped vector DB**; retrieved via embeddings |
| **Token Economy** | **Prepaid tokens** deducted per OpenAI call (`input_tokens + output_tokens`) |
| **Monetization** | Stripe Checkout → webhook → **DB credit**; no post-pay |
| **Rate Limits** | Enforced via **Cloudflare + Nginx** |
| **Admin Ops** | Direct DB read/write via minimal Flask routes (**IP + secret protected**) |
| **Automated Maintenance** | Daily DB dump → **Google Drive upload**; periodic **unverified user deletion** |

> All prompts are **hardcoded per feature** for consistency and cost control.

---

## 📸 Screenshots 
| Feature | Preview |
|--------|---------|
| **YouTube Chat** | ![YouTube Q&A chat](screenshots/4.png) |
| **PDF Query** | ![PDF Query](screenshots/3.png) |
| **Gmail Reply** | ![Gmail Auto-Reply](screenshots/2.png) |
| **General Chat** | ![General](screenshots/1.png) |

---

## 🚀 How to Run Locally (Docker)

> **Prerequisites:** Docker, `rclone` (for backups), `k6` (optional load testing). You'll need accounts/API keys for: MongoDB, Zoho Mail, OpenAI, Google OAuth, Stripe, Google Drive (via rclone).

1. **Clone the Repository**  
   ```bash  
   git clone https://github.com/pranauv1/BrowserAI.git
   cd BrowserAI
   ```
2. **Set Up Environment Variables**  
   ```bash  
   # Copy example and edit with your values  
   cp .env.example .env
   # then edit .env with your own values
   ```
  Also set `DB_HOST_MACHINE_IP` in `Server/app.py`, and configure the Zoho SMTP settings in the code for email features (password reset, etc.).
  
  For Google Drive backups, set `GOOGLE_APPLICATION_CREDENTIALS` to the path of your service account JSON file.

3. **Set Up MongoDB**
   
   Make sure authentication is enabled and matches the credentials in your `.env`.
   

4. **Set Up Zoho Mail (SMTP)**
   
   Configure SMTP settings in the code for email features (password reset, etc.).
   

5. **Build and Run Services**
   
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


6. **Chrome Extension**
   
   Open `chrome://extensions`, enable Developer mode, and load `./Extension` as an unpacked extension in Chrome `(chrome://extensions)`.
  
   Configure to point to your local API (e.g., update endpoints to http://localhost:5500), update `userAuth.js` and `apiReq.js` files.


9. **To Enable Backups (optional)**

   Install and configure rclone to auth with Google Drive: rclone config.


11. **Load Testing (optional)**

    Install k6: https://k6.io/docs/get-started/installation/.
  
    Run: 
    
    ```bash
    k6 run load-test.js
    #(targets the main server).
    ```

**Notes:** The services depend on each other, so make sure all of them are running. For a full production-style setup, run Nginx as a reverse proxy in front of them. After setup, test endpoints such as `/api/query`.

---

## ⚠️ Disclaimer

  This repository is for portfolio/demonstration purposes only.
  Live services (OpenAI, Stripe, Zoho, Google) require your own API keys.
  The original product is no longer operational; code is shared to showcase engineering capability.

Feel free to fork, study, or use as inspiration.

---
## License
 
Released under the [MIT License](LICENSE).
 
 
**Need something like this built?** I build AI-powered products, SaaS MVPs and browser extensions. Reach me via my [GitHub profile](https://github.com/pranauv1).
---
