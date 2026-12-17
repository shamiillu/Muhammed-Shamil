# SHAMIL — Visuals in Motion (Portfolio)

Portfolio website for **Muhammed Shamil** — Video Editor, Visual Creator & Graphic Designer based in Kerala, India.

## Folder Structure

- `index.html` — Main semantic HTML document
- `css/styles.css` — Dark editorial stylesheet, typography, film grain & responsive layout
- `js/main.js` — Interactive gallery, video/image lightbox, custom cursor, and live project studio
- `data/portfolio-data.js` — **Primary editable config** for your personal links, hero video, and projects
- `assets/images/` — Drop your project thumbnails, posters, and brand mockups here
- `assets/videos/` — Drop your `.mp4` / `.webm` showreels and Instagram Reels here

## Quick Customization

1. **Add Hero Background Video**:
   Drop a looping `.mp4` in `assets/videos/showreel.mp4` and set `backgroundVideo: "assets/videos/showreel.mp4"` in `data/portfolio-data.js`.
2. **Update Contact Links**:
   Open `data/portfolio-data.js` and edit the `contact.channels` entries for Instagram, Email, Behance, YouTube, and WhatsApp.
3. **Add / Edit Projects**:
   Either edit the `projects` array directly in `data/portfolio-data.js`, or open `index.html` in a browser and click **`[ + MANAGE PROJECTS ]`** in the header to upload local video/image previews and export the updated JSON.
