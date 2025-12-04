# Production Deployment Guide

## ✅ Build Completed Successfully!

Your Next.js Contact Form is now ready for production deployment.

## 🚀 Local Production Testing

Test the production build locally:

```bash
npm start
```

This will start the production server at `http://localhost:3000`

## 📦 What's Included in Production Build

- ✅ Optimized JavaScript bundles
- ✅ Static page generation
- ✅ API routes ready for deployment
- ✅ All dependencies bundled
- ✅ TypeScript type checking passed
- ✅ ESLint validation passed

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to https://vercel.com
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js
   - Add environment variables (if using production email)
   - Click "Deploy"

3. **Environment Variables on Vercel:**
   - Go to Project Settings → Environment Variables
   - Add your SMTP credentials:
     - `SMTP_HOST`
     - `SMTP_PORT`
     - `SMTP_USER`
     - `SMTP_PASSWORD`
     - `CONTACT_EMAIL`

**Live in ~2 minutes!** ✨

---

### Option 2: Netlify

1. **Push to GitHub** (same as above)

2. **Deploy on Netlify:**
   - Go to https://netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Add environment variables

---

### Option 3: VPS/Cloud Server (DigitalOcean, AWS, etc.)

1. **Install Node.js on server:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Upload your project:**
   ```bash
   scp -r . user@your-server:/var/www/contact-form
   ```

3. **Install dependencies and build:**
   ```bash
   cd /var/www/contact-form
   npm install
   npm run build
   ```

4. **Use PM2 to keep it running:**
   ```bash
   npm install -g pm2
   pm2 start npm --name "contact-form" -- start
   pm2 save
   pm2 startup
   ```

5. **Setup Nginx as reverse proxy:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Setup SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

### Option 4: Docker Deployment

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app

   COPY package*.json ./
   RUN npm ci --only=production

   COPY . .
   RUN npm run build

   EXPOSE 3000

   CMD ["npm", "start"]
   ```

2. **Create .dockerignore:**
   ```
   node_modules
   .next
   .git
   ```

3. **Build and run:**
   ```bash
   docker build -t contact-form .
   docker run -p 3000:3000 contact-form
   ```

---

## 🔧 Production Configuration

### Email Setup (Important!)

By default, the app uses Ethereal Email (test mode). For production:

1. **Copy environment variables:**
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local`** and add your SMTP credentials

3. **Update `app/api/contact/route.ts`:**
   - Comment out lines 45-54 (test account)
   - Uncomment lines 57-66 (production transporter)

### Recommended SMTP Providers:
- **Gmail** - Free (App Password required)
- **SendGrid** - 100 emails/day free
- **Mailgun** - 5,000 emails/month free
- **Amazon SES** - Very cheap, reliable

---

## 📊 Performance & Optimization

Your build is already optimized with:
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Minification
- ✅ Image optimization ready
- ✅ Static page generation

### Additional Optimizations:

1. **Enable Gzip/Brotli compression** (if self-hosting)
2. **Use CDN** for static assets (Vercel does this automatically)
3. **Add caching headers** for better performance
4. **Monitor with Analytics** (Google Analytics, Vercel Analytics, etc.)

---

## 🔒 Security Checklist

- ✅ Rate limiting implemented (3 req/min)
- ✅ Input validation on client and server
- ✅ Email validation
- ✅ CORS protection (Next.js default)
- ⚠️ Consider adding CSRF protection for production
- ⚠️ Consider adding reCAPTCHA for spam prevention
- ⚠️ Keep environment variables secure (never commit `.env.local`)

---

## 📈 Monitoring & Maintenance

### Check Submitted Messages:
View `data/messages.json` to see all submissions

### Logs:
- **Vercel:** Check deployment logs in dashboard
- **VPS:** Use `pm2 logs contact-form`
- **Docker:** Use `docker logs container-id`

### Update Dependencies:
```bash
npm outdated
npm update
npm audit fix
```

---

## 🆘 Troubleshooting

### Build fails:
```bash
npm run clean
npm install
npm run build
```

### Port in use:
```bash
# Use different port
PORT=3001 npm start
```

### Email not sending:
- Check SMTP credentials in environment variables
- Verify email settings with provider
- Check spam folder
- View console logs for error messages

---

## 📞 Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build            # Build for production
npm start                # Start production server
npm run start:prod       # Start on port 3000

# Maintenance
npm run lint             # Check code quality
npm run clean            # Clean build files
npm run rebuild          # Clean and rebuild
```

---

## ✨ Your App is Ready!

Build completed successfully! 🎉

**Next Steps:**
1. Choose a deployment platform
2. Configure environment variables
3. Deploy and test
4. Share your contact form!

**Production Build Info:**
- Route: `/` → 124 KB (optimized)
- API: `/api/contact` → 0 KB (serverless)
- Total First Load: 87.2 KB (shared)

Good luck with your deployment! 🚀
