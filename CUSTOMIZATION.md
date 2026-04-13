# 🎯 Quick Customization Guide

Your portfolio is live at **http://localhost:3000**. Follow these steps to make it yours!

## ⚡ IMMEDIATE ACTIONS (5 mins)

### 1. Update Personal Info in Footer
**File:** `components/Footer.tsx` (lines 20-30)

Find this section and replace with YOUR info:
```typescript
const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/YOUR_USERNAME", // UPDATE HERE
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/YOUR_USERNAME", // UPDATE HERE
    icon: "linkedin",
  },
  {
    name: "Twitter",
    url: "https://twitter.com/YOUR_USERNAME", // UPDATE HERE
    icon: "twitter",
  },
  {
    name: "Email",
    url: "mailto:your.email@example.com", // UPDATE HERE
    icon: "email",
  },
];
```

### 2. Update Your Projects
**File:** `data/projects.ts`

Replace the 3 sample projects with YOUR actual projects:

```typescript
{
  id: "isaithalammm",
  title: "Isaithalammm - Music Player Website",
  description: "Free music player website with Google login authentication",
  longDescription: "A modern music streaming platform featuring Google authentication...",
  technologies: ["React", "Node.js", "Google OAuth", "MongoDB", "Tailwind CSS"],
  liveUrl: "https://isaithalammm.com",
  githubUrl: "https://github.com/yourusername/isaithalammm",
  featured: true,
},
```

**YOUR PROJECTS TO ADD:**
- ✅ Isaithalammm (Music player with Google OAuth)
- ✅ Water pH Monitoring System (IoT client project)
- ✅ Drone Control System (Weed control + Fire modules)

### 3. Update Internship Info
**File:** `data/internships.ts`

Replace with your actual internship experiences (you provided placeholder structure):

```typescript
{
  id: "internship-1",
  company: "Your Company Name",
  role: "Your Position",
  duration: "Start Date - End Date",
  description: "What did you do?",
  skills: ["Tech1", "Tech2", "Tech3"],
  achievements: [
    "Achievement 1",
    "Achievement 2",
    "Achievement 3",
  ],
},
```

### 4. Update Meta Tags
**File:** `app/layout.tsx` (lines 18-27)

```typescript
export const metadata: Metadata = {
  title: "YOUR NAME - Developer Portfolio", // Change this
  description: "Your professional tagline here", // Change this
  keywords: [
    "portfolio",
    "developer",
    "YOUR SKILLS",
  ],
  authors: [{ name: "Your Name" }], // Change this
};
```

## 🎨 CUSTOMIZATION (15 mins)

### 5. Add Your Logo/Brand
**File:** `components/Header.tsx` (line 21)

Replace "Portfolio" with your name:
```typescript
<Link href="/">Your Name</Link>
```

### 6. Update Homepage Intro
**File:** `app/page.tsx` (lines 48-54)

Update the hero section text to match your specialty.

### 7. Update Skills Section
**File:** `app/page.tsx` (lines 159-182)

Edit the three skill categories (Frontend, Backend, Specialized) to match YOUR skills.

### 8. Add Project Images (Optional)
1. Take screenshots of your projects
2. Save as: `public/projects/project-name.png`
3. Update in `data/projects.ts`:
   ```typescript
   image: "/projects/isaithalammm.png"
   ```

## 📧 ADVANCED (Make Contact Form Work)

### Enable Contact Form Emails

**Option 1: Using Resend (Easiest)**

```bash
npm install resend
```

Create `.env.local`:
```
RESEND_API_KEY=your_api_key_here
```

Update `app/contact/page.tsx` - replace the `handleSubmit` function:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    
    if (response.ok) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  } catch (error) {
    console.error("Error:", error);
  }
};
```

Create `app/api/send-email/route.ts`:

```typescript
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { name, email, subject, message } = await request.json();

  try {
    await resend.emails.send({
      from: "portfolio@yourdomain.com",
      to: "your.email@example.com",
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error }, { status: 500 });
  }
}
```

## 🚀 DEPLOY TO VERCEL

### Step 1: Push to GitHub
```bash
cd d:\portfolio
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2: Deploy
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"
5. Your portfolio is LIVE! 🎉

### Get Your Public URL
After deployment, Vercel provides a free URL like: `your-portfolio.vercel.app`

## 📋 Checklist Before Going Live

- [ ] Updated all personal info (email, social links, name)
- [ ] Added your 3 projects with descriptions
- [ ] Updated internship information
- [ ] Updated skills section
- [ ] Added project images (optional but recommended)
- [ ] Tested all pages on localhost
- [ ] Tested dark mode toggle
- [ ] Tested search functionality
- [ ] Tested contact form
- [ ] Tested on mobile (DevTools → Toggle Device Toolbar)
- [ ] Deployed to Vercel

## 🆘 Common Issues & Fixes

**Dark mode not working?**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

**Styles look broken?**
```bash
# Rebuild Tailwind CSS
npm run build
```

**Changes not showing?**
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)

**Build errors?**
```bash
npm install
npm run build
```

## 📞 Need Help?

1. Check the full [README.md](./README.md) for detailed docs
2. Refer to tech docs:
   - [Next.js Docs](https://nextjs.org/docs)
   - [Tailwind CSS Docs](https://tailwindcss.com/docs)
   - [Framer Motion Docs](https://www.framer.com/motion/)

## ✅ You're All Set!

Your modern portfolio is ready. Now it's just CUSTOMIZATION + DEPLOYMENT.

Good luck! 🚀
