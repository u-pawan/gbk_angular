# GBK Apparels - Angular 21 Application

A nostalgic, beautifully designed clothing brand website built with Angular 21, featuring smooth animations, responsive design, and a warm "Paper Boat" aesthetic.

## ✨ Features

- **Modern Angular 21 Architecture**: NgModules-based structure with reactive forms
- **Tailwind CSS Styling**: Custom configuration with brand colors and animations
-Smooth GSAP Animations**: ScrollTrigger-powered reveals and transitions
- **Fully Responsive**: Mobile-first design with elegant mobile menu
- **Interactive Forms**: Reactive form validation for customization requests
- **Accessibility**: ARIA labels, keyboard navigation, semantic HTML
- **Nostalgic Design**: Warm colors, handwritten fonts, playful SVG illustrations

## 📋 Prerequisites

- **Node.js**: Version 18.19+ or 20.11+ (LTS recommended)
- **npm**: Version 9.x or higher

## 🚀 Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd gbk_angular
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install:
   - Angular 21 framework and CLI
   - Tailwind CSS (v3.4.15)
   - GSAP (v3.12.5) with ScrollTrigger
   - TypeScript 5.6.3
   - All required dev dependencies

## 💻 Development Server

Run the development server:

```bash
npm start
```

Navigate to **http://localhost:4200/** in your browser. The application will automatically reload when you make changes to source files.

## 🏗️ Build

Build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/gbk-apparels/` directory. Production builds are optimized with:
- Minification and tree-shaking
- Output hashing for cache busting
- Ahead-of-Time (AOT) compilation

## 🧪 Running Tests

Run unit tests via Karma:

```bash
npm test
```

The test suite includes:
- Mobile menu toggle functionality test for `NavbarComponent`
- All components compile successfully

## 📁 Project Structure

```
gbk-apparels/
├── src/
│   ├── app/
│   │   ├── navbar/          # Fixed navigation with mobile menu
│   │   ├── hero/            # Hero section with clothesline SVG
│   │   ├── story/           # Brand story with GSAP animations
│   │   ├── products/        # Product collections with stagger animations
│   │   ├── custom/          # Customization form (Reactive Forms)
│   │   ├── footer/          # Footer with contact info
│   │   ├── app.module.ts    # Main application module
│   │   └── app-routing.module.ts  # Routing with anchor scrolling
│   ├── styles.css           # Global Tailwind + custom styles
│   ├── index.html           # HTML shell with Google Fonts
│   └── main.ts              # Application entry point
├── angular.json             # Angular CLI configuration
├── tailwind.config.js       # Tailwind custom theme
├── postcss.config.js        # PostCSS with Tailwind plugin
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🎨 Design System

### Colors
- **Paper Background**: `#fdfbf7` (warm off-white)
- **Brand Orange**: `#ff7e5f` (sunset orange)
- **Brand Blue**: `#8fd3f4` (sky blue)
- **Brand Teal**: `#00b09b` (ocean teal)
- **Text Gray**: `#4a5568` (slate gray)

### Typography
- **Headings**: Patrick Hand (handwritten, playful)
- **Body**: Quicksand (clean, modern sans-serif)

### Animations
- **Float**: Gentle floating motion for clouds and bubbles
- **Sway**: Pendulum motion for clothesline items
- **GSAP Scroll Triggers**: Reveal animations for headings and cards

## 🔧 Configuration Notes

### Tailwind CSS
Tailwind is configured via **npm** (not CDN) with custom theme extensions in `tailwind.config.js`. All utility classes and custom animations are scoped to the project.

### GSAP Integration
GSAP and ScrollTrigger are imported in components that use animations:
- `StoryComponent`: Heading reveal on scroll
- `ProductsComponent`: Card stagger animation
- `CustomComponent`: Heading slide-in

### CSS Scoping
Most styles are global (in `src/styles.css`) to maintain visual consistency with the original HTML design. Component-specific `.css` files are minimal or empty.

### Anchor Scrolling
The `AppRoutingModule` enables anchor scrolling with an 80px offset to account for the fixed navbar. All `#section-id` links work seamlessly.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

© 2025 GBK Apparels. All rights reserved. Made with nostalgia.

## 🙏 Acknowledgments

- Design inspired by Paper Boat brand aesthetics
- Font families: Patrick Hand & Quicksand from Google Fonts
- Animation library: GSAP by GreenSock
- CSS framework: Tailwind CSS

---

**Need help?** Contact us at contactus@gbkapparels.com
