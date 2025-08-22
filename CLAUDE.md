# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This repository contains two AI/ML frameworks developed by Servando Torres:

1. **AI Prioritization Framework** - A strategic high-level framework for evaluating and prioritizing AI use cases based on impact and effort
2. **ML Implementation Framework** - A low-level framework for ML teams to guide implementation (currently under development)

The main application is a Next.js web app that provides an interactive AI use case prioritization tool with quadrant visualization.

## Development Commands

### AI Prioritization Framework (Next.js App)
```bash
# Navigate to the main application
cd ai-framework-demo

# Install dependencies
npm install

# Start development server with turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Root Project Build System
```bash
# Build embeddable version
npm run build:embed
```

## Architecture

### Main Application Structure (`ai-framework-demo/`)
- **Framework**: Next.js 15 with React 19 and TypeScript
- **Styling**: Tailwind CSS with PostCSS
- **Charts**: Recharts library for quadrant visualization
- **API Routes**: 
  - `/api/log` - Logging system for use case submissions
  - `/api/logs` - Retrieve logged submissions
  - `/api/test` - Test endpoint
- **Components**:
  - `AIPrioritizationFramework.tsx` - Main application component
  - `QuadrantChart.tsx` - Impact/Effort matrix visualization
  - `UseCaseForm.tsx` - Form for adding/editing use cases
- **Pages**:
  - `/` - Main framework interface
  - `/logs` - View submission logs (with Suspense boundary for useSearchParams)

### Core Framework Logic
The framework evaluates use cases in four quadrants:
- **Quick Wins**: High Impact (≥5), Low Effort (<5)
- **Strategic Projects**: High Impact (≥5), High Effort (≥5) 
- **Fill Ins**: Low Impact (<5), Low Effort (<5)
- **Maybes**: Low Impact (<5), High Effort (≥5)

Priority scoring algorithm:
- Impact weighted at 70% (0.7)
- Effort inverted (10 - effort) and weighted at 30% (0.3)
- Final score = (Impact × 0.7) + ((10 - Effort) × 0.3)

### Key Features
- Interactive quadrant chart visualization
- Use case management (add, edit, delete)
- Priority score calculation and ranking
- Implementation type tracking
- Secure logging system for submissions
- Responsive design with dark/light theme support
- Social media integration capabilities

## Deployment

### Production Deployment
- Live demo: https://ai-framework-demo.vercel.app/
- Deploy to Vercel: `vercel --prod` from ai-framework-demo directory

### Webflow Integration
Both frameworks can be embedded in Webflow sites using iframe elements pointing to the deployed Vercel application.

## Development Notes

- Uses modern Next.js features including turbopack for fast development
- TypeScript for type safety
- ESLint configuration for code quality
- Responsive layout with modern design elements
- The logs page uses Suspense boundary to handle useSearchParams properly
- Build system supports creating embeddable versions via esbuild