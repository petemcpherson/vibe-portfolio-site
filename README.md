# Pete McPherson Portfolio Website

A clean, minimal portfolio website built with Astro and Tailwind CSS, designed to showcase Pete McPherson's work and drive newsletter signups.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vibe-portfolio-site
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:4321](http://localhost:4321) in your browser.

## 📁 Project Structure

```
src/
├── components/          # Reusable Astro components
│   ├── Header.astro
│   ├── Footer.astro
│   ├── NewsletterForm.astro
│   └── ProjectCard.astro
├── layouts/            # Page layouts
│   └── Layout.astro
├── pages/              # Site pages
│   ├── index.astro     # Home page
│   ├── about.astro     # About page
│   └── projects.astro  # Projects page
└── styles/
    └── globals.css     # Global styles and Tailwind imports
```

## 🎨 Design System

- **Colors**: White (#ffffff), Black (#000000), Violent Red (#E10600)
- **Fonts**: Khand (headings), Switzer (body text)
- **Max Width**: 960px centered
- **Style**: Clean, minimal, bold with lots of white space

## 📝 Content Management

All content is currently placeholder text marked with `[PLACEHOLDER: ...]` comments. Replace these with actual content:

- **Home Page**: Hero section, tagline, intro text
- **About Page**: Personal story, accomplishments, approach
- **Projects Page**: Project descriptions, links, details

## 🚀 Deployment to Cloudflare Pages

### Method 1: Direct Git Integration

1. Push your code to a Git repository (GitHub, GitLab, etc.)

2. Connect your repository to Cloudflare Pages:
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to Pages
   - Click "Create a project"
   - Connect your Git repository

3. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (or leave empty)

4. Deploy! Cloudflare will automatically build and deploy your site.

### Method 2: Wrangler CLI

1. Install Wrangler:
```bash
npm install -g wrangler
```

2. Login to Cloudflare:
```bash
wrangler login
```

3. Build the project:
```bash
npm run build
```

4. Deploy:
```bash
wrangler pages deploy dist
```

## 🔧 Build Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 📊 Performance Features

- **Zero JavaScript by default** - Astro ships static HTML
- **Optimized images** - Automatic image optimization
- **Fast loading** - Minimal dependencies and optimized builds
- **SEO ready** - Sitemap, robots.txt, and meta tags included

## 🎯 Key Features

- **Newsletter Focus** - Primary CTA is newsletter signup
- **Mobile Responsive** - Works on all device sizes
- **Accessible** - Semantic HTML and proper contrast
- **Fast** - Optimized for Core Web Vitals
- **SEO Optimized** - Proper meta tags and sitemap

## 📧 Newsletter Integration

The newsletter form is currently a frontend-only implementation. To make it functional:

1. Choose an email service provider (ConvertKit, Mailchimp, etc.)
2. Update the form action in `NewsletterForm.astro`
3. Add any necessary API keys or webhook endpoints

## 🛠 Customization

### Colors
Update the color palette in `tailwind.config.mjs`:
```js
colors: {
  'violent-red': '#E10600', // Change this to your preferred accent color
}
```

### Fonts
Update the font imports in `src/styles/globals.css` and `tailwind.config.mjs`.

### Content
Replace all `[PLACEHOLDER: ...]` text with actual content throughout the site.

## 📄 License

This project is for Pete McPherson's personal portfolio website.
