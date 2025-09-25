# AGENTS.md - Pete McPherson Portfolio Website

## Project Overview

This document provides a comprehensive guide to the Pete McPherson portfolio website project, including architecture decisions, implementation details, and maintenance instructions.

## 🎯 Project Purpose

**Primary Goal**: Create a clean, minimal portfolio website that drives newsletter signups for Pete McPherson.

**Key Objectives**:
- Educate visitors about Pete's background and accomplishments
- Encourage newsletter subscriptions through prominent CTAs
- Showcase current projects and work
- Maintain fast performance and excellent user experience

## 🏗️ Technical Architecture

### Framework Choice: Astro
- **Why Astro**: Zero JavaScript by default, perfect for content-driven sites
- **Performance**: Ships static HTML, optimal for SEO and speed
- **Developer Experience**: Component-based architecture with familiar patterns

### Styling: Tailwind CSS
- **Utility-first approach**: Rapid development with consistent design
- **Custom configuration**: Extended with brand colors and fonts
- **Responsive design**: Mobile-first approach with breakpoint utilities

### Deployment: Cloudflare Pages
- **Free hosting**: Perfect for static sites
- **Global CDN**: Fast loading worldwide
- **Easy integration**: Direct Git deployment

## 📁 Project Structure

```
vibe-portfolio-site/
├── src/
│   ├── components/          # Reusable Astro components
│   │   ├── Header.astro    # Site navigation with active states
│   │   ├── Footer.astro    # Simple footer with dynamic year
│   │   ├── NewsletterForm.astro  # Primary CTA component
│   │   └── ProjectCard.astro     # Project display component
│   ├── layouts/
│   │   └── Layout.astro    # Base HTML structure with SEO
│   ├── pages/              # Site pages (file-based routing)
│   │   ├── index.astro     # Home page with hero + newsletter CTA
│   │   ├── about.astro     # About page with story + newsletter CTA
│   │   └── projects.astro  # Projects grid + newsletter CTA
│   └── styles/
│       └── globals.css     # Global styles + Tailwind imports
├── public/                 # Static assets
│   ├── favicon.svg         # Brand favicon
│   └── robots.txt          # SEO robots file
├── astro.config.mjs        # Astro configuration
├── tailwind.config.mjs     # Tailwind configuration
├── package.json            # Dependencies and scripts
└── README.md               # Setup and deployment guide
```

## 🎨 Design System

### Color Palette
- **Primary**: White (#ffffff) - Clean background
- **Secondary**: Black (#000000) - Text and accents
- **Accent**: Violent Red (#E10600) - CTAs and highlights

### Typography
- **Headings**: Khand (Google Fonts) - Bold, uppercase, impactful
- **Body**: Switzer (Google Fonts) - Clean, readable sans-serif

### Layout Principles
- **Max Width**: 960px centered for optimal reading
- **White Space**: Generous padding and margins for breathing room
- **Minimalism**: No clutter, focus on content and CTAs

## 🧩 Component Architecture

### Header.astro
- **Purpose**: Site navigation with active page highlighting
- **Features**: Responsive design, hover states, brand consistency
- **Props**: `currentPage` for active state management

### Footer.astro
- **Purpose**: Simple footer with dynamic copyright year
- **Features**: Clean design, minimal content

### NewsletterForm.astro
- **Purpose**: Primary conversion component for email capture
- **Variants**: 
  - `primary`: Black background for hero sections
  - `secondary`: Light background for content sections
- **Features**: Form validation, accessibility, brand styling

### ProjectCard.astro
- **Purpose**: Display project information in grid layout
- **Props**: `title`, `description`, `imageUrl`, `projectUrl`, `githubUrl`
- **Features**: Hover effects, responsive design, optional links

## 📄 Page Structure

### Home Page (`/`)
1. **Hero Section**: Bold introduction with newsletter CTA
2. **Secondary Section**: Brief intro with project/about links
3. **Newsletter Focus**: Primary CTA prominently displayed

### About Page (`/about`)
1. **Hero**: Page title and introduction
2. **Content Sections**: Story, work, approach, accomplishments
3. **Newsletter CTA**: Secondary signup opportunity

### Projects Page (`/projects`)
1. **Hero**: Page title and context
2. **Projects Grid**: 6 project cards in responsive layout
3. **Newsletter CTA**: Secondary signup opportunity

## 🔧 Configuration Files

### astro.config.mjs
```javascript
export default defineConfig({
  site: 'https://petemcpherson.dev',
  integrations: [tailwind(), sitemap()],
  output: 'static'
});
```

### tailwind.config.mjs
```javascript
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'violent-red': '#E10600',
      },
      fontFamily: {
        'khand': ['Khand', 'sans-serif'],
        'switzer': ['Switzer', 'sans-serif'],
      },
    },
  },
}
```

## 📝 Content Management

### Placeholder System
All content is marked with `[PLACEHOLDER: ...]` comments for easy identification:

- **Home Page**: Hero text, tagline, intro content
- **About Page**: Personal story, accomplishments, approach
- **Projects Page**: Project descriptions, links, details

### Content Replacement Process
1. Identify placeholder text in components
2. Replace with actual content
3. Maintain tone and structure
4. Test responsive design

## 🚀 Deployment Process

### Local Development
```bash
npm install          # Install dependencies
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
```

### Cloudflare Pages Deployment
1. **Git Integration**: Connect repository to Cloudflare Pages
2. **Build Settings**:
   - Build command: `npm run build`
   - Build output: `dist`
3. **Automatic Deployment**: Push to main branch triggers build

### Performance Optimizations
- **Static Generation**: Zero JavaScript by default
- **Image Optimization**: Automatic image processing
- **Caching Headers**: Configured in `_headers` file
- **CDN Distribution**: Global edge caching

## 🔍 SEO Implementation

### Meta Tags
- **Title Tags**: Unique, descriptive titles for each page
- **Meta Descriptions**: Compelling descriptions for search results
- **Open Graph**: Social media sharing optimization

### Technical SEO
- **Sitemap**: Auto-generated with `@astrojs/sitemap`
- **Robots.txt**: Search engine crawling instructions
- **Favicon**: Brand-consistent favicon
- **Structured Data**: Semantic HTML throughout

## 🎯 Conversion Optimization

### Newsletter Focus
- **Primary CTA**: Newsletter signup in hero section
- **Secondary CTAs**: Newsletter forms on all pages
- **Visual Hierarchy**: Red accent color draws attention
- **Form Design**: Simple, trustworthy email capture

### User Experience
- **Fast Loading**: Optimized for Core Web Vitals
- **Mobile Responsive**: Works on all devices
- **Accessibility**: Semantic HTML and proper contrast
- **Navigation**: Clear, intuitive site structure

## 🛠️ Maintenance Guide

### Content Updates
1. **Text Changes**: Edit `.astro` files directly
2. **Image Updates**: Replace files in `/public` directory
3. **Styling Changes**: Modify Tailwind classes or `globals.css`

### Adding New Pages
1. Create new `.astro` file in `/src/pages/`
2. Import and use `Layout.astro`
3. Add navigation link to `Header.astro`
4. Update sitemap if needed

### Newsletter Integration
1. Choose email service provider (ConvertKit, Mailchimp, etc.)
2. Update form action in `NewsletterForm.astro`
3. Add API keys or webhook endpoints
4. Test form submission flow

## 📊 Performance Metrics

### Target Metrics
- **Lighthouse Score**: 95+ across all categories
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

### Optimization Strategies
- **Zero JavaScript**: Static HTML generation
- **Image Optimization**: WebP format, responsive sizing
- **Font Loading**: Optimized Google Fonts loading
- **CSS Optimization**: Tailwind purging, minimal bundle

## 🔒 Security Considerations

### Headers Configuration
- **X-Frame-Options**: DENY (clickjacking protection)
- **X-Content-Type-Options**: nosniff (MIME sniffing protection)
- **Referrer-Policy**: strict-origin-when-cross-origin

### Content Security
- **Static Site**: No server-side vulnerabilities
- **HTTPS**: Enforced by Cloudflare
- **Form Handling**: Frontend-only (no data processing)

## 📈 Analytics Integration

### Recommended Tools
- **Google Analytics 4**: User behavior tracking
- **Google Search Console**: SEO performance
- **Cloudflare Analytics**: Performance metrics

### Implementation
1. Add tracking scripts to `Layout.astro`
2. Configure conversion goals for newsletter signups
3. Set up custom events for CTA clicks

## 🚨 Troubleshooting

### Common Issues
- **Build Failures**: Check Node.js version (18+ required)
- **Styling Issues**: Verify Tailwind configuration
- **Deployment Problems**: Check Cloudflare build settings

### Debug Commands
```bash
npm run build --verbose    # Detailed build output
npm run preview           # Test production build locally
```

## 📚 Dependencies

### Core Dependencies
- **astro**: ^4.0.0 - Static site generator
- **@astrojs/tailwind**: ^5.0.0 - Tailwind integration
- **tailwindcss**: ^3.0.0 - Utility-first CSS framework

### Development Dependencies
- **@astrojs/sitemap**: ^3.0.0 - Automatic sitemap generation

## 🎨 Brand Guidelines

### Visual Identity
- **Logo**: Simple "P" in red circle (favicon.svg)
- **Colors**: Strict adherence to brand palette
- **Typography**: Consistent font usage across all content
- **Spacing**: Generous white space for premium feel

### Content Tone
- **Professional**: Authoritative but approachable
- **Personal**: Authentic voice and story
- **Actionable**: Clear value propositions and CTAs

## 🔄 Future Enhancements

### Potential Improvements
- **Blog Section**: Add content marketing capabilities
- **Contact Form**: Direct communication channel
- **Testimonials**: Social proof and credibility
- **Case Studies**: Detailed project showcases

### Technical Upgrades
- **CMS Integration**: Headless CMS for content management
- **Analytics Dashboard**: Performance monitoring
- **A/B Testing**: Conversion optimization
- **Internationalization**: Multi-language support

---

## 📞 Support

For technical questions or issues:
1. Check the README.md for setup instructions
2. Review this AGENTS.md for architecture details
3. Consult Astro documentation for framework-specific issues
4. Check Cloudflare Pages documentation for deployment issues

**Last Updated**: December 2024
**Version**: 1.0.0
**Maintainer**: Development Team
