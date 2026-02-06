# 🚀 Deployment Guide - Rajan's Portfolio

## Quick Start (Choose One Platform)

### ⭐ OPTION 1: Netlify (Recommended - Easiest)

**Step 1:** Visit https://www.netlify.com and sign up

**Step 2:** Click **"Add new site"** → **"Deploy manually"**

**Step 3:** Drag and drop your entire `profile` folder into the upload area

**Step 4:** Your site is live! You'll get a free URL like:
```
your-site-name.netlify.app
```

**Step 5:** (Optional) Connect custom domain:
- Go to Site Settings → Domain Management
- Add your custom domain

---

### 🔵 OPTION 2: Vercel (Very Easy)

**Step 1:** Visit https://www.vercel.com and sign up with GitHub

**Step 2:** Click **"New Project"** 

**Step 3:** Click **"Continue with GitHub"** and authorize

**Step 4:** Click **"Import from Git"** and select your repository

**Step 5:** Click **"Deploy"** - your site is live!

---

### 🟣 OPTION 3: GitHub Pages (Best for Version Control)

**Step 1:** Create a GitHub account if you don't have one

**Step 2:** Create a new repository named: `your-username.github.io`

**Step 3:** Upload all files from the `profile` folder to this repository

**Step 4:** Enable GitHub Pages:
- Go to Settings → Pages
- Select "Deploy from branch"
- Choose "main" branch
- Click "Save"

**Step 5:** Your site is live at: `https://your-username.github.io`

---

### 🟠 OPTION 4: Firebase Hosting (Google)

**Step 1:** Visit https://firebase.google.com

**Step 2:** Sign in with Google account

**Step 3:** Create a new project

**Step 4:** Install Firebase CLI:
```bash
npm install -g firebase-tools
```

**Step 5:** In your project folder, run:
```bash
firebase login
firebase init hosting
firebase deploy
```

---

## ✉️ SETUP: Contact Form with Formspree

The contact form uses **Formspree** for email delivery:

### Step 1: Create Formspree Account
1. Visit https://formspree.io
2. Sign up with email or GitHub

### Step 2: Create a New Form
1. Click "New Form"
2. Enter your email: `acharyarajan063@gmail.com`
3. Give it a name: "Portfolio Contact"
4. Click "Create"

### Step 3: Get Your Form ID
After creating the form, you'll see:
```
Form Endpoint: https://formspree.io/f/YOUR_FORM_ID
```

### Step 4: Update Your HTML
In `index.html`, find this line (around line 220):
```html
<form action="https://formspree.io/f/xyzpqwer" method="POST">
```

Replace `xyzpqwer` with YOUR actual form ID:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Step 5: Test It
- Fill out the contact form on your live site
- Check your email for the message
- Confirm it in Formspree dashboard

---

## 📝 Custom Domain Setup

### Using Netlify:
1. Purchase a domain from: GoDaddy, Namecheap, Google Domains
2. In Netlify Settings → Domain Management
3. Add your domain
4. Update nameservers at your domain registrar

### Using GitHub Pages:
1. Purchase a domain from: GoDaddy, Namecheap, Google Domains
2. Add a `CNAME` file to your repository with your domain
3. Update nameservers at your domain registrar

### Free Domains:
- **Freenom**: https://www.freenom.com (free .tk, .ml, .ga domains)
- **TechDays**: Free domain with hosting

---

## 🔗 Link Updates for Your Site

### Before Deploying, Update:

1. **Email Address** (in `index.html`):
   - Look for `acharyarajan063@gmail.com`
   - Replace with your actual email

2. **Phone Number** (optional):
   - In Contact section: `+45 1234 5678`
   - Replace with your actual number

3. **Social Links** (Already Done ✓):
   - GitHub: https://github.com/acharyarajan063/Apps-De
   - LinkedIn: https://www.linkedin.com/in/rajan-acharaya-0a9424211/
   - Facebook: https://www.facebook.com/profile.php?id=61574837300691

4. **Profile Photo**:
   - Replace `image/IMG_0562.JPG` with your photo
   - Ensure image file is in the `image/` folder

---

## 🎨 Customize Your Site

### Change Colors:
Edit `style.css` (around line 10):
```css
:root {
    --primary-color: #00c3ff;      /* Main blue */
    --secondary-color: #ff006e;    /* Pink accent */
    --text-dark: #222;             /* Text color */
    --bg-light: #f9fbff;           /* Background */
}
```

### Update Skills, Projects, Contact Info:
Edit `index.html` and replace the content sections

### Update Personal Information:
- Name: Change "Rajan" throughout the file
- Title: Update "IT Student • Web & Mobile Developer • Problem Solver"
- Bio: Update the descriptive paragraphs

---

## ✅ Final Checklist Before Going Live

- [ ] Form ID updated in HTML
- [ ] Email address is correct
- [ ] All social links point to your profiles
- [ ] Profile photo uploaded and displaying
- [ ] Phone number updated (optional)
- [ ] All links working in browser
- [ ] Mobile view looks good (tested on phone)
- [ ] Dark mode working
- [ ] Contact form submitted successfully
- [ ] Site speed optimized (images compressed)

---

## 🆘 Troubleshooting

**Images not showing?**
```
Check: image/ folder exists
Verify: image filename is correct
Ensure: No spaces in filenames
```

**Form not sending emails?**
```
1. Check Formspree form ID is correct
2. Spam folder in email
3. Verify email address in Formspree
4. Test at: https://formspree.io
```

**Site not showing after deployment?**
```
1. Clear browser cache (Ctrl+Shift+Del)
2. Wait 5 minutes for DNS to propagate
3. Check deployment logs on the platform
4. Verify all files uploaded
```

**Contact form validation not working?**
```
1. Open browser console (F12)
2. Check for JavaScript errors
3. Verify form field names are correct
4. Test with valid data (name, email, message)
```

---

## 📱 Testing Your Site

### Before Going Public, Test:

1. **On Mobile Device**:
   - Open site on phone/tablet
   - Check all buttons work
   - Verify text is readable

2. **On Different Browsers**:
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Functionality**:
   - [ ] Dark mode toggle works
   - [ ] All navigation links work
   - [ ] Contact form validates and sends
   - [ ] Social links open in new tab
   - [ ] Images load properly
   - [ ] Animations smooth
   - [ ] No console errors (F12)

4. **Performance**:
   - Site loads in < 2 seconds
   - Images are optimized
   - No unused CSS/JS

---

## 🎉 You're Ready!

Once everything is tested and deployed:

1. Share your portfolio URL with recruiters
2. Add to LinkedIn profile
3. Include in job applications
4. Share on social media

**Congratulations! Your portfolio is live! 🚀**

---

## 💡 Next Steps

- Add more projects as you build them
- Update your skills with new technologies
- Add blog posts (optional)
- Get feedback and improve
- Keep your GitHub repositories updated

**Questions?** Check the README.md file for more info.
