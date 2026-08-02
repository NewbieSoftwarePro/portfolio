# Personal Portfolio Site

A full-stack personal portfolio built as the Week 1 practical task for the **Dafi Labs x EmpRadar.ai MERN Stack Internship**. Beyond the usual static portfolio page, this includes a working Contact form backed by a real database, admin authentication, and production-grade abuse protection.

**Live:** [portfolio-coral-mu-knoz203nop.vercel.app](https://portfolio-coral-mu-knoz203nop.vercel.app/)

---

## Features

- **Portfolio pages** — About, skills, projects, and experience sections
- **Contact Us form** — submissions are written to a live database, not just emailed and forgotten
- **Database layer** — Supabase (PostgreSQL) with Prisma as the ORM
- **Email notifications** — Resend integration sends an alert on every new contact form submission
- **Admin dashboard** — view and manage contact submissions, gated behind authentication
- **Authentication** — Supabase Auth protects the admin login and dashboard routes
- **Spam protection** — Google reCAPTCHA v3 on the contact form to filter bot submissions before they hit the database
- **Rate limiting** — IP-based rate limiting on the login route to prevent brute-force attempts

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| Database | Supabase (PostgreSQL) |
| ORM | Prisma |
| Auth | Supabase Auth |
| Email | Resend |
| Bot protection | Google reCAPTCHA v3 |
| Deployment | Vercel |
| Version control | GitHub |

## Project Structure

```
portfolio/
├── app/                  # Next.js app router pages
│   ├── admin/            # Admin dashboard (auth-protected)
│   ├── api/               # API routes (contact form, auth, rate limiting)
│   └── (public)/           # Public-facing portfolio pages
├── lib/                  # Supabase client, Prisma client, helper functions
├── prisma/               # Prisma schema and migrations
├── components/           # Reusable UI components
├── public/                # Static assets
└── .env.local             # Environment variables (not committed)
```

*(Adjust this to match your actual folder layout before publishing — this reflects the standard structure for the stack described above.)*

## Environment Variables

This project requires the following environment variables (create a `.env.local` file, do not commit it):

```
DATABASE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=
```

## Getting Started

```bash
# Clone the repo
git clone https://github.com/NewbieSoftwarePro/<repo-name>.git
cd <repo-name>

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# fill in the values above

# Run Prisma migrations
npx prisma migrate dev

# Start the dev server
npm run dev
```

Visit `http://localhost:3000` to view it locally.

## Security Notes

- Login attempts are rate-limited by IP to prevent brute-force attacks on the admin route
- Contact form submissions are verified with reCAPTCHA v3 before being written to the database
- Admin routes are protected by Supabase Auth session checks

## Author

**Wajiha Aslam**
- GitHub: [@NewbieSoftwarePro](https://github.com/NewbieSoftwarePro)
- LinkedIn: [linkedin.com/in/wajihaaslam](https://linkedin.com/in/wajihaaslam)

Built as part of the MERN Stack Internship at Dafi Labs x EmpRadar.ai.
