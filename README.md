# 🖋️ TATO INK - Professional Tattoo Artist Website

A modern, responsive website for a professional tattoo artist built with Next.js, TypeScript, and CSS Modules.

## ✨ Features

- **Professional Portfolio**: Interactive gallery with filtering by tattoo styles
- **About Artist**: Detailed bio with credentials and specialties
- **Services**: Comprehensive service offerings with pricing
- **Booking System**: Advanced appointment booking with time slots
- **Process Guide**: Step-by-step tattoo process walkthrough
- **Client Testimonials**: Carousel of verified client reviews
- **Contact Form**: Detailed consultation request form
- **Mobile Responsive**: Perfect on all devices

## 🚀 Deployment to Cloudflare Pages

### Prerequisites
- A GitHub account
- A Cloudflare account
- Node.js 18+ installed locally

### Steps to Deploy

1. **Push to GitHub**:
   ```bash
   # Create a new repository on GitHub, then:
   git remote add origin https://github.com/YOUR_USERNAME/tattoo-artist-website.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**:
   - Log into [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Go to "Pages" → "Create a project"
   - Connect your GitHub account
   - Select your repository

3. **Configure Build Settings**:
   - **Framework preset**: Next.js (Static HTML Export)
   - **Build command**: `pnpm build`
   - **Build output directory**: `out`
   - **Node.js version**: `18` or `20`

4. **Environment Variables** (if needed):
   - No additional environment variables required for this static site

5. **Deploy**:
   - Click "Save and Deploy"
   - Wait for the build to complete (~2-3 minutes)
   - Your site will be live at `https://your-project.pages.dev`

### Custom Domain (Optional)
1. In Cloudflare Pages, go to your project
2. Navigate to "Custom domains"
3. Add your domain (e.g., `tatoink.com`)
4. Update your domain's nameservers to Cloudflare's

## 🛠️ Local Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

## 📱 Tech Stack

- **Framework**: Next.js 15.5.4 with App Router
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Package Manager**: pnpm
- **Deployment**: Cloudflare Pages (Static Export)

## 🎨 Components

- `Header` - Navigation with smooth scrolling
- `Hero` - Main banner with call-to-action
- `AboutArtist` - Artist bio and credentials
- `Portfolio` - Interactive tattoo portfolio
- `Gallery` - Full-screen image gallery
- `Services` - Service offerings and pricing
- `Process` - Tattoo process walkthrough
- `Testimonials` - Client review carousel
- `BookingWidget` - Appointment booking system
- `Contact` - Contact form and information
- `Footer` - Site footer with links

## 🔧 Configuration Files

- `next.config.ts` - Next.js configuration with static export
- `tsconfig.json` - TypeScript configuration
- `public/_headers` - Cloudflare Pages headers
- `public/_redirects` - Client-side routing redirects

---

**Built with ❤️ for professional tattoo artists**
