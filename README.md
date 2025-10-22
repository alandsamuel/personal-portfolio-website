# Code Story Board - Personal Portfolio Website

A modern, responsive personal portfolio website built with React and TypeScript, showcasing professional experience, skills, and achievements.

![Preview](src/assets/touchbiz-preview.png)

## Features

- **Modern UI/UX**: Built with React.js and styled using Tailwind CSS and shadcn-ui components
- **Responsive Design**: Fully responsive across all devices
- **Interactive Sections**:
  - Hero section with personal introduction and key technologies
  - Detailed professional experience timeline
  - Comprehensive skills breakdown by category
  - Portfolio showcase
- **Performance Optimized**: Built with Vite for faster development and production builds
- **Type-Safe**: Written in TypeScript for better code quality and developer experience

## Tech Stack

- **Frontend Framework**: React.js
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: 
  - Tailwind CSS for utility-first styling
  - shadcn-ui for pre-built components
- **Icons**: Lucide React

## Getting Started

1. **Clone the repository**
   ```sh
   git clone https://github.com/alandsamuel/code-story-board.git
   cd code-story-board
   ```

2. **Install dependencies**
   ```sh
   npm install
   # or
   bun install
   ```

3. **Start development server**
   ```sh
   npm run dev
   # or
   bun run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Project Structure

```
src/
├── components/     # React components
│   ├── Experience.tsx   # Professional experience section
│   ├── Hero.tsx        # Landing section
│   ├── Portfolio.tsx   # Project showcase
│   ├── Skills.tsx      # Skills section
│   └── ui/            # UI components from shadcn
├── hooks/          # Custom React hooks
├── lib/           # Utility functions
└── pages/         # Page components
```

## Customization

You can customize the content by modifying the following files:
- `src/components/Hero.tsx` - Update personal information
- `src/components/Experience.tsx` - Modify work experience
- `src/components/Skills.tsx` - Update skills and technologies
- `src/components/Portfolio.tsx` - Add or modify portfolio projects

## License

MIT License - feel free to use this for your own portfolio!
