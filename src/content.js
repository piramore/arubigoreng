/*
 * ============================================================
 *  EDIT ME — all site content lives here.
 *  `npm run dev` hot-reloads on save.
 * ============================================================
 */
export const SITE = {
  handle: "arubigoreng",
  name: "Ubi Goreng Cilembu",
  bio: "taking pictures · doing tech stuff",
  status: "building small useful things",
  location: "Jakarta, ID",

  // Sticky note under your profile.
  headline: "since you're here, check out my stuff!",

  // 12x12 pixel avatar. Each character maps to a colour in `palette`.
  // "." is transparent. Draw your own!
  avatar: {
    palette: {
      k: "#1b1b1f",
      h: "#3b2a20",
      s: "#f2c79b",
      e: "#1b1b1f",
      p: "#ff8f8f",
      m: "#c0392b",
      c: "#2e4d43",
    },
    pixels: [
      "...kkkkkk...",
      "..khhhhhhk..",
      ".khhhhhhhhk.",
      ".khsssssshk.",
      ".kssssssssk.",
      ".ksesssessk.",
      ".kpsssssspk.",
      ".kssmmmmssk.",
      "..kssssssk..",
      "...kkkkkk...",
      "..kcccccck..",
      ".kcccccccck.",
    ],
  },

  // Big stacked buttons at the top. `tag` = short badge text (max ~3 chars).
  featured: [
    { tag: "lab", label: "Check photo metadata", url: "exiflab/" }, // built from ../exiflab
    { tag: "new", label: "Read my latest paper", url: "#" },
    { tag: "cv", label: "Download my CV", url: "cv.pdf" }, // put cv.pdf in /public
    { tag: "@", label: "Email me", url: "mailto:hello@example.com" },
  ],

  // Square icon row. `icon`: a name from src/components/icons.js, or use `tag` for short text.
  socials: [
    { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/arubigoreng" },
    { icon: "x", label: "X", url: "https://x.com/arubigoreng" },
    { icon: "pixieset", label: "Pixieset", url: "https://arubigoreng.pixieset.com" },
  ],

  // Latest Instagram posts. `feedUrl` is a JSON feed URL from https://behold.so
  // (looks like https://feeds.behold.so/xxxx). Empty = only the Instagram button shows.
  instagram: {
    feedUrl: "https://feeds.behold.so/JgAQdXTLNWlzWh50Y0my",
    profileUrl: "https://www.instagram.com/arubigoreng",
    count: 6,
  },

  // Camera gear, one box per group. `color`: sky | sun | leaf | rose
  gear: [
    {
      title: "Cameras",
      color: "sky",
      items: ["Fujifilm X-T5", "Sony a7R II", "Fujica ST801", "Yashica Lynx-14E", "Fujifilm SL-10"],
    },
    {
      title: "X Lenses",
      color: "sun",
      items: [
        "Fujifilm XC 50-230mm f/4.5-6.7 OIS",
        "TTArtisan AF 27mm f/2.8",
        "Sigma 56mm f/1.4 DC DN",
        "Fujifilm XF 16mm f/1.4 R WR",
        "Viltrox AF 25mm f/1.7 Air",
      ],
    },
    {
      title: "M42 Lenses",
      color: "rose",
      items: [
        "Helios 44M-4 58mm f/2",
        "Yashica Auto Yashinon 5cm f/2",
        "EBC Fujinon 50mm f/1.4",
        "Pentax Super-Takumar 50mm f/1.4 (7-element)",
      ],
    },
  ],

  // Plain list at the bottom.
  otherLinks: [
    { label: "Blog", url: "#" },
    { label: "Talks & slides", url: "#" },
    { label: "Uses / setup", url: "#" },
  ],
};
