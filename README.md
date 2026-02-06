# Rajan's Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript.

## 🌐 Live Demo
Deploy on free hosting platforms:
- **Netlify**: https://www.netlify.com
- **Vercel**: https://www.vercel.com
- **GitHub Pages**: https://pages.github.com
- **Firebase Hosting**: https://firebase.google.com/products/hosting

## 📋 Features

✅ **Responsive Design** - Works on all devices (mobile, tablet, desktop)
✅ **Dark Mode** - Toggle between light and dark themes
✅ **Smooth Animations** - Beautiful scroll and hover effects
✅ **Contact Form** - Working contact form with validation
✅ **Social Links** - Direct links to GitHub, LinkedIn, Facebook
✅ **Skills Display** - Visual progress bars for technical skills
✅ **Project Showcase** - Grid layout for featured projects
✅ **Modern UI** - Gradient colors and glass-morphism effects

## 📁 File Structure

```
profile/
├── index.html          # Main HTML file
├── style.css          # Styling and animations
├── script.js          # JavaScript functionality
├── image/             # Image folder
│   └── IMG_0562.JPG  # Profile photo
└── README.md          # This file
```

## 🚀 Deployment Steps

### Option 1: Deploy on Netlify (Recommended - Easiest)

1. Visit https://www.netlify.com
2. Sign up with GitHub/Gmail
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the entire `profile` folder
5. Your site is live! 🎉

### Option 2: Deploy on Vercel

1. Visit https://www.vercel.com
2. Sign up with GitHub account
3. Click "New Project"
4. Upload your project folder
5. Click "Deploy"

### Option 3: Deploy on GitHub Pages

1. Create a GitHub repository
2. Upload all files
3. Go to Settings → Pages
4. Select "main" branch as source
5. Your site is live at: `username.github.io/portfolio`

### Option 4: Deploy on Firebase Hosting

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run: `firebase init hosting`
3. Run: `firebase deploy`

## 📧 Contact Form Setup

The contact form uses **Formspree** for email handling:

1. Visit https://formspree.io
2. Sign up and create an account
3. Add a new form and get your form ID
4. Replace `xyzpqwer` in the form action with your form ID:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

## 🎨 Customization

### Change Email
Update these locations:
- Social icon email link: `mailto:acharyarajan063@gmail.com`
- Contact info section: Update the email display

### Update Social Links
Modify these URLs in `index.html`:
- GitHub: `https://github.com/acharyarajan063/Apps-De`
- LinkedIn: `https://www.linkedin.com/in/rajan-acharaya-0a9424211/`
- Facebook: `https://www.facebook.com/profile.php?id=61574837300691`

### Change Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #00c3ff;
    --secondary-color: #ff006e;
    --text-dark: #222;
    --bg-light: #f9fbff;
}
```

### Replace Profile Image
1. Add new image to `image/` folder
2. Update `index.html` image path:
   ```html
   <img src="image/your-image.jpg" alt="Rajan's Photo">
   ```

## 🔧 Performance Tips

1. Optimize images: Use tools like TinyPNG before uploading
2. Minify CSS/JS for production
3. Use CDN for Font Awesome (already included)
4. Enable gzip compression on hosting

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🐛 Troubleshooting

**Images not showing?**
- Check file paths are relative: `image/filename.jpg`
- Ensure image files are in the `image/` folder
- Verify image format is supported (JPG, PNG, WebP)

**Contact form not working?**
- Verify Formspree form ID is correct
- Check internet connection
- Look at browser console for errors (F12)

**Styling issues?**
- Clear browser cache (Ctrl+Shift+Del)
- Verify style.css is linked in HTML
- Check CSS file path is correct

## 📝 License

Free to use and modify for personal portfolio.

## 👤 About

Portfolio created for Rajan, an IT student at Niels Brock College, Denmark.
Specializing in Web Development, Mobile Apps, and Full-Stack Solutions.

---

**Ready to deploy?** Choose any platform above and follow the steps! 🚀
