# CopyForge - AI Marketing Copy Generator

**AI-powered marketing copy that converts.** Generate landing pages, emails, ads, and social posts using proven copywriting frameworks. In seconds, not hours.

## Revenue Target: $1,000/month

**Pricing:** Free (10/mo) | Pro $19/mo (200/mo) | Agency $49/mo (unlimited)

**Path to $1,000:** ~53 Pro users OR ~21 Agency users OR any combination.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Auth:** NextAuth.js (credentials + Google OAuth)
- **Database:** PostgreSQL + Prisma ORM
- **Payments:** Stripe (subscriptions + checkout)
- **AI:** OpenAI API (gpt-4o-mini)
- **Deployment:** Vercel-ready

## Features

- 12+ copy templates (landing pages, emails, ads, social, SEO, etc.)
- Proven copywriting frameworks (AIDA, PAS, BAB)
- Usage-based billing with monthly resets
- Generation history and copy management
- Mobile-responsive dashboard
- Full Stripe subscription management

## Quick Deploy to Vercel

1. Push to GitHub
2. Import to Vercel
3. Set environment variables (see `.env.example`)
4. Deploy

### Required Environment Variables

```
DATABASE_URL=postgresql://...
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32
OPENAI_API_KEY=sk-...
STRIPE_SECRET_KEY=sk_...
STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_AGENCY_PRICE_ID=price_...
```

### Stripe Setup

1. Create products in Stripe Dashboard:
   - **Pro Plan:** $19/month recurring
   - **Agency Plan:** $49/month recurring
2. Copy the Price IDs to env variables
3. Set up webhook endpoint: `https://your-domain.com/api/stripe/webhook`
4. Listen for events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

### Database Setup

```bash
npx prisma generate
npx prisma db push
```

## Local Development

```bash
npm install
cp .env.example .env  # fill in your values
npx prisma generate
npx prisma db push
npm run dev
```

## Launch Playbook (Path to $1,000)

### Week 1: Foundation
- Deploy to Vercel
- Set up Stripe products and webhooks
- Set up PostgreSQL (Neon/Supabase free tier)
- Test full signup, generate, and upgrade flow

### Week 2: Direct Sales
- Find 50 people on Reddit/Twitter who need marketing copy
- Send personalized outreach
- Offer 50% off first month for early adopters
- Target: 10 paying users

### Week 3-4: Amplification
- Post on Indie Hackers
- Submit to Product Hunt
- Post in relevant subreddits
- Run $100-200 in targeted ads
- Target: 25 paying users

### Week 5-8: Growth
- Start SEO content
- Build email list from free users
- Email nurture sequence
- Ask for referrals and testimonials
- Target: 50+ paying users = $1,000+ MRR

## License

MIT
