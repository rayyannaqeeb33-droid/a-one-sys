# A-ONE SYSTEMS & TECHNOLOGIES

A futuristic, premium, production-ready company website built with cutting-edge web technologies.

## 🚀 Features

### Visual Design
- **Obsidian Black** theme with neon blue glow accents
- **Glassmorphism** UI elements with backdrop blur
- **Cinematic particle animations** with canvas-based rendering
- **Holographic floating elements** with 3D transforms
- **Custom cursor** with spring physics and hover states
- **Animated loading screen** with progress simulation
- **Smooth scroll** with parallax effects

### Sections
1. **Hero** - Massive cinematic hero with particle network, floating holograms, and gradient text
2. **About** - Company introduction with 6 feature cards and reveal animations
3. **Services** - 9 interactive service cards with 3D hover effects and tech tags
4. **Projects** - 4 project showcases with live status indicators and tech stacks
5. **3D Showcase** - Animated holographic core with rotating rings and particles
6. **Stats** - Animated counters with count-up animations
7. **Tech Stack** - 8 technology proficiency bars with gradient fills
8. **Team** - 4 team member cards with glowing borders and social links
9. **Contact** - Full glassmorphism form with validation and submission states
10. **Footer** - Multi-column layout with social links

### Animations
- **Framer Motion** for React component animations
- **GSAP-ready** architecture for complex scroll animations
- **Canvas 2D** particle systems for performance
- **CSS keyframes** for continuous effects
- **Intersection Observer** for scroll-triggered reveals

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 15 | React framework with App Router |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animation library |
| Three.js / R3F | 3D graphics (ready for integration) |
| GSAP | Advanced animations |
| Lucide React | Icon library |
| react-countup | Number animations |
| react-intersection-observer | Scroll detection |

## 📁 Project Structure

```
a-one-systems/
├── app/
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Projects.tsx
│   │   ├── Showcase3D.tsx
│   │   ├── Stats.tsx
│   │   ├── TechStack.tsx
│   │   ├── Team.tsx
│   │   └── Contact.tsx
│   ├── components/         # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── CustomCursor.tsx
│   │   └── LoadingScreen.tsx
│   ├── hooks/              # Custom hooks
│   │   └── useMousePosition.ts
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── next.config.js          # Next.js config
├── tailwind.config.ts      # Tailwind config
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or extract the project
cd a-one-systems

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Deployment

The project is configured for **static export** (output: 'export') for easy deployment on:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting

For Vercel with server functions, update `next.config.js`:
```js
const nextConfig = {
  // Remove output: 'export' for SSR
}
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts`:
```ts
colors: {
  obsidian: "#02040a",
  "neon-blue": "#00f0ff",
  "electric-cyan": "#00d4ff",
}
```

### Team Members
Edit `app/sections/Team.tsx` to update team information.

### Projects
Edit `app/sections/Projects.tsx` to showcase your work.

### Contact Form
The contact form currently simulates submission. To connect to a real backend:
1. Set up Supabase or your API
2. Update the `handleSubmit` function in `Contact.tsx`
3. Add your API endpoint to `.env.local`

## 📱 Responsive Design

- **Desktop**: Full experience with custom cursor, 3D effects, and particles
- **Tablet**: Optimized layouts with touch-friendly interactions
- **Mobile**: Simplified animations, hamburger menu, stacked layouts

## ⚡ Performance

- Static export for fast CDN delivery
- Canvas-based particles (no DOM overhead)
- Lazy loading ready for images
- Optimized animations with `will-change`
- Minimal JavaScript bundle

## 🔮 Future Enhancements

- [ ] Three.js / React Three Fiber 3D scene integration
- [ ] Supabase authentication system
- [ ] Real contact form backend
- [ ] Blog section with MDX
- [ ] Dark/light mode toggle
- [ ] Multi-language support
- [ ] Advanced GSAP ScrollTrigger animations

## 📄 License

MIT License - feel free to use for commercial projects.

---

**A-ONE SYSTEMS & TECHNOLOGIES** - Building Smart Digital Systems & Modern Software Experiences
