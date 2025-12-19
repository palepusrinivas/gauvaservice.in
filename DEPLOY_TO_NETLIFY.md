# 🚀 Deploy GAUVA Landing Page to Netlify

## Quick Deployment Guide

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Prepare Your Repository**
   - Push your code to GitHub, GitLab, or Bitbucket
   - Ensure all files are committed

2. **Connect to Netlify**
   - Go to [netlify.com](https://www.netlify.com)
   - Sign up or log in
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider and select your repository

3. **Configure Build Settings**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 (or latest LTS)
   - Click "Deploy site"

4. **Verify Deployment**
   - Netlify will automatically build and deploy
   - Your site will be live at `https://your-site-name.netlify.app`
   - Check the deploy logs for any errors

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize Site**
   ```bash
   cd project
   netlify init
   ```
   - Follow the prompts to link your site
   - Select "Create & configure a new site"
   - Choose your team
   - Site name: (press Enter for random name or enter custom name)

4. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Option 3: Drag & Drop Deployment

1. **Build the Project**
   ```bash
   cd project
   npm run build
   ```

2. **Deploy**
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the `dist` folder
   - Your site will be live instantly!

## Configuration Files

### ✅ Already Configured

- **`netlify.toml`** - Netlify configuration with:
  - Build settings
  - SPA redirects
  - Security headers
  - Cache headers for assets

- **`public/_redirects`** - SPA routing support

### Build Settings

```toml
[build]
  command = "npm run build"
  publish = "dist"
  node_version = "18"
```

## Post-Deployment

### 1. Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions
4. Netlify will provide SSL certificate automatically

### 2. Environment Variables (If Needed)

If you need environment variables:
1. Go to Site settings → Environment variables
2. Add your variables
3. Redeploy the site

### 3. Continuous Deployment

- Netlify automatically deploys on every push to your main branch
- Preview deployments are created for pull requests
- You can configure branch-specific settings in `netlify.toml`

## Troubleshooting

### Build Fails

1. **Check Node Version**
   - Ensure Node 18+ is used
   - Update `netlify.toml` if needed

2. **Check Build Logs**
   - Go to Deploys → Click on failed deploy
   - Review error messages
   - Common issues:
     - Missing dependencies
     - Build command errors
     - Path issues

3. **Local Build Test**
   ```bash
   npm run build
   ```
   - If local build fails, fix issues before deploying

### Routing Issues

- Ensure `_redirects` file is in `public/` folder
- Verify `netlify.toml` has SPA redirect rule
- Check that all routes work correctly

### Asset Loading Issues

- Verify all assets are in `public/assest/` folder
- Check asset paths in components
- Ensure case-sensitive paths match

## Performance Optimization

The site is already optimized with:
- ✅ Code splitting
- ✅ Asset optimization
- ✅ Lazy loading
- ✅ Cache headers
- ✅ Minification

## Security

Security headers are configured in `netlify.toml`:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy
- Permissions-Policy

## Support

For Netlify-specific issues:
- [Netlify Documentation](https://docs.netlify.com)
- [Netlify Community](https://answers.netlify.com)
- [Netlify Status](https://www.netlitystatus.com)

---

**Ready to deploy?** Choose one of the methods above and your site will be live in minutes! 🎉
