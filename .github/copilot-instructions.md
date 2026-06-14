# Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

This is a modern ecommerce website built with React, Vite, TypeScript, Tailwind CSS, and GSAP. The project follows these guidelines:

## Tech Stack
- **React 19** with TypeScript for the frontend
- **Vite** as the build tool
- **Tailwind CSS** for styling with dark mode support
- **GSAP** for smooth animations
- **Zustand** for state management
- **React Router** for navigation
- **Lucide React** for icons

## Project Structure
- `/src/components/` - Reusable UI components
- `/src/pages/` - Page components
- `/src/store/` - Zustand state management
- `/src/data/` - Mock data for products and categories
- `/src/types/` - TypeScript type definitions

## Features
- **Dark mode by default** with light/dark toggle
- **Anime-themed products** with high-quality demo data
- **Shopping cart** functionality with persistent state
- **Wishlist** functionality
- **Product search and filtering**
- **Responsive design** with mobile-first approach
- **GSAP animations** for smooth interactions
- **Bento grid layout** on homepage for featured products

## Code Style
- Use TypeScript for all new files
- Follow React functional component patterns with hooks
- Use Tailwind CSS classes for styling
- Implement dark mode support for all components
- Use semantic HTML and accessibility best practices
- Keep components modular and reusable

## State Management
- Use Zustand store (`useAppStore`) for global state
- Persist cart, wishlist, and theme preferences
- Handle user authentication state

## Animations
- Use GSAP for complex animations
- Use Tailwind transition classes for simple hover effects
- Implement scroll-triggered animations with ScrollTrigger

## Data
- Products are anime-themed merchandise (figures, manga, apparel, etc.)
- Categories include Figures & Collectibles, Manga & Light Novels, Apparel & Accessories, Gaming & Electronics, Home & Lifestyle
- Mock data includes pricing, ratings, reviews, and stock information
