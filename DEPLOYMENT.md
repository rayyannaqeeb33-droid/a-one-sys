# A-ONE SYSTEMS - Deployment Guide

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Build for production
npm run build

# 4. The static export will be in the `out/` directory
```

## Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy the `out/` folder to Netlify
```

## Environment Variables

Create `.env.local`:

```env
# Supabase (for backend features)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Optional: Contact form API
CONTACT_API_ENDPOINT=https://your-api.com/contact
```

## Performance Optimizations

- Images are unoptimized for static export
- For production with Next.js Image optimization, remove `output: 'export'` from `next.config.js`
- Enable Vercel Analytics for real-world performance data

## Customization Checklist

- [ ] Update team member information in `app/sections/Team.tsx`
- [ ] Update project details in `app/sections/Projects.tsx`
- [ ] Update contact information in `app/sections/Contact.tsx`
- [ ] Add real social links in `app/components/Footer.tsx`
- [ ] Configure contact form backend
- [ ] Add Google Analytics or similar
- [ ] Set up custom domain
- [ ] Configure SEO meta tags in `app/layout.tsx`
