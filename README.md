# Ajay Kumar Portfolio

A modern portfolio website for Ajay Kumar, built with React, TypeScript, Vite, and Tailwind CSS. The project showcases professional experience, technical skills, education, certifications, featured projects, GitHub activity, and contact details in a polished dark-themed interface.

## Preview
<img src="./assets/ajay-portfolio1.png">
<img src="./assets/ajay-portfolio2.png">
<img src="./assets/ajay-portfolio3.png">
<img src="./assets/ajay-portfolio4.png">
<img src="./assets/ajay-portfolio5.png">
<img src="./assets/ajay-portfolio6.png">
<img src="./assets/ajay-portfolio7.png">
<img src="./assets/ajay-portfolio8.png">

## Demo
[▶️Demo](assets/ajay-portfolio.mp4)

## Overview

This portfolio is designed to present a developer profile in a clean, premium format with:

- Hero section with strong personal branding
- About and experience overview
- Skills and workflow breakdown
- Education and certification highlights
- GitHub project showcase
- Contact section and resume access
- Immersive 3D-style visual elements and animations

## Live Demo

You can run the app locally with:

```bash
npm install
npm run dev
```

Then open:

```bash
http://localhost:3000
```

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Three.js
- Motion / animation library
- Lucide React icons
- JavaScript / TypeScript-based frontend workflow

## Features

- Responsive single-page portfolio layout
- Dark futuristic UI with neon accent styling
- Animated sections and smooth transitions
- 3D visual background effects
- GitHub section for public project activity
- Contact details and social links
- Structured data-driven portfolio content

## Project Structure

```bash
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── assets/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── types.ts
│   ├── components/
│   ├── components3d/
│   └── data/
│       └── portfolioData.ts
└── public/
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone <your-repository-url>
cd 0.Ajay-Portfolio
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

```bash
npm run dev      # start Vite dev server
npm run build    # build the production bundle
npm run preview  # preview the built app
npm run lint     # run TypeScript checks
npm run clean    # remove dist and generated server artifacts
```

## Data Configuration

Portfolio content is stored in:

- `src/data/portfolioData.ts`

This file contains personal info, skills, experience, workflow steps, and fallback project data. Updating it is the main way to customize the content for a new portfolio owner.

## Customization

To personalize the portfolio for a different person or brand:

1. Update personal details in `src/data/portfolioData.ts`
2. Replace logo, profile text, and social links in the relevant component files
3. Add or modify project data in the portfolio data file
4. Adjust theme colors in `src/index.css` or component classes

## Deployment

This site is compatible with static hosting platforms such as:

- Vercel
- Netlify
- GitHub Pages

For Vite-based deployment, a standard production build is generated with:

```bash
npm run build
```

Then deploy the contents of the `dist` folder.

## Contact

- Name: Ajay Kumar
- Email: coderajay391@gmail.com
- Phone: +91 9129578180
- Location: Gorakhpur, Uttar Pradesh, India
- GitHub: https://github.com/coderajay391

## License

This project is for personal portfolio use and is not officially licensed for commercial redistribution unless specified otherwise.

## Notes

This repository is a portfolio website that reflects a developer-focused profile, and it is easy to adapt for personal branding, freelancing, or professional showcasing.
