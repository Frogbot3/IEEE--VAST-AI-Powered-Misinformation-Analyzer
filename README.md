# IEEE VAST Hackathon Registration System

A polished event and registration portal for the **IEEE Hackathon Challenge** at **Vidya Academy of Science and Technology**. The featured track is **Artificial Intelligence for Social Impact** with the challenge **AI-Powered Misinformation Analyzer: Debugging Misunderstood News on Social Media**.

## Features

- **Event-first landing experience:** VAST branding, animated challenge hero, background, problem statement, objectives, and date/venue placeholders.
- **Responsive registration flow:** Two-step participant registration for personal and academic details with real-time validation.
- **Duplicate registration prevention:** Server-side checks for matching emails or TL numbers.
- **Sequential ID generation:** Safe retry logic creates unique IDs in the `IEEEVAST-XXXX` format.
- **Automated Resend emails:** Confirmation email includes registration ID, track, date status, and venue status.
- **Secure admin panel:** JWT cookie authentication with dashboard access protection.
- **Registrations table:** Live search, department/semester/status filters, approve/reject/delete actions, and participant profile modal.
- **Multi-format exports:** Download registrations as Excel, CSV, or PDF.

## Event Details

- **Organizer:** IEEE VAST, Vidya Academy of Science and Technology
- **Track:** Artificial Intelligence for Social Impact
- **Challenge:** AI-Powered Misinformation Analyzer
- **Subtitle:** Debugging Misunderstood News on Social Media
- **Date:** Stay tuned
- **Venue:** To be announced

## Getting Started

### 1. Environment Configuration

Create a `.env.local` file in the root directory and define the variables from `.env.example`.

```bash
cp .env.example .env.local
```

Required credentials:

- **MongoDB Atlas connection URL** (`MONGODB_URI`)
- **Resend email API key** (`RESEND_API_KEY`)
- **JWT signing token secret** (`JWT_SECRET`)
- **Admin credentials** (`ADMIN_EMAIL`, `ADMIN_PASSWORD`)

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Visit:

- **Registration page:** `http://localhost:3000`
- **Admin login:** `http://localhost:3000/admin/login`

## Code Structure

- `/src/app/` Next.js pages, layouts, and route handlers.
- `/src/app/api/` Registration, login, stats, and participant APIs.
- `/src/components/` Registration form, VAST logo, animated hero visual, backgrounds, and UI primitives.
- `/src/lib/` MongoDB, JWT, and Resend helpers.
- `/src/models/` MongoDB/Mongoose participant schema.
# IEEE--VAST-AI-Powered-Misinformation-Analyzer
# IEEE--VAST-AI-Powered-Misinformation-Analyzer
# IEEE--VAST-AI-Powered-Misinformation-Analyzer-2
# IEEE--VAST-AI-Powered-Misinformation-Analyzer
