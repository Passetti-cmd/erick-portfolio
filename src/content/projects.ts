export type Project = {
  id: string;
  title: string;
  /** One line for the list view. */
  tagline: string;
  description: string;
  /** Honest status shown on the card, e.g. "Personal project". */
  kind: string;
  topics: string[];
  stack: string[];
  /** Omitted while the code is private. */
  githubUrl?: string;
  /** Animated illustration, relative to public/projects/. */
  image: string;
  /** Takes the large slot at the top of the projects section. */
  featured?: boolean;
  problem: string;
  solution: string;
  challenges: string[];
  architecture: Record<string, string[]>;
  security: string[];
  takeaway: string;
};

export const projects: Project[] = [
  {
    id: "book-finds",
    title: "Book Finds",
    image: "book-finds.svg",
    featured: true,
    stack: [
      "TypeScript",
      "Node.js",
      "Playwright",
      "SQLite",
      "FFmpeg"
    ],
    tagline: "Works out which book discounts are real and shares them on its own.",
    description: "A bot that keeps its own price history for books, blocks suspicious prices, makes the image for each post and shares the good ones with a WhatsApp group of 30+ readers.",
    kind: "Personal project",
    topics: [
      "Automation",
      "Web scraping",
      "Media generation"
    ],
    problem: "Stores often show a big discount next to a price that was never charged. Without the history, a reader can’t tell a real drop from a fake one.",
    solution: "The bot reads offers several times a day and stores every price it sees. It compares each offer with its own history, picks the ones that pass, groups them by theme, builds the image and the text, and posts them on schedule. A private Telegram group works as the control panel.",
    challenges: [
      "Telling a real price drop from an inflated “before” price",
      "Noticing when a page layout changed, instead of saving wrong data",
      "Retrying a failed post without sending it twice",
      "Generating images and short videos with no browser involved",
      "Backing off after a block instead of insisting"
    ],
    architecture: {
      Pipeline: [
        "Scheduler",
        "Playwright collector",
        "Validation and rules",
        "Post builder"
      ],
      Data: [
        "SQLite",
        "Price history",
        "Daily backup"
      ],
      Media: [
        "sharp for images",
        "FFmpeg for video"
      ],
      Control: [
        "Telegram bot",
        "Alerts and daily summary"
      ]
    },
    security: [
      "Discounts of 90% or more are held back as suspicious",
      "Minimum interval between posts",
      "A separate check warns when the bot stops",
      "Failed pages keep a trace for debugging",
      "Secrets stay out of the repository"
    ],
    takeaway: "A complete system that I designed, built and ran on my own, where most of the work is deciding what not to publish."
  },
  {
    id: "library-star",
    title: "Library Star",
    image: "library-star.svg",
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Capacitor",
      "Tauri",
      "SQLite"
    ],
    tagline: "An offline-first reading app for Android and Windows.",
    description: "Tracks what you read, imports Kindle highlights and reading history, sorts books into a tier list and ends the year with a recap. Everything stays on the device.",
    kind: "Personal project, in testing",
    topics: [
      "Mobile",
      "Offline-first",
      "Data import"
    ],
    problem: "A reader’s history is scattered: highlights in the Kindle, sessions in a data export, ratings in a notebook. Putting it together by hand takes longer than reading.",
    solution: "One Next.js codebase, exported as a static site, runs as an Android app through Capacitor and a Windows app through Tauri. It imports Kindle and Amazon exports, fills in covers and synopses from public book data, and keeps the library on the device, with no account.",
    challenges: [
      "One codebase on two platforms with different databases",
      "Importing the same file again without creating duplicates",
      "Merging duplicate books while keeping notes and progress",
      "Never losing data when a save fails or the app goes to the background",
      "Scanning ISBN barcodes offline"
    ],
    architecture: {
      App: [
        "Next.js static export",
        "React and Framer Motion",
        "Capacitor for Android",
        "Tauri for Windows"
      ],
      Data: [
        "IndexedDB on Android",
        "SQLite on Windows",
        "One data layer for both"
      ],
      Logic: [
        "Pure, tested functions for stats, streaks and goals"
      ]
    },
    security: [
      "Data stays on the device",
      "Automatic snapshots before imports and merges",
      "Failed saves retry and warn the reader",
      "Automated tests on the reading logic and importers"
    ],
    takeaway: "Product work from start to finish: design, two platforms and a strict rule that the reader’s data is never lost."
  },
  {
    id: "legado-binario",
    title: "Legado Binário",
    image: "legado-binario.svg",
    stack: [
      "Java",
      "Python",
      "Gradle"
    ],
    tagline: "A Minecraft mod where you program the factory instead of building it.",
    description: "Has its own Python-like language, a code editor with a debugger inside the game, and robots that run what you write to mine, harvest, carry and build.",
    kind: "Personal project, in alpha",
    topics: [
      "Language design",
      "Game modding",
      "Developer tools"
    ],
    problem: "Automation mods connect machines that always do the same thing. They can’t decide: refuel when the furnace is empty, or switch chests when one is full.",
    solution: "The mod adds Runa, a small language that looks like Python and has short names in Portuguese, for people who have never programmed. Players write code in a computer inside the game, and robots and machines run it. Better algorithms produce more.",
    challenges: [
      "Designing a language a beginner can read on the first try",
      "Running players’ code safely inside a live game",
      "Building an editor with error underlining, breakpoints and variables",
      "Making simple code always work and good code pay off",
      "Working alongside other popular mods"
    ],
    architecture: {
      Language: [
        "Runa",
        "Instruction counter",
        "Debugger with breakpoints"
      ],
      Game: [
        "Java",
        "Robots, sensors and data network",
        "Animated machines"
      ],
      Tooling: [
        "Gradle",
        "Generated models and recipes",
        "Python scripts for assets"
      ]
    },
    security: [
      "Language tests run on every build",
      "Game tests run inside a real server",
      "Program size is limited, measured in instructions",
      "Every block has an owner, so nobody edits another player’s robot"
    ],
    takeaway: "A language, its editor and the world it controls, designed together."
  },
  {
    id: "public-tender-radar",
    title: "Public Tender Radar",
    image: "tender-radar.svg",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Playwright",
      "React",
      "MySQL"
    ],
    githubUrl: "https://github.com/Erick-Passetti/radar-bidding",
    tagline: "Finds Brazilian public tenders and scores how well each fits a company.",
    description: "Searches Brazil’s national procurement portal for your keywords, saves what it finds and gives each tender a score from 0 to 100, with the reason behind it.",
    kind: "Personal project",
    topics: [
      "Web scraping",
      "Matching",
      "Full stack"
    ],
    problem: "Brazilian public bodies publish thousands of tenders, and most have nothing to do with a given company. Reading them by hand makes the relevant ones easy to miss.",
    solution: "A Playwright scraper searches the PNCP portal, removes duplicates and detects a category. A FastAPI backend stores the results and scores them with weighted rules. A React app handles keywords, filters, favorites and archiving.",
    challenges: [
      "Scraping a dynamic page that has no fixed structure",
      "Catching duplicates by ID, by title and buyer, and by similar titles",
      "A score that can always be explained",
      "A common interface, so other portals can be added later"
    ],
    architecture: {
      Backend: [
        "FastAPI",
        "SQLAlchemy",
        "JWT and bcrypt"
      ],
      Scraping: [
        "Playwright",
        "PNCP portal"
      ],
      Frontend: [
        "React and TypeScript",
        "Tailwind CSS"
      ],
      Database: [
        "MySQL or SQLite"
      ]
    },
    security: [
      "Every user route requires login",
      "The API refuses to start without a strong secret key",
      "Documents are only downloaded from the official portal",
      "Password reset links expire and work once"
    ],
    takeaway: "The problem I solve at work, reading portals that were never made for it, applied to another field."
  }
];

export const getProject = (id: string | undefined) =>
  projects.find((p) => p.id === id);
