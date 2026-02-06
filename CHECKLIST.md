# ✅ Pre-Deployment Checklist

## 🔧 1. Setup Contact Form (MUST DO)

- [ ] Visit https://formspree.io
- [ ] Create an account
- [ ] Create a new form with your email
- [ ] Copy the form ID (e.g., `xyzpqwer`)
- [ ] Update `index.html` line 220:
  ```html
  action="https://formspree.io/f/YOUR_FORM_ID"
  ```

## 📧 2. Update Contact Information

- [ ] Email address is correct (currently: `acharyarajan063@gmail.com`)
- [ ] Phone number updated (currently: `+45 1234 5678`)
- [ ] Location updated (currently: `Copenhagen, Denmark`)

## 🖼️ 3. Check Images

- [ ] Profile image exists in `image/` folder
- [ ] Image displays properly locally
- [ ] Image name matches HTML: `image/IMG_0562.JPG`

## 🔗 4. Verify Social Links

- [ ] GitHub link works: https://github.com/acharyarajan063/Apps-De
- [ ] LinkedIn link works: https://www.linkedin.com/in/rajan-acharaya-0a9424211/
- [ ] Facebook link works: https://www.facebook.com/profile.php?id=61574837300691
- [ ] Email link opens mail client: `acharyarajan063@gmail.com`

## 🎨 5. Customize Content (Optional)

- [ ] Update your name (if not Rajan)
- [ ] Update professional title/bio
- [ ] Update skills list
- [ ] Update projects
- [ ] Update theme colors (in style.css)

## 📱 6. Test Locally

Open `index.html` in browser and test:
- [ ] All sections visible
- [ ] Dark mode toggle works
- [ ] Navigation links scroll smoothly
- [ ] Buttons are clickable
- [ ] Contact form appears
- [ ] Mobile view looks good (test on phone or use F12 developer tools)
- [ ] No console errors (Press F12 to check)

## 👤 7. Test Contact Form

- [ ] Fill out form with valid data
- [ ] Check form submission works
- [ ] Verify email received at your account
- [ ] Check spam folder if not received

## 📦 8. Files Ready for Upload

Ensure all these files are in your `profile/` folder:

```
profile/
├── index.html              ✅
├── style.css              ✅
├── script.js              ✅
├── package.json           ✅
├── netlify.toml           ✅
├── vercel.json            ✅
├── .gitignore             ✅
├── README.md              ✅
├── DEPLOYMENT.md          ✅
├── CHECKLIST.md           ✅ (this file)
└── image/
    └── IMG_0562.JPG       ✅ (your image)
```

## 🚀 9. Choose Hosting & Deploy

Pick ONE platform:

### Netlify (Easiest)
- [ ] Visit https://www.netlify.com
- [ ] Sign up
- [ ] Drag & drop `profile` folder
- [ ] Done! You get a free URL

### Vercel
- [ ] Visit https://www.vercel.com
- [ ] Sign up with GitHub
- [ ] Import your repository
- [ ] Deploy

### GitHub Pages
- [ ] Create repository: `username.github.io`
- [ ] Upload files
- [ ] Enable Pages in Settings
- [ ] Site is live at: `https://username.github.io`

### Firebase
- [ ] Visit https://firebase.google.com
- [ ] Create project
- [ ] Install Firebase CLI
- [ ] Run `firebase deploy`

## 🎯 10. After Deployment

- [ ] Visit your live URL
- [ ] Test all functionality
- [ ] Test contact form sends email
- [ ] Test on mobile device
- [ ] Share with recruiters
- [ ] Add to LinkedIn profile

## ✨ Bonus: Optimize Further

- [ ] Compress images (TinyPNG)
- [ ] Add Google Analytics (optional)
- [ ] Add sitemap.xml
- [ ] Add robots.txt
- [ ] Submit to search engines
- [ ] Get SSL certificate (most platforms provide free)

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Images not showing | Check `image/` folder exists, verify image filename |
| Form not sending | Verify Formspree form ID, check spam folder |
| Dark mode not working | Check script.js is linked, clear cache |
| Site looks broken | Open in incognito mode, clear browser cache |
| Colors not showing | Verify style.css is linked, check CSS syntax |

## 📞 Support Links

- **Netlify Docs**: https://docs.netlify.com
- **Vercel Docs**: https://vercel.com/docs
- **GitHub Pages**: https://pages.github.com
- **Formspree Help**: https://formspree.io/help
- **Firebase Docs**: https://firebase.google.com/docs/hosting

---

## 🎉 Status: READY FOR DEPLOYMENT

All files are configured and ready to upload to any free hosting platform!

**Estimated time to go live: 5-10 minutes** ⏱️

---

**Questions?** See:
- README.md - Features and customization
- DEPLOYMENT.md - Detailed deployment guide
- index.html - Code structure
