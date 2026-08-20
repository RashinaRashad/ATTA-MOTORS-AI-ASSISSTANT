# ATTA Motors — AI Assistant 🚗🤖

A next-generation used car dealership chatbot that connects customers directly to the ATTA Motors sales team via intelligent AI conversations. Built with the Aggressive Garage / Metallic 3D aesthetic.

## Tech Stack
* **Framework:** Next.js 15 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS (Custom 3D Metallic theme)
* **Database:** Supabase (PostgreSQL) + Prisma ORM
* **AI Engine:** OpenAI API (gpt-4o-mini)
* **Email Notifications:** Resend
* **Monitoring:** Sentry

## Features
* **Intelligent Conversation:** Understands natural language queries about car inventory.
* **Contextual Memory:** Sessions are automatically saved without requiring user login.
* **Rich UI Elements:** AI can render 3D `CarCard` and `CarCarousel` components directly inside the chat flow.
* **Lead Generation:** Automatically detects when a user shares their contact info (name/email) and dispatches an HTML email to the sales team via Resend.
* **Non-destructive Database:** Safely shares a Supabase database with other projects by prefixing tables with `atta_`.

## Local Development

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Environment Variables
Create a \`.env\` file in the root directory:
\`\`\`env
# Supabase PostgreSQL Database (Transaction connection string)
DATABASE_URL="postgresql://postgres.[PROJECT]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"

# OpenAI
OPENAI_API_KEY="sk-..."

# Resend Emails
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="notifications@attamotors.com"
RESEND_TO_EMAIL="sales@attamotors.com"

# Sentry
NEXT_PUBLIC_SENTRY_DSN="https://..."
\`\`\`

### 3. Database Sync
\`\`\`bash
npx prisma generate
npx prisma db execute --file create_tables.sql --schema prisma/schema.prisma
npx tsx prisma/seed.ts
\`\`\`

### 4. Run the App
\`\`\`bash
npm run dev
\`\`\`
Visit \`http://localhost:3000\` to see the landing page.

## Project Structure
* \`app/\` - Next.js routes (Landing page, Chat page, API endpoints)
* \`components/\` - Reusable React components (UI, Chat bubbles, Car cards)
* \`hooks/\` - Custom React hooks (\`useChat\`, \`useSession\`)
* \`lib/\` - Singletons and utilities (Prisma client, OpenAI, Resend, Swagger)
* \`prisma/\` - Database schema and seed script

---
*Designed & Developed for ATTA Motors.*
