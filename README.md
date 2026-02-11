# Linus Bayere - Portfolio Website

An awesome, animated portfolio website built with Next.js, Framer Motion, and GSAP.

## Features

- 🎨 Beautiful animations with Framer Motion and GSAP
- ✨ Attractive text selection animations
- 📱 Fully responsive design
- 🎯 Smooth scrolling navigation
- 🌈 Theme system with multiple color schemes
- 💼 Experience section with detailed work history
- 🚀 Projects showcase with interactive cards
- 🛠️ Skills section with categorized technologies
- 📧 Contact information and social links

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Install dependencies:
```bash
pnpm install
# or
npm install
# or
yarn install
```

2. Add your profile image:
   - Place your profile image at `public/profile.png`
   - Recommended size: 400x400px or larger

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
my-app/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── Hero.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── SmoothScroll.tsx
│   ├── data/            # Data files
│   │   ├── config.ts
│   │   ├── experiences.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   └── lib/             # Utility functions
│       └── utils.ts
└── public/              # Static assets
```

## Customization

### Update Personal Information

Edit `src/data/config.ts` to update:
- Name
- Title
- Description
- Email
- Location
- Social links

### Update Experiences

Edit `src/data/experiences.ts` to add or modify work experiences.

### Update Projects

Edit `src/data/projects.ts` to add or modify projects.

### Update Skills

Edit `src/data/skills.ts` to add or modify skills.

### Change Theme Colors

Edit `src/app/globals.css` to customize the color scheme. The theme system supports:
- Default (orange)
- Blue
- Red
- Green
- Cyber
- Pink

## Build for Production

```bash
pnpm build
# or
npm run build
# or
yarn build
```

Then start the production server:

```bash
pnpm start
# or
npm start
# or
yarn start
```

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations
- **Lucide React** - Icons

## License

MIT
