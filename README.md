# Portfolio Concept
I originally built this project while learning Webflow, focusing on layout, responsiveness, and visual interactions. As the design took shape, I decided to recreate it in Next.js to deepen my understanding of frontend development and animation in a React environment. This rebuild allowed me to explore how design concepts translate into code, while pushing myself to work with GSAP and fluid responsive layouts.

## Demo
[Add screenshots]

---

## Tech Stack
- Next.js (React framework)  
- TypeScript
- CSS / Tailwind

---
## Features
- **GSAP animations** - Implemented scroll-triggered and timeline-based animations to create smooth transitions and layered motion throughout the site.

- **Fluid, responsive layouts** - Focused on responsive design techniques inspired by fluid design principles rather than fixed breakpoints.

- **Custom Tailwind theme configuration** - Extended Tailwind’s default configuration to maintain consistent spacing, typography, and styling across the project.

- **Component-based structure** - Built reusable components while keeping the architecture lightweight and appropriate for a smaller project.

---
## What I Learned
- **Webflow fundamentals** - Learned how to effectively use the Webflow platform, including adding custom code, applying classes to components with clarity and intention (using BEM-style naming), and building a consistent layout system.

- **First full Next.js build** - Learned how to structure a Next.js project, handle routing, and manage client-side behaviour within a React framework.

- **GSAP in a React environment** - Practiced integrating GSAP with React components, including timelines, ScrollTrigger, and animation sequencing.

- **Fluid responsive design concepts** - Drew inspiration from Timothy Ricks’ approach to fluid responsiveness and experimented with implementing similar ideas using CSS and Tailwind.

- **Lifecycle awareness and cleanup** - Learned the importance of cleaning up animations and event listeners when components unmount to avoid performance issues.

---

## Challenges & Solutions
- **Problem:** I struggled to get each 'featured project' to overlap correctly while maintaining the same scroll duration.
  - **Solution:** Broke the animation into smaller GSAP timelines and carefully controlled scroll distances and pinning behavior, allowing each project to animate in sequence while maintaining consistent scroll timing.

- **Problem:** Coordinating multiple animations to behave exactly as intended was a major learning curve.
  - **Solution:** Spent time researching GSAP best practices, testing small isolated examples, reviewing documentation, and iterating through trial and error until the animations felt smooth and predictable.


## Run Locally
```
git clone [add github repo]
cd [folder]
npm install
npm run dev
```

## Credits / Acknowledgements
- Timothy Ricks - https://www.timothyricks.com/