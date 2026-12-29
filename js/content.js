/*
 * ============================================================
 *  EDIT ME — all site content lives here.
 *  No build step: change values, save, refresh the browser.
 * ============================================================
 */
window.SITE = {
  handle: "arubigoreng",
  name: "Your Name",
  role: "engineer · researcher · tinkerer",
  location: "Jakarta, ID",
  status: "building small useful things",
  bio:
    "I make software, write about what I learn, and keep a messy notebook of half-finished ideas. This page is that notebook, tidied up a little.",
  email: "hello@example.com",

  // Lines printed by the boot sequence at the top of the page.
  boot: [
    "booting arubigoreng.os v1.0 ...",
    "loading branding ........ ok",
    "mounting /links ......... ok",
    "indexing /publications .. ok",
    "ready. type `help` below.",
  ],

  // 12x12 pixel avatar. Each character maps to a colour in `palette`.
  // "." is transparent. Draw your own!
  avatar: {
    palette: {
      k: "var(--ink)",
      h: "#3b2a20",
      s: "#f2c79b",
      e: "#1b1b1f",
      p: "#ff8f8f",
      m: "#c0392b",
      c: "var(--accent)",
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

  // `tag` is a short code shown in the pixel badge (max ~3 chars).
  links: [
    { tag: "gh", label: "GitHub", url: "https://github.com/arubigoreng" },
    { tag: "in", label: "LinkedIn", url: "https://www.linkedin.com/in/arubigoreng" },
    { tag: "x", label: "X / Twitter", url: "https://x.com/arubigoreng" },
    { tag: "gs", label: "Google Scholar", url: "https://scholar.google.com/" },
    { tag: "cv", label: "Résumé (PDF)", url: "cv.pdf" },
    { tag: "@", label: "Email", url: "mailto:hello@example.com" },
  ],

  // Your name inside `authors` is highlighted automatically (matched against `name` above).
  publications: [
    {
      year: 2026,
      title: "A Pixel-Perfect Paper Title Goes Here",
      authors: "Your Name, Co Author, Another Author",
      venue: "Proceedings of Some Conference (CONF '26)",
      links: { pdf: "#", doi: "#", code: "#" },
      bibtex:
        "@inproceedings{yourname2026pixel,\n  title={A Pixel-Perfect Paper Title Goes Here},\n  author={Name, Your and Author, Co and Author, Another},\n  booktitle={CONF},\n  year={2026}\n}",
    },
    {
      year: 2025,
      title: "Notes on Building Things That Last",
      authors: "Co Author, Your Name",
      venue: "Journal of Imaginary Results, vol. 4",
      links: { pdf: "#", doi: "#" },
      bibtex: "",
    },
    {
      year: 2024,
      title: "A Blog Post That Turned Into a Workshop Paper",
      authors: "Your Name",
      venue: "Workshop on Scratchpads @ CONF '24",
      links: { pdf: "#" },
      bibtex: "",
    },
  ],

  projects: [
    {
      name: "pixelpad",
      desc: "Tiny in-browser scratchpad that saves to localStorage.",
      tags: ["js", "tool"],
      url: "#",
    },
    {
      name: "nasi-cli",
      desc: "Command-line recipe finder. Mostly fried rice.",
      tags: ["go", "cli"],
      url: "#",
    },
    {
      name: "dot-matrix",
      desc: "Render any image as a dot-matrix printout.",
      tags: ["python", "fun"],
      url: "#",
    },
  ],

  // Short scribbles shown as sticky notes.
  notes: [
    "todo: write more, ship more.",
    "ideas are cheap. notebooks are cheaper.",
    "currently reading: something good.",
  ],
};
