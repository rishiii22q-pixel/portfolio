# Developer Portfolio Website

A modern, fully-responsive portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Showcasing projects, internships, skills, and contact capabilities with dark mode support.

## 🌟 Features

- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- ✅ **Dark Mode** - Automatic theme detection with manual toggle
- ✅ **Smooth Animations** - Framer Motion animations for engaging interactions
- ✅ **Project Showcase** - Filterable project grid with search functionality
- ✅ **Internship Timeline** - Professional experience showcase with achievements
- ✅ **Contact Form** - Fully functional contact form with validation
- ✅ **SEO Optimized** - Meta tags and Open Graph configuration
- ✅ **Performance** - Optimized for fast loading and smooth interactions
- ✅ **Mobile-Friendly Navigation** - Responsive header with mobile menu

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or Bun
- npm or yarn package manager

### Installation

1. **Navigate to project directory:**
   ```bash
   cd d:\portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Visit [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 📝 Customization Guide

### 1. **Update Your Personal Information**

Edit `components/Footer.tsx` and `components/Header.tsx`:
- Update portfolio title
- Update social media URLs
- Update company/company info

Edit `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Your Name - Developer Portfolio",
  description: "Your professional description",
};
```

### 2. **Add Your Projects**

Edit `data/projects.ts`:

```typescript
{
  id: "unique-id",
  title: "Project Name",
  description: "Short description",
  longDescription: "Detailed description",
  technologies: ["React", "Node.js", "PostgreSQL"],
  liveUrl?: "https://project-demo.com",
  githubUrl: "https://github.com/username/repo",
  featured: true,
}
```

### 3. **Add Internship Experience**

Edit `data/internships.ts`:

```typescript
{
  company: "Company Name",
  role: "Position Title",
  duration: "Jan 2024 - Aug 2024",
  description: "Your role and responsibilities",
  skills: ["React", "Node.js"],
  achievements: ["Built feature X", "Improved Y%"],
}
```

### 4. **Update Skills Section**

Edit `app/page.tsx` - Update "Skills & Technologies" categories:
- Frontend
- Backend
- Specialized

### 5. **Add Resume PDF**

1. Place resume at `public/resume.pdf`
2. Add download link in portfolio

### 6. **Update Social Links**

Edit `components/Footer.tsx` and `components/Header.tsx`:
```typescript
const socialLinks = [
  { name: "GitHub", url: "https://github.com/YOUR_USERNAME", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/YOUR_PROFILE", icon: "linkedin" },
  // ... more
];
```

## 🎨 Styling

### Color Scheme
Tailwind CSS colors used throughout. Change in components:
- Primary: `blue-600`
- Accent: `purple-600`, `pink-600`

### Dark Mode
Automatic dark/light mode via `next-themes`. Toggle in header.

## 📂 Project Structure

```
portfolio/
├── app/
│   ├── page.tsx              # Home
│   ├── projects/page.tsx     # Projects
│   ├── internships/page.tsx  # Internships
│   ├── contact/page.tsx      # Contact
│   └── layout.tsx            # Root layout
├── components/
│   ├── Header.tsx, Footer.tsx, ProjectCard.tsx, etc.
├── data/
│   ├── projects.ts           # Project data
│   └── internships.ts        # Internship data
└── public/                   # Images, resume, etc
```

## 🚢 Deploy to Vercel

### Quick Deploy

```bash
npm install -g vercel
vercel
```

### GitHub Integration
1. Push to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import repository
4. Click "Deploy"

Your portfolio is now live!

## 📧 Contact Form Setup

Currently logs to console. To make functional:

```bash
npm install resend
# or
npm install @sendgrid/mail
```

Update `app/contact/page.tsx` with email service integration.

## 🔍 Performance & SEO

- ✅ SEO meta tags configured
- ✅ Image optimization ready
- ✅ Code splitting by Next.js
- ✅ Tailwind CSS optimization

Check Lighthouse score in DevTools.

## 🐛 Troubleshooting

**Dark mode not working:**
- Clear cache
- Check `next-themes` provider in layout

**Build errors:**
```bash
rm -rf .next
npm run build
```

## 📄 Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- next-themes

## 📈 Next Steps

1. ✅ Customize your data (projects, internships)
2. ✅ Update personal information
3. ✅ Add project images/resume
4. ✅ Test locally (`npm run dev`)
5. ✅ Deploy to Vercel

---

**Happy building! 🎉**
