# Deployment Guide - CARE & BAIT AI Prompting Guide

This static HTML site is optimized for deployment to Netlify, Vercel, GitHub Pages, or any static hosting provider.

## Quick Deploy Options

### Option 1: Netlify (Recommended - Easiest)

#### Method A: Drag & Drop (30 seconds)
1. Go to [https://app.netlify.com](https://app.netlify.com)
2. Drag the entire project folder onto the deploy zone
3. Done! Your site is live at a unique URL

#### Method B: Git-Based Deploy (Continuous Deployment)
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect repository to Netlify
3. Netlify auto-deploys on every push

**Netlify Configuration:**
- No build command needed (pure static HTML)
- Publish directory: `.` (root)
- See `netlify.toml` for custom headers and cache settings

### Option 2: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd /path/to/project
vercel

# Follow prompts - site will be live in ~30 seconds
```

### Option 3: GitHub Pages

1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch (usually `main`)
4. Select folder: `/` (root)
5. Click Save
6. Site live at: `https://username.github.io/repo-name`

### Option 4: Any Static Host

Upload these files to your web server:
- All `.html` files
- `/css/` directory
- `/js/` directory
- `/pages/` directory
- `/assets/` directory (if you have visual assets)
- `/_includes/` directory (for components)

## Project Structure

```
/
├── index.html              # Homepage
├── netlify.toml            # Netlify configuration
├── _includes/              # Reusable components
│   ├── header.html         # Site header
│   ├── navigation.html     # Sidebar navigation
│   └── footer.html         # Site footer
├── css/                    # Stylesheets
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── ...
├── js/                     # JavaScript
│   ├── storage.js
│   ├── navigation.js
│   ├── components.js       # Component loader
│   └── ...
├── pages/                  # Content pages
│   ├── care-framework.html
│   ├── wasp-framework.html
│   ├── bait-checklist.html
│   └── ...
└── assets/                 # Images, SVGs (optional)
```

## Reusable Components

This site uses a simple component system for easier maintenance:

### Components Available
- **header.html** - Site header with logo and search
- **navigation.html** - Sidebar navigation menu
- **footer.html** - Site footer with links

### How Components Work

Components are loaded via `js/components.js` on page load:

```javascript
// In your page's JavaScript
document.addEventListener('DOMContentLoaded', async () => {
  // Load all components
  await Components.loadAll();

  // Then initialize other features
  Storage.init();
  Progress.update();
});
```

### Using Components in New Pages

1. Create your HTML with these containers:
```html
<div class="site-wrapper">
  <!-- Header loads here automatically -->

  <div class="main-layout">
    <!-- Navigation loads here automatically -->

    <main class="main-content" id="main-content">
      <!-- Your content here -->
    </main>
  </div>

  <!-- Footer loads here automatically -->
</div>
```

2. Load component script:
```html
<script src="../js/components.js"></script>
<script>
  document.addEventListener('DOMContentLoaded', async () => {
    await Components.loadAll();
    // Your other initialization...
  });
</script>
```

## Environment Configuration

### Development
```bash
# Start local server
python3 -m http.server 8000

# Or with Node.js
npx serve .

# Open browser
open http://localhost:8000
```

### Production

**Environment Variables (if needed):**
- None required - this is a static site with no backend

**Custom Domain on Netlify:**
1. Go to Site Settings → Domain Management
2. Add your custom domain
3. Update DNS records (Netlify provides instructions)
4. SSL automatically provisioned

## Performance Optimization

Already configured in `netlify.toml`:

- **HTML caching:** 1 hour (updates reflected quickly)
- **CSS/JS caching:** 1 year (with immutable flag)
- **Security headers:** XSS protection, frame options, etc.
- **Compression:** Automatic on Netlify/Vercel

## Browser Support

Tested and supported:
- Chrome (last 2 versions)
- Safari (last 2 versions)
- Firefox (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 13+)
- Chrome Mobile (Android 8+)

## No Build Process Required

This site intentionally has:
- ✅ No npm dependencies
- ✅ No build step
- ✅ No transpilation
- ✅ No bundling
- ✅ Pure vanilla HTML/CSS/JavaScript

**Benefits:**
- Deploy in seconds
- Easy to edit
- Fast page loads
- No maintenance overhead
- Works on any host

## Troubleshooting

### Components not loading
- Check that `_includes/` directory is deployed
- Verify `js/components.js` is loaded before calling `Components.loadAll()`
- Check browser console for fetch errors

### Navigation links broken
- Ensure relative paths are correct (`../` for pages directory)
- Check that all linked pages exist

### CSS not loading
- Verify `/css/` directory is deployed
- Check file paths in `<link>` tags
- Clear browser cache

### Progress tracking not working
- Check that `Storage.js` is loaded
- Verify localStorage is enabled in browser
- Check that `Storage.markVisited()` is called at page bottom

## Post-Deployment Checklist

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Search functionality works
- [ ] Copy-to-clipboard buttons work
- [ ] Mobile menu functions
- [ ] Progress bar updates
- [ ] All 10 pages accessible
- [ ] Footer links work
- [ ] External links open in new tab
- [ ] No console errors
- [ ] SSL certificate active (HTTPS)
- [ ] Custom domain configured (if applicable)

## Updating Content

### To update components (header/nav/footer):
1. Edit files in `_includes/` directory
2. Changes apply to all pages automatically
3. Deploy/push to update

### To add a new page:
1. Copy existing page as template
2. Update content in `<main>` section
3. Components load automatically
4. Add link to navigation in `_includes/navigation.html`
5. Update progress tracking if needed (`storage.js`)

## Rollback

If deployment has issues:

**Netlify:**
- Go to Deploys tab
- Click on previous successful deploy
- Click "Publish deploy"

**Vercel:**
- Go to Deployments
- Click on previous deployment
- Click "Promote to Production"

**GitHub Pages:**
- Revert commit in Git
- Push to trigger redeploy

## Support

For deployment issues:
- Netlify: https://docs.netlify.com
- Vercel: https://vercel.com/docs
- GitHub Pages: https://docs.github.com/pages

For site-specific issues:
- Check browser console for errors
- Verify all files deployed correctly
- Test locally first with Python server

## Version History

- **v1.1** (November 2025) - Added CARE framework as primary, Netlify optimization, reusable components
- **v1.0** (October 2025) - Initial release with WASP framework
