/**
 * ============================================================================
 * SHAMIL PORTFOLIO — EDITABLE CONTENT & PROJECT CONFIGURATION
 * ============================================================================
 * Edit this file to update your personal links, hero background video,
 * skills, Urban Edge branding assets, or add/replace projects.
 *
 * HOW TO ADD YOUR OWN VIDEOS & IMAGES:
 * 1. Drop your .mp4/.webm videos or .jpg/.png/.webp thumbnails into:
 *      assets/videos/   and   assets/images/
 * 2. Update the `mediaSrc`, `thumbnail`, and `externalUrl` fields below.
 * 3. You can also click "[ + MANAGE PROJECTS ]" directly on the website
 *    to upload local previews, edit entries live, and export updated JSON.
 */

window.PORTFOLIO_DATA = {
  identity: {
    brandMark: "shämil",
    wordmarkFull: "SHAMIL",
    name: "Muhammed Shamil",
    shortName: "Shamil",
    role: "Video Editor | Visual Creator | Graphic Designer",
    location: "Kerala, India",
    approach: "Turning ordinary moments into extraordinary visuals.",
    hero: {
      headingLine1: "SHAMIL —",
      headingLine2: "VISUALS",
      headingLine3: "IN MOTION.",
      splitRightLine1: "TURNING",
      splitRightLine2: "ORDINARY",
      splitRightLine3: "INTO CINEMA",
      subheading:
        "Creating visuals, shaping stories, and capturing moments through a creative lens.",
      microCaptionLeft:
        "KERALA, INDIA — INDEPENDENT VISUAL STORYTELLER, VIDEO EDITOR & GRAPHIC DESIGNER.",
      microCaptionRight:
        "CRAFTING FRAMES THAT FEEL AS INTENTIONAL AS THEY LOOK.",
      // Replace with your own looping .mp4 (e.g. "assets/videos/showreel.mp4")
      backgroundVideo: "",
      // Fallback high-contrast editorial portrait
      backgroundImage: "assets/images/hero-portrait.jpg"
    },
    about: {
      headline:
        "CREATING VISUALS THAT FEEL AS INTENTIONAL AS THEY LOOK.",
      paragraph1:
        "I'm Shamil, a creative enthusiast passionate about video editing, visual storytelling, graphic design, and fashion aesthetics. I enjoy experimenting with visuals, exploring creative techniques, and transforming simple ideas into engaging experiences.",
      paragraph2:
        "From cinematic edits and motion graphics to streetwear-inspired visuals and branding, I believe every frame has a story worth telling.",
      moodboardImages: [
        {
          src: "assets/images/cinema-still.jpg",
          caption: "01 / CINEMATIC FRAMING",
          tag: "35MM GRAIN & MOOD"
        },
        {
          src: "assets/images/fashion-lookbook.jpg",
          caption: "02 / STREETWEAR AESTHETICS",
          tag: "EDITORIAL DIRECTION"
        }
      ]
    }
  },

  skills: [
    {
      id: "video-editing",
      number: "01",
      title: "VIDEO EDITING",
      tagline: "PACING, RHYTHM & CINEMA",
      visualType: "wave",
      description:
        "Precision timeline storytelling engineered for emotional rhythm, seamless transitions, and film-grade colour.",
      items: [
        "Adobe Premiere Pro",
        "DaVinci Resolve",
        "Cinematic editing",
        "Instagram Reels",
        "Colour grading",
        "Sound design",
        "Transitions and visual effects"
      ]
    },
    {
      id: "motion-graphics",
      number: "02",
      title: "MOTION GRAPHICS",
      tagline: "KINETIC TYPE & VFX",
      visualType: "lens",
      description:
        "Dynamic kinetic typography, tracked 3D callouts, and bespoke compositing that elevate visual narratives.",
      items: [
        "Adobe After Effects",
        "Motion design",
        "Visual effects",
        "Object tracking",
        "Typography animation"
      ]
    },
    {
      id: "graphic-design",
      number: "03",
      title: "GRAPHIC DESIGN",
      tagline: "EDITORIAL & DIGITAL PRINT",
      visualType: "beams",
      description:
        "Bold monochrome compositions, textured print posters, photo manipulation, and distinctive visual systems.",
      items: [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Poster design",
        "Social media creatives",
        "Photo manipulation",
        "Branding and logo concepts"
      ]
    },
    {
      id: "creative-direction",
      number: "04",
      title: "CREATIVE DIRECTION",
      tagline: "CONCEPT TO FINAL FRAME",
      visualType: "halftone",
      description:
        "End-to-end aesthetic vision uniting streetwear culture, styling, composition, and modern visual identity.",
      items: [
        "Visual storytelling",
        "Fashion content",
        "Streetwear aesthetics",
        "Creative concepts",
        "Cinematic composition"
      ]
    }
  ],

  categories: [
    {
      id: "all",
      label: "ALL WORK",
      description: "Complete curated archive of edits, fashion reels, motion graphics, and brand design."
    },
    {
      id: "cinematic-edits",
      label: "Cinematic Edits",
      description: "Cinematic sequences, transitions, colour grading, and storytelling."
    },
    {
      id: "fashion-streetwear",
      label: "Fashion & Streetwear",
      description: "Outfit videos, fit-check reels, fashion edits, and styling visuals."
    },
    {
      id: "social-media",
      label: "Social Media Content",
      description: "Instagram Reels, promotional edits, and short-form content."
    },
    {
      id: "motion-graphics",
      label: "Motion Graphics",
      description: "Animated typography, effects, and creative compositions."
    },
    {
      id: "graphic-design",
      label: "Graphic Design",
      description: "Posters, digital artwork, and social media designs."
    },
    {
      id: "branding-identity",
      label: "Branding & Identity",
      description: "Logo concepts, brand identities, and visual design systems."
    }
  ],

  /**
   * EDITABLE PROJECT PLACEHOLDERS
   * Each project supports:
   * - mediaType: "video" | "image"
   * - mediaSrc: path to .mp4/.webm or high-res image (or external video URL)
   * - thumbnail: path to preview image
   * - externalUrl: link to Instagram Reel, YouTube, Behance, or Drive
   * - isPlaceholder: true (shows an editable badge so you know which slots to fill)
   */
  projects: [
    {
      id: "monsoon-nocturne",
      title: "MONSOON NOCTURNE",
      category: "cinematic-edits",
      categoryLabel: "Cinematic Edits",
      year: "2026",
      role: "EDITING / COLOUR GRADING / SOUND",
      tools: ["DaVinci Resolve", "Premiere Pro"],
      duration: "01:45",
      mediaType: "image",
      mediaSrc: "assets/images/cinema-still.jpg",
      thumbnail: "assets/images/cinema-still.jpg",
      externalUrl: "#contact",
      description:
        "Atmospheric night sequence shot across Kerala's rain-slicked streets. Graded with deep charcoal shadows, halation emulation, and layered foley sound design.",
      isPlaceholder: true
    },
    {
      id: "concrete-fit-check",
      title: "CONCRETE FIT-CHECK // 04",
      category: "fashion-streetwear",
      categoryLabel: "Fashion & Streetwear",
      year: "2026",
      role: "DIRECTION / CAMERA / EDIT",
      tools: ["Premiere Pro", "After Effects"],
      duration: "00:38",
      mediaType: "image",
      mediaSrc: "assets/images/fashion-lookbook.jpg",
      thumbnail: "assets/images/fashion-lookbook.jpg",
      externalUrl: "#contact",
      description:
        "High-tempo streetwear lookbook reel built around speed-ramped camera whips, beat-synced hard cuts, and clean editorial title overlays.",
      isPlaceholder: true
    },
    {
      id: "kinetic-drop-reel",
      title: "DROP 01 PROMO REEL",
      category: "social-media",
      categoryLabel: "Social Media Content",
      year: "2026",
      role: "SHORT-FORM EDIT / HOOK DESIGN",
      tools: ["Premiere Pro", "After Effects"],
      duration: "00:24",
      mediaType: "image",
      mediaSrc: "assets/images/urban-edge-showcase.jpg",
      thumbnail: "assets/images/urban-edge-showcase.jpg",
      externalUrl: "#contact",
      description:
        "Vertical 9:16 promotional reel crafted for high retention—opening with a 1.5-second visual hook, crisp sound risers, and flash-frame transitions.",
      isPlaceholder: true
    },
    {
      id: "object-track-study",
      title: "TRACKED TYPE STUDY",
      category: "motion-graphics",
      categoryLabel: "Motion Graphics",
      year: "2026",
      role: "MOTION DESIGN / 3D TRACKING",
      tools: ["After Effects", "Illustrator"],
      duration: "00:30",
      mediaType: "image",
      mediaSrc: "assets/images/motion-study.jpg",
      thumbnail: "assets/images/motion-study.jpg",
      externalUrl: "#contact",
      description:
        "Experimental motion graphics piece combining 3D planar object tracking, brutalist Swiss typography, and rhythmic optical distortion.",
      isPlaceholder: true
    },
    {
      id: "editorial-poster-series",
      title: "ARCHIVE POSTER SERIES",
      category: "graphic-design",
      categoryLabel: "Graphic Design",
      year: "2025",
      role: "ART DIRECTION / PRINT & DIGITAL",
      tools: ["Photoshop", "Illustrator"],
      duration: "SERIES OF 06",
      mediaType: "image",
      mediaSrc: "assets/images/poster-series.svg",
      thumbnail: "assets/images/poster-series.svg",
      externalUrl: "#contact",
      description:
        "Monochrome poster series exploring raw halftone textures, photocopier grain, and architectural grid typography for independent music & fashion drops.",
      isPlaceholder: true
    },
    {
      id: "urban-edge-identity",
      title: "URBAN EDGE APPAREL",
      category: "branding-identity",
      categoryLabel: "Branding & Identity",
      year: "2026",
      role: "BRAND IDENTITY / PACKAGING",
      tools: ["Illustrator", "Photoshop"],
      duration: "FULL SYSTEM",
      mediaType: "image",
      mediaSrc: "assets/images/urban-edge-showcase.jpg",
      thumbnail: "assets/images/urban-edge-showcase.jpg",
      externalUrl: "#branding",
      description:
        "Complete streetwear visual identity system covering custom logotypes, garment graphics, woven hang tags, and social launch templates.",
      isPlaceholder: false
    }
  ],

  brandingShowcase: {
    name: "URBAN EDGE",
    subtitle: "STREETWEAR CLOTHING BRAND CONCEPT",
    summary:
      "A streetwear clothing brand concept focused on imported streetwear, modern fashion, and urban culture—built around stark monochrome contrast, utilitarian garment tags, and raw editorial graphics.",
    heroImage: "assets/images/urban-edge-showcase.jpg",
    palette: [
      { name: "VOID BLACK", hex: "#060606", role: "Primary Garment / Canvas" },
      { name: "ASPHALT CHARCOAL", hex: "#141414", role: "Surface / Shadow Layer" },
      { name: "CONCRETE GREY", hex: "#7A7A7A", role: "Technical Spec / Metadata" },
      { name: "RAW OFF-WHITE", hex: "#EAEAE6", role: "Primary Ink / Typography" },
      { name: "CHALK BONE", hex: "#CFCBC4", role: "Woven Label / Hang Tag" }
    ],
    deliverables: [
      "Logo concepts & stencil wordmarks",
      "Brand identity & grid system",
      "Monochrome colour palettes",
      "Oversized clothing back-print graphics",
      "Woven hang tags & packaging mockups",
      "Streetwear promotional campaign visuals"
    ]
  },

  philosophy: [
    "Every frame tells a story.",
    "Create beyond the ordinary.",
    "Visuals speak louder.",
    "Inspired by moments, driven by creativity.",
    "It's not just editing. It's storytelling."
  ],

  contact: {
    heading: "LET'S CREATE SOMETHING DIFFERENT.",
    description:
      "Have a creative idea, project, or collaboration in mind? Let's bring it to life.",
    // Replace these placeholders with your exact handles & URLs
    channels: [
      {
        label: "INSTAGRAM",
        handle: "@shamil.visuals",
        url: "https://instagram.com/your_instagram_handle",
        placeholderNote: "Edit Instagram URL in data/portfolio-data.js"
      },
      {
        label: "EMAIL",
        handle: "shamil.visuals@example.com",
        url: "mailto:shamil.visuals@example.com",
        placeholderNote: "Edit Email address in data/portfolio-data.js"
      },
      {
        label: "BEHANCE",
        handle: "behance.net/shamil",
        url: "https://www.behance.net/your_behance_profile",
        placeholderNote: "Edit Behance URL in data/portfolio-data.js"
      },
      {
        label: "YOUTUBE",
        handle: "youtube.com/@shamil",
        url: "https://www.youtube.com/@your_youtube_channel",
        placeholderNote: "Edit YouTube URL in data/portfolio-data.js"
      },
      {
        label: "WHATSAPP",
        handle: "+91 00000 00000",
        url: "https://wa.me/910000000000",
        placeholderNote: "Edit WhatsApp number in data/portfolio-data.js"
      }
    ]
  },

  footer: {
    title: "SHAMIL — CREATIVE VISUALS.",
    tagline: "Designed with creativity. Built with passion.",
    copyright: "© 2026 MUHAMMED SHAMIL. KERALA, INDIA. ALL RIGHTS RESERVED."
  }
};
