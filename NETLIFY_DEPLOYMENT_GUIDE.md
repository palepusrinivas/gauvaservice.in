# 🚀 GAUVA Landing Page - Netlify Deployment Guide

## ✅ Pre-Deployment Checklist

- [x] TypeScript compilation successful
- [x] Build process working (`npm run build`)
- [x] All assets properly referenced
- [x] `netlify.toml` configured
- [x] `_redirects` file in place
- [x] Production build tested

---

## 🎯 Deployment Methods

### Method 1: Drag & Drop (Fastest - Recommended for First Deployment)

**Best for:** Quick testing and initial deployment

1. **Build the project:**
   ```bash
   cd project
   npm run build
   ```

2. **Deploy:**
   - Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the `dist` folder from your project
   - Wait for deployment to complete
   - Your site is live! 🎉

**Note:** This creates a temporary site. For permanent deployment, use Method 2 or 3.

---

### Method 2: Git Integration (Recommended for Production)

**Best for:** Continuous deployment, version control, team collaboration

#### Step 1: Push to GitHub/GitLab/Bitbucket

1. **Initialize Git (if not already done):**
   ```bash
   cd project
   git init
   git add .
   git commit -m "Initial commit - GAUVA landing page"
   ```

2. **Create a repository on GitHub:**
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it (e.g., `gauva-landing-page`)
   - Don't initialize with README
   - Click "Create repository"

3. **Push your code:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/gauva-landing-page.git
   git branch -M main
   git push -u origin main
   ```

#### Step 2: Connect to Netlify

1. **Go to Netlify:**
   - Visit [https://app.netlify.com](https://app.netlify.com)
   - Sign up/Login (you can use GitHub to sign in)

2. **Add new site:**
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider (GitHub/GitLab/Bitbucket)
   - Authorize Netlify to access your repositories
   - Select your `gauva-landing-page` repository

3. **Configure build settings:**
   - **Base directory:** `project` (if deploying from root) or leave empty
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 (or latest LTS)

4. **Deploy:**
   - Click "Deploy site"
   - Wait for build to complete (usually 2-3 minutes)
   - Your site will be live at `https://your-site-name.netlify.app`

#### Step 3: Configure Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions

---

### Method 3: Netlify CLI (For Developers)

**Best for:** Command-line deployment, CI/CD integration

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```
   (This will open a browser for authentication)

3. **Initialize Netlify in your project:**
   ```bash
   cd project
   netlify init
   ```
   - Choose "Create & configure a new site"
   - Enter a site name (or leave blank for auto-generated)
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Deploy to production:**
   ```bash
   npm run build
   netlify deploy --prod
   ```

5. **For continuous deployment:**
   - Link to Git repository: `netlify init` (if not already done)
   - Future pushes to main branch will auto-deploy

---

## 📋 Build Settings Summary

| Setting | Value |
|---------|-------|
| **Base directory** | `project` (or empty if deploying from root) |
| **Build command** | `npm run build` |
| **Publish directory** | `dist` |
| **Node version** | 18 (or latest LTS) |
| **NPM flags** | `--legacy-peer-deps` (if needed) |

---

## ✅ Post-Deployment Verification

After deployment, verify these:

### 1. Homepage
- [ ] Homepage loads correctly
- [ ] Hero section displays
- [ ] Videos play correctly
- [ ] Images load properly

### 2. Navigation
- [ ] All navigation links work
- [ ] Mobile menu functions
- [ ] Hash-based navigation works (smooth scrolling)
- [ ] All routes accessible:
  - `/` - Home
  - `/about` - About page
  - `/rider-app` - Rider page
  - `/driver-app` - Driver page
  - `/contact` - Contact page
  - `/privacy-policy` - Privacy Policy
  - `/terms` - Terms & Conditions

### 3. Features
- [ ] Chatbot works
- [ ] Forms submit correctly
- [ ] All videos play
- [ ] Carousel functions
- [ ] Animations work

### 4. Mobile Responsiveness
- [ ] Mobile menu opens/closes
- [ ] All sections responsive
- [ ] Touch interactions work
- [ ] Forms are mobile-friendly

### 5. Performance
- [ ] Page loads quickly
- [ ] Images lazy load
- [ ] Videos optimized
- [ ] No console errors

### 6. SEO
- [ ] Meta tags present
- [ ] Open Graph tags work
- [ ] Sitemap accessible
- [ ] Robots.txt configured

---

## 🔧 Troubleshooting

### Build Fails

**Issue:** Build command fails
**Solution:**
- Check Node version (should be 18+)
- Verify `package.json` has all dependencies
- Check build logs in Netlify dashboard
- Try adding `NPM_FLAGS = "--legacy-peer-deps"` in environment variables

### Routes Return 404

**Issue:** Direct URL access returns 404
**Solution:**
- Verify `_redirects` file exists in `public/` folder
- Check `netlify.toml` has redirect rules
- Ensure redirect rule: `/* /index.html 200`

### Assets Not Loading

**Issue:** Images/videos don't load
**Solution:**
- Verify assets are in `public/assest/` folder
- Check asset paths use correct URL encoding
- Ensure build includes all assets
- Check browser console for 404 errors

### Performance Issues

**Issue:** Site loads slowly
**Solution:**
- Enable Netlify's image optimization
- Check bundle sizes (should be optimized)
- Verify lazy loading is working
- Use Netlify's CDN (automatic)

---

## 📊 Netlify Configuration Files

### `netlify.toml` (Already Configured)

```toml
[build]
  command = "npm run build"
  publish = "dist"
  node_version = "18"

[build.environment]
  NODE_VERSION = "18"
  NPM_FLAGS = "--legacy-peer-deps"

# SPA routing
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# Security headers
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"

# Cache headers for assets
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### `public/_redirects` (Already Configured)

```
/*    /index.html   200
```

---

## 🚀 Quick Deploy Commands

### One-time deployment:
```bash
cd project
npm run build
# Then drag dist folder to Netlify
```

### With Netlify CLI:
```bash
cd project
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## 📝 Environment Variables (If Needed)

If you need environment variables:

1. Go to Site settings → Environment variables
2. Add variables:
   - `NODE_VERSION` = `18`
   - `NPM_FLAGS` = `--legacy-peer-deps`
   - Any API keys or secrets

---

## 🎉 Success!

Once deployed, your site will be available at:
- **Netlify URL:** `https://your-site-name.netlify.app`
- **Custom Domain:** `https://yourdomain.com` (if configured)

---

## 📞 Support

- **Netlify Docs:** [https://docs.netlify.com](https://docs.netlify.com)
- **Netlify Status:** [https://www.netlifystatus.com](https://www.netlifystatus.com)
- **Netlify Community:** [https://community.netlify.com](https://community.netlify.com)

---

**Ready to deploy? Choose a method above and get your site live in minutes! 🚀**

