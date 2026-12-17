/**
 * ============================================================================
 * DHANEESH PORTFOLIO — EASY PROJECT CONFIGURATION
 * ============================================================================
 * To add a new project:
 *   1. Drop your image/thumbnail into `assets/projects/`
 *   2. Add a new object to `PORTFOLIO_PROJECTS` below
 *   3. Save and refresh the browser!
 *
 * Categories supported:
 *   - "Cinematic Edits"
 *   - "Motion Graphics"
 *   - "Poster Designs"
 *   - "Christmas Campaign Designs"
 *   - "Nature & Travel Edits"
 *   - "Social Media Reels"
 *   - "Football Edits"
 * ============================================================================
 */

window.PORTFOLIO_CATEGORIES = [
  "All",
  "Christmas Campaign Designs",
  "Cinematic Edits",
  "Motion Graphics",
  "Poster Designs",
  "Nature & Travel Edits",
  "Social Media Reels",
  "Football Edits"
];

window.PORTFOLIO_PROJECTS = [
  {
    id: "santa-software-gifts",
    title: "Santa & Creative Software Gift Boxes",
    category: "Christmas Campaign Designs",
    featured: true,
    aspect: "landscape",
    image: "assets/projects/santa-software-gifts.jpg",
    fallbackHint: "Place your original Santa & 4 Software Gift Boxes artwork at assets/projects/santa-software-gifts.jpg",
    tools: ["Adobe Photoshop", "Graphic Design"],
    year: "2026",
    summary: "Featured Christmas campaign artwork showcasing Santa with four creative software gift boxes, crafted with festive depth, lighting balance, and clean compositing."
  },
  {
    id: "animation-campus-christmas",
    title: "The Animation Campus — Christmas Campaign",
    category: "Christmas Campaign Designs",
    featured: true,
    aspect: "landscape",
    image: "assets/projects/animation-campus-christmas.jpg",
    fallbackHint: "Place your original purple-themed Animation Campus Christmas artwork at assets/projects/animation-campus-christmas.jpg",
    tools: ["Adobe Photoshop", "Poster Design"],
    year: "2026",
    summary: "Purple-themed festive campaign artwork for The Animation Campus featuring Santa and the campus building, blending atmospheric violet lighting with holiday storytelling."
  },
  {
    id: "night-drive-grade",
    title: "Midnight Coastal Sequence",
    category: "Cinematic Edits",
    featured: false,
    aspect: "landscape",
    image: "assets/projects/cinematic-edit.jpg",
    tools: ["DaVinci Resolve", "Adobe Premiere Pro"],
    year: "2026",
    summary: "Moody night-drive visual edit focused on pacing, sound-driven cuts, anamorphic highlights, and deep obsidian-violet colour grading."
  },
  {
    id: "kinetic-obsidian-motion",
    title: "Kinetic Typography & Glass Motion",
    category: "Motion Graphics",
    featured: false,
    aspect: "landscape",
    image: "assets/projects/motion-graphics.svg",
    tools: ["Adobe After Effects", "Typography Animation"],
    year: "2026",
    summary: "Smooth keyframed motion graphics study pairing rhythmic kinetic typography, clean easing curves, and dark glassmorphism depth."
  },
  {
    id: "monolith-editorial-poster",
    title: "Obsidian Monolith Visual Poster",
    category: "Poster Designs",
    featured: false,
    aspect: "portrait",
    image: "assets/projects/poster-design.jpg",
    tools: ["Adobe Photoshop", "Graphic Design"],
    year: "2026",
    summary: "High-contrast graphic poster exploration combining brutalist composition, typographic hierarchy, and deep purple studio lighting."
  },
  {
    id: "kerala-dusk-travel",
    title: "Kerala Dusk — Misty Horizons",
    category: "Nature & Travel Edits",
    featured: false,
    aspect: "landscape",
    image: "assets/projects/nature-travel.jpg",
    tools: ["DaVinci Resolve", "Adobe Premiere Pro"],
    year: "2026",
    summary: "Atmospheric travel and nature edit capturing misty hills and twilight reflections with natural transitions and rich tonal grading."
  },
  {
    id: "matchday-velocity-edit",
    title: "Floodlight Velocity — Football Edit",
    category: "Football Edits",
    featured: false,
    aspect: "landscape",
    image: "assets/projects/football-edit.jpg",
    tools: ["Adobe After Effects", "Adobe Premiere Pro"],
    year: "2026",
    summary: "High-energy football visual edit built around beat-synced speed ramps, impact shakes, and stadium night-light contrast."
  },
  {
    id: "neon-pulse-reels",
    title: "Vertical Rhythm — Reel Cuts",
    category: "Social Media Reels",
    featured: false,
    aspect: "portrait",
    image: "assets/projects/social-reel.jpg",
    tools: ["CapCut", "Adobe Premiere Pro", "Adobe After Effects"],
    year: "2026",
    summary: "Fast-paced vertical reel storytelling engineered for high retention with seamless whip transitions, clean captions, and dynamic sound design."
  }
];
