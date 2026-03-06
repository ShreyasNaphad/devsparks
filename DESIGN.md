# DevSparks Agency Landing Page - Design System

This document outlines the design tokens, visual style, and component structures derived from the DevSparks Agency Landing Page Stitch project.

## 1. Global Theme
- **Color Mode**: Dark
- **Overall Vibe**: Futuristic, AI/Tech-focused, Cyberpunk-lite
- **Background**: Deep space (`#0a0a0f`) with a subtle grid pattern and ambient glowing orbs.

## 2. Typography
- **Primary / Display Font**: `Outfit` (sans-serif) for headings and paragraphs. 
- **Monospace Font**: `Fira Code` for technical details, labels, and code-like elements.

## 3. Color Palette
| Token Name | Hex Code | Usage |
|---|---|---|
| `primary` | `#00d4ff` | Primary interactive elements, glowing text, neon borders |
| `accent` | `#f59e0b` | Accent highlights, secondary focus points |
| `deep-space` | `#0a0a0f` | Main background color |
| `deep-blue` | `#1e3a8a` | Ambient background glow blobs |
| `crimson` | `#9f1239` | Ambient background glow blobs |
| `purple-glow`| `#6b21a8` | Ambient background glow blobs |

## 4. Visual Styles & Effects
- **Glassmorphism**: Used for cards, form containers, and navigation bars.
  - *Implementation approach*: `background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.1);`
- **Neon Glow**: Box shadows and text shadows applied to primary elements to create a glowing effect.
  - *Box Shadow*: `0 0 15px rgba(0, 212, 255, 0.3)`
  - *Text Glow*: `0 0 10px rgba(0, 212, 255, 0.5)`
- **Background Grid**: A subtle 40x40 grid pattern overlaying the main background to give a technical feel.
- **Ambient Blurs**: Large, highly blurred, colored circles (`mix-blend-screen`, `blur: 150px`) placed in the background to provide depth and atmosphere.

## 5. Animations & Interactions
- **Typing Effect**: A custom typing animation utilized for rotating skill tags.
- **Marquee**: An infinitely scrolling banner showing tech stack keywords (Python, Next.js, OpenAI, etc.).
- **Hover Transitions**: Group-hover effects on cards that translate the element slightly upward and increase the neon shadow intensity.

## 6. Component References
- **Header**: Fixed, glassmorphic navbar with a glowing logo.
- **Hero Section**: Centered layout with a dynamic typing label, a large gradient heading, and primary/secondary call-to-action buttons.
- **Service Cards**: Glassmorphism cards with an icon inside a semi-transparent dark rounded box. The cards have a subtle primary gradient that appears on hover.
- **Contact Form**: Housed inside a glassmorphic container, with custom styled inputs that have neon blue focus rings.
