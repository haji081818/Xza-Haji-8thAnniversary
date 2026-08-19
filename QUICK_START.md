# 🚀 Quick Start Guide

## What You Have

Your enhanced 8th anniversary website with:
- ✅ Home page with stats, music, love letter
- ✅ Memories page with "Why I Love You" grid
- ✅ Itinerary page
- ✅ Gallery page (8-year timeline)
- ✅ Wishes page (RSVP + guest messages)
- ✅ Navigation bar on all pages

---

## Step 1: Prepare Files (5 minutes)

1. **Download** all files from outputs folder
2. **Create a folder** on your computer (e.g., `anniversary-website`)
3. **Move all files** into this folder:
   ```
   anniversary-website/
   ├── index-enhanced.html
   ├── memories.html
   ├── itinerary.html
   ├── gallery.html
   ├── wishes.html
   ├── style.css
   ├── assets/
   └── ...
   ```

---

## Step 2: Customize Content (20-30 minutes)

### **Home Page** (`index-enhanced.html`)
- Line ~32: Update hero tagline if desired
- Line ~45-50: Update stats numbers
  - "8" → Your years together
  - "2,920" → Your days together
  - "100%" → Keep or customize
- Line ~75-85: Replace song titles with your actual songs

### **Memories Page** (`memories.html`)
- Lines ~29-150: Customize each memory card
  ```html
  <!-- Example: Change Year 1 -->
  <h3>Your Smile</h3>
  <p>From the very first moment, your smile made me believe in magic.</p>
  
  <!-- To something like: -->
  <h3>Your Laugh</h3>
  <p>The way you giggle at my terrible jokes makes every moment better.</p>
  ```

- Lines ~164-195: Update special moments
  - Replace examples with YOUR moments
  - Change emoji if desired
  
- Lines ~210-230: Update couple facts
  - Replace values with real ones

### **Wishes Page** (`wishes.html`)
- Line ~50: Update RSVP deadline date
- Line ~240-250: Update thank you message
  - Replace "Haji & Xyza" with your names
  - Customize thank you text

### **Gallery Page** (`gallery.html`)
- Already has 8-year timeline
- Update descriptions if desired
- Add real photos when ready

### **Itinerary Page** (`itinerary.html`)
- Already complete with your day's activities
- Update if needed

---

## Step 3: Test Locally (5 minutes)

1. **Rename** `index-enhanced.html` to `index.html`
   - This makes it the default homepage
   - Can delete the old `index.html`

2. **Open in Browser**
   - Double-click `index.html`
   - Should open in your default browser

3. **Click Through All Pages**
   - Test navigation bar links
   - Make sure all pages load
   - Check on mobile device too

4. **Test Forms** (Wishes page)
   - Fill out RSVP form
   - Leave a test message
   - Should see data appear in message board

---

## Step 4: Deploy (Choose One)

### **Option A: Netlify (Easiest)**
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub/Google
3. Click "Add new site" → "Deploy manually"
4. Drag and drop your `anniversary-website` folder
5. **Done!** Get shareable link instantly

### **Option B: Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project" → Import folder
4. Connect to your files
5. **Done!** Get custom URL

### **Option C: GitHub Pages (Free)**
1. Create GitHub account (if needed)
2. Create new repository named `anniversary-website`
3. Upload all files
4. Go to Settings → Pages
5. Select "Deploy from branch"
6. **Done!** URL will be `yourusername.github.io/anniversary-website`

### **Option D: Traditional Hosting**
1. Purchase hosting (GoDaddy, Bluehost, etc.)
2. Use FTP client (FileZilla) to upload files
3. Files go in `public_html` folder
4. Access via your domain

---

## Step 5: Share the Link! 🎉

Once deployed, you'll get a URL like:
- `https://yourname-anniversary.netlify.app`
- `https://anniversary-2026.vercel.app`
- `https://yourusername.github.io/anniversary-website`

**Share this with guests so they can:**
- View itinerary and gallery
- Explore your love story
- RSVP and leave wishes

---

## 📋 Customization Checklist

- [ ] Updated stats (years, days)
- [ ] Added your song titles
- [ ] Personalized memory reasons
- [ ] Updated special moments
- [ ] Changed couple facts
- [ ] Updated RSVP deadline date
- [ ] Updated thank you message
- [ ] Tested all pages locally
- [ ] Renamed index-enhanced.html to index.html
- [ ] Deployed to hosting
- [ ] Tested on mobile
- [ ] Shared link with guests

---

## 🆘 Troubleshooting

### "Pages won't load"
- Make sure `style.css` is in same folder as `.html` files
- Check file names (case-sensitive)
- Try opening with full path: `file:///C:/path/to/index.html`

### "Styling looks broken"
- Refresh browser (Ctrl+F5 on Windows, Cmd+Shift+R on Mac)
- Check console for CSS errors
- Verify `style.css` file size (should be ~18KB)

### "Forms not saving"
- Works in browser (LocalStorage)
- To save to database, need backend setup
- For now, guests can screenshot their message

### "Navigation bar not showing"
- Check `style.css` is linked in HTML
- Verify navbar class names match CSS
- Try different browser

### "Mobile looks weird"
- All pages are responsive
- Use Chrome DevTools to test (F12)
- Check media queries in CSS

---

## 💡 Helpful Tips

1. **Always keep a backup** of your original files
2. **Test changes** locally before deploying
3. **Use a code editor** (VS Code, Sublime) for easier editing
4. **Browser DevTools** (F12) helpful for debugging
5. **Mobile testing** - test on actual phones too

---

## 🎨 Easy Customizations

### Change Colors
Edit top of `style.css`:
```css
:root {
  --bg: #9d50e6;        /* Purple background */
  --pink: #ff5d8f;      /* Pink accent */
  --blue: #8093ff;      /* Blue accent */
  /* etc */
}
```

### Change Fonts
Search for `font-family` in `style.css` and update

### Add More Content
Copy any card structure and paste multiple times
- Each memory card can be duplicated
- Each moment card can be duplicated
- Customize the content

---

## 📚 More Help

**Detailed customization guide:** See `ENHANCEMENTS.md`

**Original README:** See `README.md`

**Questions about specific sections:** Check each `.html` file for comments

---

## 🎊 You're All Set!

Your anniversary website is ready to:
1. ✅ Customize
2. ✅ Test
3. ✅ Deploy
4. ✅ Share

**Happy Anniversary!** 🎉💕

---

### Final Checklist Before Sharing

- [ ] All personal details customized
- [ ] Links tested on mobile
- [ ] Love letter reads well
- [ ] Itinerary times are accurate
- [ ] Gallery descriptions updated
- [ ] Memory reasons are personal
- [ ] Couple facts make sense
- [ ] Thank you message updated
- [ ] No placeholder text remains
- [ ] Deployed and tested online

**Once everything looks good, copy that link and send it to guests!**
