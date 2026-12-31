/* =========================================================================
   ALL SITE CONTENT LIVES HERE. Edit this file; the pages read from it.

   Every project and skill takes the same optional fields:
     year, tags[]          shown as small labels
     cover                 image used on the overview tile (falls back to the video poster)
     video                 { src, poster, w, h }  the main clip (plays inline, muted, looping)
                           or { type: "youtube", id: "..." }
     description[]         paragraphs. Leave out until written; nothing is shown in its place.
     role, tools, team     short strings for the facts list
     gallery[]             photos { src, w, h, caption? } and clips { video, poster, w, h, caption? }
     related[]             (skills) project slugs to link to
     featured              (projects) a double-width tile on the overview
     start, end            (projects) e.g. "Jan 2024", "Apr 2024"; shown in place of year. No end -> "now"
     soon, eta             (projects) a plain grey "Coming soon" tile; eta e.g. "late Feb 2027"
   w and h are the pixel size of the file; they stop the page jumping while media loads.

   NOTE (2026-11-24): the FIRST Robotics media was sorted by what is visible in the footage
   (game pieces, the "March 5, 2024" post date, team number 8840 on the bumpers). Check that
   each clip sits under the right year, and that the skills pages borrow sensible clips.
   ========================================================================= */

window.SITE = {
  name: "Jacob Wilson",
  kicker: "Engineering · UTS, Sydney",
  email: "thejacobzwilson@gmail.com",
  // "Text me" row: the number comes from services/contact-api after a Cloudflare Turnstile
  // check, so it is never in this file. Either value empty -> the row is hidden.
  contactApi: "",          // e.g. "https://contact-api-production.up.railway.app"
  turnstileSiteKey: "",    // public site key from Cloudflare Turnstile
  github: "https://github.com/CaptainBertie",
  linkedin: "https://www.linkedin.com/in/jacob-wilson-a0ab60235/",
  headshot: "assets/headshot.jpg",        // missing file -> neutral placeholder
  // Public read-only feed for the Acacia live panel (Railway service `publicFeed` in the
  // acacia project). Empty -> the panel is left out and the page shows text only.
  acaciaFeed: "https://publicfeed-production.up.railway.app/v1/acacia",
  // Home-page reel behind the Projects tile: one 32 s square loop, 18 real shots, graded and upscaled.
  // `small` is the same loop at 960 px, for tiles that need no more than that.
  heroClips: [
    {"src": "assets/hero/reel.mp4?v=12", "small": "assets/hero/reel-960.mp4?v=12", "poster": "assets/hero/reel-poster.jpg?v=12", "w": 1440, "h": 1440},
  ],
};

/* Newest first: the overview tiles, the chip rail and the pager all follow this order. */
window.PROJECTS = [
  {
    slug: "rugg-deck",
    title: "Rugg-deck",
    soon: true,
    eta: "late Feb 2027",
    tags: [],
  },
  {
    slug: "d-sentry",
    title: "D-Sentry",
    year: "2026",
    tags: ["Mechanical", "Electronics"],
    description: ["A pan-and-tilt rig driven by stepper motors through planetary gearboxes, with flywheel motors run from an L298N driver and an Arduino CNC shield."],
    cover: "assets/projects/d-sentry/ai-1.jpg",
    hero: [
      {"src": "assets/projects/d-sentry/ai-2.jpg", "w": 2000, "h": 1501},
      {"src": "assets/projects/d-sentry/ai-1.jpg", "w": 2000, "h": 1501},
      {"src": "assets/projects/d-sentry/ai-3.jpg", "w": 2000, "h": 1501},
    ],
  },
  {
    slug: "acacia-financial",
    title: "Acacia Financial",
    year: "2026",
    tags: ["Software", "Live"],
    live: true,
    cover: "assets/projects/acacia-financial/cover.jpg?v=3",
    description: [
      "Acacia is a bot that trades real money on Kalshi, a US exchange where people buy and sell yes-or-no contracts. It trades one question, asked every 15 minutes: will Bitcoin finish the window above a set price? A winning contract pays $1. A losing one pays nothing.",
      "Every second the bot reads the market and the price Kalshi settles on, works out the chance that each side wins, and buys only when the market asks less than that chance is worth. It sizes each bet from its own bankroll, then waits for the window to settle and books the result.",
      "To build it I wrote a recorder that saves every change to the market, so I could replay a month of trading and test each idea before it touched money. The pricing rests on probability and statistics. The bot itself is Python, reads live data over websockets and sends orders within tens of milliseconds. It runs on Railway, keeps its records in cloud storage, and stops itself when a feed goes quiet or losses pile up.",
    ],
    tools: "Python, asyncio, SQLite, Parquet, Railway",
  },
  {
    slug: "tri-filter",
    title: "Tri-Filter",
    year: null,
    tags: [],
    cover: "assets/projects/tri-filter/black-3q.jpg",
    gallery: [
      {"src": "assets/projects/tri-filter/black-3q.jpg", "w": 1537, "h": 1023},
    ],
  },
  {
    slug: "tradie-tech",
    title: "Tradie Tech",
    year: "2026",
    tags: ["Software"],
    logo: "assets/projects/tradie-tech/logo.svg",
    cover: "assets/projects/tradie-tech/backer-poster.jpg",
    tileVideo: "assets/projects/tradie-tech/backer.mp4",
    description: ["A web app for tradespeople, built in a design sprint around one job: turning a customer's phone call into a booked job with one tap."],
  },
  {
    slug: "unsw-water-pump",
    title: "UNSW Water Pump",
    year: null,
    start: "Feb 2025", end: "May 2025",   // UNSW Term 1, 2025
    tags: ["UNSW"],
    cover: "assets/projects/unsw-water-pump/cover.jpg",
  },
  {
    slug: "drone-guide",
    title: "Make To the Skies",
    year: null,
    start: "Jan 2024", end: "May 2024",   // senior capstone, Bay School semester 2
    tags: [],
    description: ["Full guide: https://droneguide.readthedocs.io/en/latest/index.html"],
    cover: "assets/projects/drone-guide/ai-3.jpg",
    hero: [
      {"src": "assets/projects/drone-guide/ai-2.jpg", "w": 2000, "h": 1332},
      {"src": "assets/projects/drone-guide/ai-1.jpg", "w": 2000, "h": 1332},
      {"src": "assets/projects/drone-guide/ai-3.jpg", "w": 2000, "h": 1332},
    ],
  },
  {
    slug: "frc-2024",
    title: "FIRST Robotics 2024",
    year: "2024",
    start: "Jan 2024", end: "Apr 2024",   // kickoff 6 Jan to end of Worlds (Houston) 20 Apr
    tags: ["Crescendo", "Team 8840"],
    video: {"src": "assets/projects/frc-2024/curated/montage.mp4", "poster": "assets/projects/frc-2024/curated/montage-poster.jpg", "w": 960, "h": 960},
    split: true,
    cover: "assets/projects/frc-2024/curated/bento-cover.webp",
    gallery: [
      {"src": "assets/projects/frc-2024/curated/endgame-climb.jpg", "w": 1600, "h": 900},
      {"src": "assets/projects/frc-2024/curated/team-awards.jpg", "w": 1600, "h": 1200},
      {"video": "assets/projects/frc-2024/curated/climb-test.mp4", "poster": "assets/projects/frc-2024/curated/climb-test-poster.jpg", "w": 960, "h": 960},
      {"video": "assets/projects/frc-2024/curated/shooter-test.mp4", "poster": "assets/projects/frc-2024/curated/shooter-test-poster.jpg", "w": 960, "h": 960},
      {"src": "assets/projects/frc-2024/curated/houston-pit.jpg", "w": 848, "h": 480},
      {"src": "assets/projects/frc-2024/curated/houston-arena.jpg", "w": 1600, "h": 1200},
      {"src": "assets/projects/frc-2024/curated/einstein-setup.jpg", "w": 900, "h": 1600},
    ],
  },
  {
    slug: "frc-2023",
    title: "FIRST Robotics 2023",
    year: "2023",
    start: "Jan 2023", end: "Apr 2023",   // kickoff 7 Jan to end of Silicon Valley Regional 8 Apr
    tags: ["Charged Up", "Team 8840"],
    featured: true,
    video: {"src": "assets/projects/frc-2023/curated/bay-robotics-hero.mp4", "poster": "assets/projects/frc-2023/curated/bay-robotics-hero-poster.jpg", "w": 1280, "h": 720},
    cover: "assets/projects/frc-2023/curated/bento-cover.webp",
    gallery: [
      {"src": "assets/projects/frc-2023/curated/team-shirts.jpg", "w": 1600, "h": 1200},
      {"src": "assets/projects/frc-2023/curated/match-field.jpg", "w": 1280, "h": 720},
      {"video": "assets/projects/frc-2023/curated/scoring-practice.mp4", "poster": "assets/projects/frc-2023/curated/scoring-practice-poster.jpg", "w": 864, "h": 1080},
      {"src": "assets/projects/frc-2023/curated/robot-driver.jpg", "w": 900, "h": 1600},
      {"src": "assets/projects/frc-2023/curated/swerve-chassis.jpg", "w": 1200, "h": 1600},
      {"video": "assets/projects/frc-2023/curated/swerve-drivebase.mp4", "poster": "assets/projects/frc-2023/curated/swerve-drivebase-poster.jpg", "w": 864, "h": 1080},
      {"src": "assets/projects/frc-2023/curated/practice-field.jpg", "w": 1280, "h": 1600},
      {"src": "assets/projects/frc-2023/curated/pit-arm.jpg", "w": 1280, "h": 720},
      {"video": "assets/projects/frc-2023/curated/machining.mp4", "poster": "assets/projects/frc-2023/curated/machining-poster.jpg", "w": 864, "h": 1080},
      {"src": "assets/projects/frc-2023/curated/team-arm.jpg", "w": 1200, "h": 1600},
    ],
  },
  {
    slug: "frc-2022",
    title: "FIRST Robotics 2022",
    year: "2022",
    start: "Jan 2022", end: "Apr 2022",   // kickoff 8 Jan to end of Worlds (Houston) 23 Apr
    tags: ["Rapid React", "Team 8840"],
    video: {"src": "assets/projects/frc-2022/curated/montage.mp4", "poster": "assets/projects/frc-2022/curated/montage-poster.jpg", "w": 720, "h": 720},
    cover: "assets/projects/frc-2022/curated/bento-cover.webp",
    gallery: [
      {"src": "assets/projects/frc-2022/curated/still-robot.jpg", "w": 736, "h": 880},
      {"src": "assets/projects/frc-2022/curated/still-drive-test.jpg", "w": 870, "h": 870},
      {"video": "assets/projects/frc-2022/curated/clip-intake-test.mp4", "poster": "assets/projects/frc-2022/curated/clip-intake-test-poster.jpg", "w": 720, "h": 720},
      {"src": "assets/projects/frc-2022/curated/still-intake.jpg", "w": 512, "h": 860},
      {"src": "assets/projects/frc-2022/curated/still-field.jpg", "w": 1560, "h": 668},
      {"src": "assets/projects/frc-2022/curated/still-award.jpg", "w": 1600, "h": 1000},
    ],
  },
];

window.SKILLS = [
  {
    slug: "leadership",
    title: "Leadership",
    related: ["frc-2023", "frc-2024"],
    cover: "assets/projects/frc-2023/outreach-2.jpg",
    gallery: [
      {"video": "assets/projects/frc-2023/outreach.mp4", "poster": "assets/projects/frc-2023/outreach-2.jpg", "w": 896, "h": 482},
      {"video": "assets/skills/workshop.mp4", "poster": "assets/skills/workshop-2.jpg", "w": 916, "h": 522},
      {"src": "assets/skills/workshop-1.jpg", "w": 916, "h": 522},
      {"src": "assets/skills/workshop-3.jpg", "w": 916, "h": 522},
    ],
  },
  {
    slug: "mechanical",
    title: "Mechanical",
    related: ["frc-2023", "d-sentry"],
    cover: "assets/projects/frc-2023/arm-2.jpg",
    video: {"src": "assets/projects/frc-2023/arm.mp4", "poster": "assets/projects/frc-2023/arm-2.jpg", "w": 720, "h": 1280},
    gallery: [
      {"video": "assets/projects/frc-2023/arm-2.mp4", "poster": "assets/projects/frc-2023/arm-2-2.jpg", "w": 720, "h": 1280},
      {"video": "assets/projects/frc-2023/cube.mp4", "poster": "assets/projects/frc-2023/cube-1.jpg", "w": 1280, "h": 720},
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    related: ["frc-2022", "frc-2023"],
    cover: "assets/skills/mill-2-3.jpg",
    video: {"src": "assets/skills/mill.mp4", "poster": "assets/skills/mill-2.jpg", "w": 720, "h": 1280},
    gallery: [
      {"video": "assets/skills/mill-2.mp4", "poster": "assets/skills/mill-2-2.jpg", "w": 916, "h": 912},
      {"video": "assets/skills/cnc-router.mp4", "poster": "assets/skills/cnc-router-2.jpg", "w": 720, "h": 1280},
      {"src": "assets/skills/mill-1.jpg", "w": 720, "h": 1280},
      {"src": "assets/skills/mill-3.jpg", "w": 720, "h": 1280},
      {"src": "assets/skills/cnc-router-1.jpg", "w": 720, "h": 1280},
      {"src": "assets/skills/cnc-router-3.jpg", "w": 720, "h": 1280},
    ],
  },
  {
    slug: "software",
    title: "Software",
    related: ["acacia-financial", "tradie-tech"],
  },
  {
    slug: "wiring",
    title: "Wiring",
    related: ["frc-2022", "d-sentry"],
    cover: "assets/projects/frc-2022/build-3.jpg",
    gallery: [
      {"video": "assets/projects/frc-2022/build.mp4", "poster": "assets/projects/frc-2022/build-3.jpg", "w": 916, "h": 912},
      {"src": "assets/projects/frc-2022/build-1.jpg", "w": 916, "h": 912},
      {"src": "assets/projects/frc-2022/build-3.jpg", "w": 916, "h": 912},
    ],
  },
];

/* History: the map journey, oldest first. Each stop is a pin on the map; scrolling draws the
   path from one stop to the next and pops up its card.
     when, title, place, note   text on the card ("TBC" or empty -> left out)
     lat, lon                   where the pin goes
     span                       how much map to show on arrival, in degrees of longitude
     photos[]                   { src, w, h } shown on the card (first one large)
     project                    slug: adds a "See project" link
     label                      optional pin label (default: first part of place)
   DRAFT (Dec 2026): stops below come from the project dates. Home, school years, the move
   to Sydney and the UNSW -> UTS switch still need Jacob's real places and dates. */
window.HISTORY = [
  { when: "TBC", title: "San Francisco", place: "San Francisco, California", lat: 37.77, lon: -122.45, span: 9,
    note: "" },
  { when: "Apr 2022", title: "FIRST Worlds", place: "Houston, Texas", lat: 29.75, lon: -95.36, span: 16,
    note: "Rapid React with Team 8840. The season ended at the world championship.",
    photos: [{"src": "assets/projects/frc-2022/curated/still-award.jpg", "w": 1600, "h": 1000}],
    project: "frc-2022" },
  { when: "Apr 2023", title: "Silicon Valley Regional", place: "San Jose, California", lat: 37.33, lon: -121.89, span: 6,
    note: "Charged Up with Team 8840: a swerve drive base and a scoring arm.",
    photos: [{"src": "assets/projects/frc-2023/curated/team-shirts.jpg", "w": 1600, "h": 1200}],
    project: "frc-2023" },
  { when: "Apr 2024", title: "FIRST Worlds", place: "Houston, Texas", lat: 29.75, lon: -95.36, span: 16,
    note: "Crescendo with Team 8840, and a second trip to the world championship.",
    photos: [{"src": "assets/projects/frc-2024/curated/houston-arena.jpg", "w": 1600, "h": 1200}],
    project: "frc-2024" },
  { when: "Jan–May 2024", title: "Senior capstone", place: "San Francisco", lat: 37.77, lon: -122.45, span: 6,
    note: "Make To the Skies: a drone build and a full guide to making one.",
    photos: [{"src": "assets/projects/drone-guide/ai-2.jpg", "w": 2000, "h": 1332}],
    project: "drone-guide" },
  { when: "TBC", title: "Move to Sydney", place: "Sydney, Australia", lat: -33.87, lon: 151.21, span: 40,
    note: "" },
  { when: "Feb 2025", title: "UNSW", place: "Kensington, Sydney", lat: -33.917, lon: 151.231, span: 3.5,
    note: "First term: the water pump project.",
    photos: [{"src": "assets/projects/unsw-water-pump/cover.jpg", "w": 1800, "h": 1012}],
    project: "unsw-water-pump" },
  { when: "Now", title: "UTS", place: "Ultimo, Sydney", lat: -33.884, lon: 151.2, span: 3.5,
    note: "Studying engineering." },
];
