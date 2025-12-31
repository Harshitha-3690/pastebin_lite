# Pastebin Lite

A minimal, professional pastebin clone built with Next.js App Router and MySQL. Create pastes with optional TTL (time-to-live) and view limits, and view them via shareable URLs.

## Features

- **Create pastes:** Submit text or code with optional TTL and max views.
- **View enforcement:** Auto-expiry by TTL and decreasing view count.
- **Clean UI:** Create form, viewer page, and global navbar.
- **Secure DB access:** MySQL with a dedicated least-privilege user.

---

## Tech stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS
- **Backend:** Next.js route handlers
- **Database:** MySQL (mysql2)
- **Tooling:** Node.js, npm

---

## Quick start

1. **Clone repo**
   ```bash
   git clone https://github.com/Harshitha-3690/pastebin-lite.git
   cd pastebin-lite

   ## Repository structure

- **app/**
  - **page.tsx:** Homepage
  - **layout.tsx:** Global layout and navbar
  - **create/page.tsx:** Paste creation form
  - **paste/[id]/page.tsx:** Paste viewer
  - **api/create/route.ts:** Create paste API
  - **api/get/[id]/route.ts:** Get paste API
- **lib/db.ts:** MySQL connection (mysql2)
- **public/**: Static assets (screenshots, logos)
- **.env.local:** Environment variables (not committed)