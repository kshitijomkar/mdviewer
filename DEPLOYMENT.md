# 🚀 Deployment Guide

## Quick Start

Your production-ready markdown editor is complete! Here's how to deploy it.

## Option 1: Vercel (Recommended - Easiest)

1. **Install Vercel CLI** (if not already installed)
```bash
npm i -g vercel
```

2. **Deploy**
```bash
cd markdown-editor
vercel
```

3. **Follow prompts** and your app will be live in seconds!

**Vercel will automatically:**
- Build your Next.js app
- Optimize assets
- Deploy to their global CDN
- Provide HTTPS by default
- Enable automatic deployments on git push

## Option 2: Netlify

1. **Install Netlify CLI**
```bash
npm i -g netlify-cli
```

2. **Build and deploy**
```bash
cd markdown-editor
npm run build
netlify deploy --prod
```

## Option 3: Docker

1. **Build image**
```bash
cd markdown-editor
docker build -t markdown-editor .
```

2. **Run container**
```bash
docker run -p 3000:3000 markdown-editor
```

3. **Or use Docker Compose**
```bash
docker-compose up -d
```

## Option 4: Traditional Server (VPS/EC2)

### Prerequisites
- Node.js 18+ installed
- PM2 for process management

### Steps

1. **Install dependencies**
```bash
cd markdown-editor
npm install
# or
yarn install
```

2. **Build for production**
```bash
npm run build
```

3. **Install PM2**
```bash
npm install -g pm2
```

4. **Start with PM2**
```bash
pm2 start npm --name "markdown-editor" -- start
pm2 save
pm2 startup
```

5. **Setup Nginx reverse proxy**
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

6. **Enable HTTPS with Let's Encrypt**
```bash
sudo certbot --nginx -d your-domain.com
```

## Environment Variables

No environment variables are required for basic operation! The app works completely client-side.

## Performance Tips

1. **Enable Compression**: Most hosting providers enable this by default
2. **CDN**: Use a CDN for static assets (Vercel/Netlify do this automatically)
3. **Caching**: Configure proper cache headers (done in next.config.js)

## Monitoring (Optional)

### Add Error Tracking
```bash
npm install @sentry/nextjs
```

### Add Analytics (Privacy-focused)
```bash
npm install @vercel/analytics
```

## Post-Deployment Checklist

- [ ] Test all features on production URL
- [ ] Run Lighthouse audit (target: 95+ scores)
- [ ] Test on mobile devices
- [ ] Verify dark/light mode works
- [ ] Test export functions (MD, HTML, PDF)
- [ ] Check browser console for errors
- [ ] Test drag-and-drop images
- [ ] Verify auto-save works

## Troubleshooting

### Build fails
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### Port already in use
```bash
# Change port in package.json or use:
PORT=3001 npm start
```

### Out of memory during build
```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

## Support

If you encounter issues:
1. Check the logs for errors
2. Verify Node.js version (18+)
3. Ensure all dependencies installed correctly
4. Try building locally first

---

**🎉 Your markdown editor is production-ready!**

Built with Next.js 14, React 18, and modern web standards.
