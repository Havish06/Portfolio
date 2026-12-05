/* =====================================================================
  ✎ EDIT ME — ALL PERSONAL CONTENT FOR HAVISH.EXE LIVES HERE.
  Change anything in HAVISH_CONFIG; index.html reads from it.
  Placeholders are written as "[ADD ...]" — swap them for real info.
  Links left as "" show as "NOT SET" instead of a broken link.
===================================================================== */
const HAVISH_CONFIG = {
  name: "HAVISH",
  photo: "https://i.postimg.cc/vTm5bcZ6/Whats-App-Image-2026-12-05-at-8-48-12-PM.jpg",
  tagline: "B.TECH CSE · AI & ROBOTICS · VIT CHENNAI",
  oneLiner: "Builds things. Breaks things. Writes down why. Repeat.",
  intro: "Hi, I'm Havish: a B.Tech CSE student specialising in AI & Robotics at VIT Chennai. I like experimenting, building and occasionally breaking things across AI, robotics, embedded systems, hardware and software, and I'm most at home turning a real-world engineering problem into something that actually runs.",
  playerStats: [ // free text, not percentages — edit freely
    ["CLASS", "Engineer / Tinkerer"],
    ["GUILD", "B.Tech CSE — AI & Robotics"],
    ["BASE", "VIT Chennai"],
    ["SPECIAL", "Turns caffeine into commits"],
    ["WEAKNESS", "Loose jumper wires"],
    ["STATUS", "Currently building EVRoute"]
  ],
  education: [
    { when: "[2024-2028]", what: "B.Tech Computer Science & Engineering — AI & Robotics", where: "VIT Chennai" },
    { when: "[2022-2024]", what: "PCM — Sri Sarada Educational Institutions", where: "Vijayawada" }
  ],
  codeLanguages: ["Java", "C++", "Python", "JavaScript"],
  spokenLanguages: ["English", "Telugu", "Hindi"],
  interests: ["Artificial Intelligence", "Robotics", "Hardware", "Software Engineering", "Real-world problem solving"],

  // LEVELS. difficulty: 1–5 (a game-style label, edit to taste). status: "ACTIVE" shows an animated progress bar.
  projects: [
    { id: "parksmart", name: "ParkSmart", art: "park", difficulty: 4, status: "CLEARED",
      blurb: "IoT smart-parking platform: ESP32 sensors, reservations, QR entry and automatic billing.",
      overview: "A Flask-based smart parking management platform integrating IoT slot monitoring, reservations, QR-based access, automatic billing and admin analytics, with ESP32 hardware integration and a simulator.",
      problem: "Drivers waste time hunting for free slots and operators track occupancy and billing by hand. ParkSmart connects real sensors to booking, gate control and payment in one system.",
      contribution: "Solo build: every commit in the repository is mine, including the ESP32 firmware and circuit docs.",
      tech: ["Python", "Flask", "SQLite", "ESP32", "IR sensors", "Servo gate", "Bootstrap", "Locust"],
      details: [
        "ESP32 firmware talks to the server over serial; hardware-free simulator mode included",
        "IR sensors confirm entry and exit; servo gate opens and closes automatically",
        "Reservations with QR tokens, sessions, automatic billing and PDF receipts",
        "Explainable reservation planner recommends a slot and explains why others are unavailable",
        "Allocation lab replays workloads against first-fit and best-fit policies",
        "Pytest suite plus Locust load testing; circuit and testing docs"
      ],
      github: "https://github.com/Havish06/ParkSmart", demo: "" },
    { id: "evroute", name: "EVRoute", art: "route", difficulty: 5, status: "ACTIVE",
      blurb: "Intelligent EV route planner: ML energy prediction plus battery-constrained A* search on real roads.",
      overview: "An intelligent electric-vehicle route-planning system that combines ML-based energy prediction, elevation profiles, weather and traffic with battery-constrained A* graph search over OpenStreetMap road data.",
      problem: "Ordinary route planners optimise for time or distance. An EV also has to reach the destination with charge to spare, and its energy use changes with elevation, weather, speed and traffic, so the shortest route can be the one that strands you.",
      contribution: "Solo build: every commit in the repository is mine, from routing engine to dashboard.",
      tech: ["React 19", "TypeScript", "Vite", "Leaflet", "OpenStreetMap", "A* search", "Gemini API"],
      details: [
        "A* router that tracks state of charge and prunes edges the battery can't complete",
        "Per-segment ML energy prediction with quantile (range) estimates",
        "Physics engine plus elevation profiles and weather inputs",
        "Multi-stop charging optimiser with charging-time and queue estimates",
        "Range isochrones showing how far the car can reach on the map",
        "Plan, Drive, Analyze and Engine modes, with a telemetry learning loop",
        "Tagged releases: v0 (initial) and v1 (better dashboard)"
      ],
      github: "https://github.com/Havish06/EVRoute", demo: "" },
    { id: "multireturn", name: "MultiReturn", art: "tuple", difficulty: 2, status: "CLEARED",
      blurb: "A lightweight Java 21 library: multiple values, one return, less boilerplate.",
      overview: "A lightweight Java 21 library for returning multiple values of different types through immutable, type-safe tuples, with simple factory methods and minimal dependencies.",
      problem: "A Java method returns a single value, so returning several usually means a throwaway class or an untyped Object[].",
      contribution: "Solo build: every commit in the repository is mine.",
      tech: ["Java 21", "Records", "Generics", "Maven", "JUnit"],
      details: [
        "MultiReturn.of(...) factory overloads for Tuple2, Tuple3 and Tuple4",
        "Each tuple is a Java record with value-based equals, hashCode and toString",
        "Type-safe accessors: first(), second(), third(), fourth()",
        "Builds and tests with mvn clean verify; MIT licensed"
      ],
      github: "https://github.com/Havish06/MultiReturn", demo: "" },
    { id: "embernet", name: "EmberNet", art: "mesh", difficulty: 4, status: "ACTIVE",
      blurb: "Distributed secure mesh-network simulator with live packet flow, encryption and chaos testing.",
      overview: "An interactive simulation and monitoring dashboard for a decentralised mesh network, visualising nodes, connections, traffic and security features in real time.",
      problem: "Decentralised mesh networks are hard to reason about: routing, key exchange and failures all interact. EmberNet makes them visible and lets you break them on purpose to see what happens.",
      contribution: "My project: concept and build. The README credits me as author.",
      tech: ["Next.js 16", "TypeScript", "Zustand", "Socket.io", "TweetNaCl", "Tailwind CSS", "Radix UI", "Redis (optional)"],
      details: [
        "Dynamic topology with gateways, relays and endpoints",
        "Real-time packet-flow visualisation over Socket.io",
        "ECDH-style key exchange, signing and encrypted messaging between peers",
        "Chaos mode: packet loss, latency spikes, node failures and battery drain",
        "Routing engine with Dijkstra, secure path selection and quality scoring",
        "Discovery, management and metrics views (throughput, latency, loss, uptime)"
      ],
      github: "https://github.com/Havish06/EmberNet", demo: "" },
  ],

  // POWER-UPS. icon: "code" | "brain" | "chip" | "gear"
  skills: [
    { cat: "PROGRAMMING", icon: "code", items: ["Java", "C++", "Python", "JavaScript"] },
    { cat: "AI & SOFTWARE", icon: "brain", items: ["Machine Learning", "FastAPI", "Backend Development", "Data Processing"] },
    { cat: "HARDWARE", icon: "chip", items: ["ESP32", "Embedded Systems", "KiCad", "PCB Design"] },
    { cat: "ROBOTICS", icon: "gear", items: ["ROS", "Robot Programming", "Cognitive Robotics", "Jetson Nano"] }
  ],

  // QUEST LOG. type: "MAIN" | "SIDE". done: true ticks the box.
  quests: [
    { type: "MAIN", title: "AI & ROBOTICS", text: "Level up across artificial intelligence and robotics, from models to machines that move.", done: false },
    { type: "MAIN", title: "HARDWARE DEVELOPMENT", text: "Build more real hardware: microcontrollers, sensors, actuators.", done: false },
    { type: "SIDE", title: "PCB DESIGN", text: "Design boards in KiCad and get them fabricated.", done: false },
    { type: "MAIN", title: "ROBOTICS RESEARCH", text: "Dig into robotics research problems.", done: false },
    { type: "SIDE", title: "COMMUNICATION NETWORKS", text: "Explore how machines talk to each other.", done: false },
    { type: "MAIN", title: "INDUSTRY-ORIENTED PROJECTS", text: "Ship engineering projects that solve real industry problems.", done: false }
  ],

  // TROPHIES. Leave a list empty and the cabinet shows locked slots.
  achievements: {
    // Each item: { title, note, url }. url makes the trophy clickable.
    // Set a list to null to hide that shelf; leave it [] to show locked slots.
    projects: [
      { title: "EVRoute", note: "EV route planning", url: "https://github.com/Havish06/EVRoute" },
      { title: "AgRiX", note: "Agri credit-risk research", url: "https://github.com/Havish06/AgRiX" },
      { title: "ParkSmart", note: "IoT smart parking", url: "https://github.com/Havish06/ParkSmart" },
      { title: "MultiReturn", note: "Java 21 library", url: "https://github.com/Havish06/MultiReturn" },
      { title: "EmberNet", note: "Distributed Mesh communication", url: "https://github.com/Havish06/EmberNet"}
    ],
    certifications: [
      { title: "Microsoft Azure Fundamentals", note: "Microsoft Certified", url: "https://learn.microsoft.com/api/credentials/share/en-in/KanamarlapudiVSHavishKarthikeya-9305/8D2D660C05000AB9?sharingId=BE1899925169702B" }
    ],
    milestones: null, // hidden for now
    hackathons: []    // add later
  },

  contact: {
    email: "havishkanamarlapudi@gmail.com",      // e.g. "you@example.com"
    github: "https://github.com/Havish06",
    linkedin: "https://www.linkedin.com/in/havish-karthikeya-kanamarlapudi-19657830a/",   // full URL
    other: [ /* { label: "X / Twitter", url: "https://..." } */ ]
  },

  ticker: ["HAVISH.EXE IS RUNNING", "404: SLEEP NOT FOUND", "NOW WITH 30% MORE SERVOS", "PLEASE INSERT MORE COFFEE", "ROBOTS WELCOME", "A* > A", "ESP32 GOES BRRR", "UNDEFINED IS NOT A PERSONALITY", "SCROLL. JUST SCROLL."],
  randomMessages: ["404: SLEEP NOT FOUND", "YOUR GPU IS JUDGING YOU.", "THIS FEATURE WAS NOT SUPPOSED TO WORK.", "CONGRATULATIONS. YOU FOUND ABSOLUTELY NOTHING.", "PLEASE INSERT MORE COFFEE.", "A SERVO SOMEWHERE JUST TWITCHED.", "GARBAGE COLLECTOR IS ON STRIKE.", "IT WORKS ON MY MACHINE. THIS IS MY MACHINE.", "TIP: TRY TYPING 'help' IN THE TERMINAL."],
  hiddenMessage: "If you're reading this, you clicked a pixel person five times. That's exactly the kind of curiosity I like. Thanks for exploring — now go build something weird. — H"
};
