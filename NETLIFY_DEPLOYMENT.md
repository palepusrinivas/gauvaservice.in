# Netlify Deployment Guide for GAUVA Website

## 🚀 Quick Deploy Options

### Option 1: Deploy via Netlify UI (Recommended for Beginners)

1. **Build the project locally:**
   ```bash
   cd project
   npm run build
   ```

2. **Go to Netlify:**
   - Visit [https://app.netlify.com](https://app.netlify.com)
   - Sign up or log in

3. **Deploy manually:**
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `dist` folder
   - Your site will be live in seconds!

### Option 2: Deploy via Git (Recommended for Continuous Deployment)

1. **Push your code to GitHub/GitLab/Bitbucket:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - GAUVA website"
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider
   - Select your repository

3. **Configure build settings:**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 (or latest LTS)

4. **Deploy:**
   - Click "Deploy site"
   - Netlify will automatically build and deploy

### Option 3: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Initialize and deploy:**
   ```bash
   cd project
   netlify init
   ```
   - Follow the prompts
   - Select "Create & configure a new site"
   - Choose your team
   - Set build command: `npm run build`
   - Set publish directory: `dist`

4. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

## 📋 Build Settings

When setting up in Netlify UI, use these settings:

- **Base directory:** `project` (if deploying from root) or leave empty
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 18 (or latest LTS)

## 🔧 Configuration Files

The following files are already configured:

1. **`netlify.toml`** - Netlify configuration with:
   - Build settings
   - Redirect rules for SPA routing
   - Security headers
   - Cache headers for performance

2. **`public/_redirects`** - SPA redirect rule (copied to dist during build)

## ✅ Post-Deployment Checklist

After deployment, verify:

- [ ] Homepage loads correctly
- [ ] All routes work (`/about`, `/rider-app`, etc.)
- [ ] Images load properly
- [ ] Videos play correctly
- [ ] Mobile menu works
- [ ] All links are functional
- [ ] SEO meta tags are present (check with browser dev tools)
- [ ] HTTPS is enabled (Netlify enables this automatically)

## 🌐 Custom Domain Setup

1. Go to your site settings in Netlify
2. Click "Domain settings"
3. Click "Add custom domain"
4. Enter your domain name
5. Follow DNS configuration instructions

## 📊 Performance Monitoring

Netlify provides:
- Build logs
- Deploy previews
- Analytics (if enabled)
- Form handling (if needed)
- Serverless functions (if needed)

## 🔄 Continuous Deployment

Once connected to Git:
- Every push to `main` branch = Production deploy
- Pull requests = Deploy previews
- Automatic builds on every commit

## 🆘 Troubleshooting

### Build Fails
- Check Node version (should be 18+)
- Verify `package.json` has correct scripts
- Check build logs in Netlify dashboard

### Routes Not Working
- Verify `_redirects` file is in `public/` folder
- Check `netlify.toml` has redirect rules
- Ensure all routes return 200 status

### Assets Not Loading
- Check file paths (should be relative)
- Verify assets are in `public/assest/` folder
- Check browser console for 404 errors

## 📝 Environment Variables (If Needed)

If you need environment variables:
1. Go to Site settings → Environment variables
2. Add variables (e.g., API keys)
3. Access in code: `import.meta.env.VITE_YOUR_VAR`

## 🎉 Success!

Once deployed, your site will be available at:
- `https://your-site-name.netlify.app`
- Or your custom domain

Your GAUVA website is now live! 🚀

