export type ProjectCategory = 'Platforms' | 'Protocols & Fleet' | 'Side Projects';

export interface ProjectScreenshot {
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  tone: 'dark' | 'light';
}

export interface ProjectVideo {
  src: string;
  poster: string;
  alt: string;
  tone: 'dark' | 'light';
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  eyebrow: string;
  outcome: string; // <= 14 words, punchy card copy
  overview: string; // <= 2 lines for /work/[slug]
  hardProblem: string; // <= 2 lines for /work/[slug]
  deliverables: string[]; // 3-4 concise 1-line bullets
  role: string;
  scope: string;
  year: string;
  status: 'Live Demo' | 'Production · Private' | 'Open Source' | 'Open Hardware';
  tech: string[];
  demo?: string;
  repo?: string;
  video?: ProjectVideo;
  screenshots?: ProjectScreenshot[];
  widget?: 'protocol-router' | 'ota-rollout';
  featured?: boolean;
}

export const siteProfile = {
  name: 'Deden Hidayat',
  role: 'IoT Developer',
  headline: 'IoT Developer building industrial platforms, protocol gateways & real-time dashboards.',
  availability: 'IoT Developer · PT GSPE · Available for selected work',
  location: 'Jakarta, Indonesia',
  timezone: 'UTC+7',
  email: 'dedenh842@gmail.com',
  github: 'https://github.com/deenqtt',
  linkedin: 'https://www.linkedin.com/in/deden-hidayat-a0b08524a/',
  cvUrl: '/CV-DedenHidayat.pdf',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dedenportofolio.my.id',
} as const;

export const projects: Project[] = [
  {
    slug: 'smartrack',
    title: 'SMARTRACK — DCIM Platform',
    shortTitle: 'SMARTRACK DCIM',
    category: 'Platforms',
    eyebrow: 'DCIM · Live Demo',
    outcome:
      'Real-time data-center monitoring, multi-protocol telemetry, and on-site BMS Protocol OUT integration.',
    overview:
      'Full-stack DCIM platform inside the NexaBrick ARM64 IIoT monorepo delivering 3D rack visualization, live rPDU power metering, and alerting.',
    hardProblem:
      'Fanning high-frequency MQTT and Modbus telemetry out to live multi-rack dashboards while exporting synchronized BMS points via Protocol OUT.',
    deliverables: [
      'Shipped SmartRack Display UI with interactive 3D rack viewport and per-rack rPDU metering.',
      'Delivered on-site BMS Protocol OUT integration exposing live telemetry to building management systems.',
      'Resolved Linux/I2C field driver reliability issues across ARM64 edge nodes.',
      'Built WebSocket telemetry pipelines, RBAC controls, and threshold alerting workflows.',
    ],
    role: 'Core Contributor',
    scope: 'Full-Stack UI · Telemetry · On-Site BMS',
    year: '2024 — Present',
    status: 'Live Demo',
    tech: ['Next.js', 'TypeScript', 'MQTT', 'Modbus / BACnet', 'Prisma', 'Docker ARM64'],
    demo: 'https://smartrack-software.vercel.app/',
    repo: 'https://github.com/deenqtt/smartrack-software',
    video: {
      src: '/media/smartrack-demo.mp4',
      poster: '/media/smartrack-poster.webp',
      alt: 'SMARTRACK DCIM product reel showing 3D rack HMI, live telemetry overview, and rPDU power dashboards',
      tone: 'dark',
    },
    screenshots: [
      {
        label: 'Overview UI',
        src: '/media/smartrack-ui.webp',
        alt: 'SMARTRACK Overview UI showing 3D multi-rack data center viewport and telemetry status',
        width: 1024,
        height: 600,
        tone: 'dark',
      },
      {
        label: 'Power / rPDU',
        src: '/media/smartrack-power-ui.webp',
        alt: 'SMARTRACK Power dashboard displaying total load and per-rack rPDU voltage, current, and power factor',
        width: 1024,
        height: 600,
        tone: 'dark',
      },
    ],
    featured: true,
  },
  {
    slug: 'ota-central',
    title: 'NexaBrick OTA Central',
    shortTitle: 'NexaBrick OTA Central',
    category: 'Protocols & Fleet',
    eyebrow: 'Fleet Infra · Solo',
    outcome:
      'GitOps fleet control plane with staged 10→50→100% canary rollouts and auto-rollback.',
    overview:
      'Pull-based GitOps OTA platform (Balena/Mender pattern) letting operators promote immutable SHA-256 releases across remote ARM64 gateways with zero site visits.',
    hardProblem:
      'Keeping intermittent edge nodes convergent without brittle push pipelines—agents pull desired state every 45s, verify digests, health-check, and roll back autonomously.',
    deliverables: [
      'Built CI webhook intake registering immutable GHCR SHA-256 digests as signed fleet releases.',
      'Implemented staged canary waves (10% → 50% → 100%) with automatic error-threshold halt.',
      'Engineered autonomous edge reconciliation agents with health probes and self-healing rollback.',
      'Designed dark-mode operations console tracking fleet convergence, drift, and audit logs.',
    ],
    role: 'Solo Author',
    scope: 'Control Plane · Edge Agent · CI/CD',
    year: '2025',
    status: 'Production · Private',
    tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Docker', 'GHCR', 'Python'],
    screenshots: [
      {
        label: 'Operations Console',
        src: '/media/ota-console.webp',
        alt: 'NexaBrick OTA Central control plane showing fleet convergence, canary wave rollout, and audit logs',
        width: 1440,
        height: 900,
        tone: 'dark',
      },
    ],
    widget: 'ota-rollout',
    featured: true,
  },
  {
    slug: 'protocol-out',
    title: 'NexaBrick-Node — Protocol OUT',
    shortTitle: 'NexaBrick-Node Gateway',
    category: 'Protocols & Fleet',
    eyebrow: 'Industrial Middleware',
    outcome:
      'One edge gateway serving 11 industrial protocols concurrently from a unified bus.',
    overview:
      'ARM Linux protocol middleware exposing one normalized MQTT telemetry bus across 11 industrial servers simultaneously with rule-chain automation and WireGuard VPN.',
    hardProblem:
      'Running 11 protocol stacks concurrently without lock contention—PROFINET uses a native C core for cyclic timing while IEC 61850 GOOSE runs raw L2 multicast.',
    deliverables: [
      'Architected unified MQTT-to-protocol routing for Modbus, BACnet, OPC-UA, SNMPv3, and IEC-104.',
      'Integrated native C PROFINET cyclic IO core and raw Layer-2 IEC 61850 GOOSE publisher.',
      'Added Sparkplug B, EtherNet/IP, OCPP, and I2C adapters managed via systemd services.',
      'Built web configuration UI with live point mapping, rule chains, and WireGuard remote tunnels.',
    ],
    role: 'Primary Contributor',
    scope: 'Protocol Engine · Edge Linux · Web UI',
    year: '2024 — Present',
    status: 'Production · Private',
    tech: ['Python', 'C', 'MQTT', 'systemd', 'Modbus / BACnet', 'WireGuard'],
    widget: 'protocol-router',
    featured: true,
  },
  {
    slug: 'iotbomlist',
    title: 'IOT BOM List — Hardware PLM',
    shortTitle: 'IOT BOM List PLM',
    category: 'Platforms',
    eyebrow: 'Manufacturing Web App',
    outcome:
      'Electronics manufacturing PLM unifying BOM shortage analytics, 2D Gerber, and 3D STEP.',
    overview:
      'Internal hardware manufacturing platform consolidating multi-supplier BOM pricing, real-time shortage tracking, browser-based 2D/3D PCB inspection, and assembly sign-off.',
    hardProblem:
      'Rendering 1,000+ mesh 3D STEP assemblies and interactive 2D Gerber/iBOM solder layers smoothly inside standard browsers alongside live distributor shortage data.',
    deliverables: [
      'Built real-time BOM analytics and Shortage Center tracking deficits across LCSC, Mouser, and DigiKey.',
      'Integrated interactive 2D Gerber / iBOM solder mode via gerber-to-svg for assembly technicians.',
      'Engineered Three.js + occt-import-js 3D STEP CAD viewer with release gate approvals.',
      'Automated printable assembly SOP generation backed by Hono, Prisma, and PostgreSQL.',
    ],
    role: 'Primary Contributor',
    scope: 'Full-Stack PLM · WebGL 3D · Backend API',
    year: '2025',
    status: 'Production · Private',
    tech: ['Hono', 'Next.js', 'Three.js', 'PostgreSQL', 'Prisma', 'occt-import-js'],
    screenshots: [
      {
        label: 'Analytics',
        src: '/media/iotbomlist-analytics.webp',
        alt: 'IOT BOM List Analytics showing 1,142 parts, price coverage, supplier reach, and project readiness',
        width: 1440,
        height: 813,
        tone: 'light',
      },
      {
        label: 'Shortage Center',
        src: '/media/iotbomlist-shortage.webp',
        alt: 'IOT BOM List Shortage Center tracking component deficits across electronics distributors',
        width: 1440,
        height: 813,
        tone: 'light',
      },
    ],
  },
  {
    slug: 'amr',
    title: 'ROS 2 AMR Fleet Control',
    shortTitle: 'ROS 2 AMR Control',
    category: 'Platforms',
    eyebrow: 'Robotics · Open Repo',
    outcome:
      'Multi-robot ROS 2 fleet console with Nav2 zones, FIFO locks, and onboard kiosk.',
    overview:
      'Full-stack ROS 2 Jazzy fleet platform pairing a Vue 3 dark-mode console, FastAPI + SQLite mission server, offline-resilient rclpy agent, and PySide6 kiosk.',
    hardProblem:
      'Preventing multi-robot station collisions while isolating robot rosbridge ports—solved via FIFO station locking, pull-based agents, and an authenticated WebSocket relay.',
    deliverables: [
      'Built Vue 3 + Pinia + Tailwind web console with interactive Nav2 keep-out, avoid, and speed-limit zone editor.',
      'Engineered FastAPI + SQLite backend with 4-tier RBAC, CSV audit logs, Fleet Stop, and authenticated rosbridge relay.',
      'Implemented pull-based ROS 2 Jazzy rclpy agent with FIFO station locking, pause/resume missions, and SLAM map versioning.',
      'Shipped PySide6 / Qt Quick onboard touchscreen kiosk with TTS and multi-arch amd64/arm64 Docker builds.',
    ],
    role: 'Full-Stack & Robotics',
    scope: 'Vue 3 UI · FastAPI · ROS 2 Agent · Kiosk',
    year: '2025 — 2026',
    status: 'Open Source',
    tech: ['ROS 2 Jazzy', 'Vue 3', 'FastAPI', 'TypeScript', 'PySide6', 'Docker ARM64'],
    repo: 'https://github.com/deenqtt/ros2-software-amr',
    video: {
      src: '/media/amr-demo.mp4',
      poster: '/media/amr-poster.webp',
      alt: 'ROS 2 AMR product reel showing autonomous navigation, pedestrian yield, PySide6 onboard kiosk confirmation, and auto-docking',
      tone: 'dark',
    },
    screenshots: [
      {
        label: 'Zone Editor',
        src: '/media/amr-dashboard.webp',
        alt: 'ROS 2 AMR Zone Editor displaying 2D SLAM floorplan, named stations, Nav2 keep-out, avoid, and speed-limit costmap polygons, and Fleet Stop',
        width: 1440,
        height: 900,
        tone: 'dark',
      },
      {
        label: 'Fleet UI',
        src: '/media/amr-ui-2.webp',
        alt: 'ROS 2 AMR Fleet Dashboard tracking multi-robot mission status, battery levels, navigation readiness, and Fleet Stop controls',
        width: 1440,
        height: 900,
        tone: 'dark',
      },
    ],
  },
  {
    slug: 'mote',
    title: 'Mote — Native MQTT Workbench',
    shortTitle: 'Mote MQTT Client',
    category: 'Side Projects',
    eyebrow: 'Open Source · v0.2.1 · Rust + Tauri v2',
    outcome:
      'Ultra-lightweight desktop MQTT v5 client — 3.9 MB .deb, 166 ms cold start, 10k msg/s sustained, and 0 B default disk bloat.',
    overview:
      'Built to replace bloated Electron MQTT clients with a calm, keyboard-first, memory-bounded native desktop workbench for live Industrial IoT systems across Linux, Windows, and macOS.',
    hardProblem:
      'Sustaining 10,000 msg/s bursts from live industrial brokers without UI freezes or SQLite disk bloat, while protecting production brokers with explicit PROD publish guards and screen-share privacy masking.',
    deliverables: [
      'Engineered a Rust MQTT v3.1.1 / v5.0 core (rumqttc) with jittered reconnect backoff, PROD publish confirmation guards, and bounded in-memory ring buffers (0 B default disk growth).',
      'Built a 51.8 kB gzipped Svelte 5 two-pane workbench featuring a live topic tree, timeline stream, structural JSON diff, 60-sample sparklines, hex inspector, and Ctrl+K command palette.',
      'Added opt-in zstd-compressed SQLite WAL history browser, pure-Rust publish template macros, 1-click MQTTX JSON import into OS keyring, and screen-share privacy mode.',
      'Automated multi-platform CI releases (Linux .deb/AppImage, Windows NSIS/MSI, macOS Universal .dmg) with SHA-256 checksums, 81 automated tests, and SLSA v1 provenance attestations.',
    ],
    role: 'Solo Author',
    scope: 'Open Source · Cross-Platform Desktop Tool',
    year: '2026',
    status: 'Open Source',
    tech: ['Rust', 'Tauri v2', 'Svelte 5', 'MQTT v5', 'SQLite WAL', 'GitHub Actions'],
    demo: 'https://github.com/deenqtt/mote/releases/latest',
    repo: 'https://github.com/deenqtt/mote',
    screenshots: [
      {
        src: '/media/mote-dark.webp',
        alt: 'Mote dark mode MQTT workbench inspecting live SmartRack telemetry payload and topic tree',
        label: 'Dark UI',
        tone: 'dark',
        width: 1280,
        height: 800,
      },
      {
        src: '/media/mote-light.webp',
        alt: 'Mote light mode MQTT workbench with topic tree, JSON payload inspector, and quick publish bar',
        label: 'Light UI',
        tone: 'light',
        width: 1280,
        height: 800,
      },
    ],
  },
  {
    slug: 'usbc-pd-smart-psu',
    title: 'USB-C PD 60W Smart PSU',
    shortTitle: 'USB-C PD 60W PSU',
    category: 'Side Projects',
    eyebrow: 'Side Project · Personal Hardware',
    outcome:
      'Open-hardware 60W USB-C PD bench supply with OLED telemetry and OpenSCAD case.',
    overview:
      'Personal open-hardware exploration: a credit-card-sized (85 × 54 mm) programmable USB-C PD bench supply with INA226 current monitoring, e-Fuse protection, and 3D-printed shell.',
    hardProblem:
      'Packing 60W USB-C PD negotiation, precision INA226 current sensing, thermal relief, and an OLED telemetry UI into a clean 4-layer JLCPCB-ready PCB.',
    deliverables: [
      'Designed 4-layer Rev-B.2 schematic and PCB in KiCad 9 with zero ERC/DRC errors.',
      'Integrated ESP32-C3 telemetry controller, INA226 e-Fuse current limiter, and live OLED readout.',
      'Modeled parametric OpenSCAD enclosure and rendered exploded assembly visuals in Blender.',
      'Published full schematics, BOM, and manufacturing files under CERN-OHL-S-2.0.',
    ],
    role: 'Solo Side Project',
    scope: 'Personal Hardware · Open Source',
    year: '2025 — 2026',
    status: 'Open Hardware',
    tech: ['KiCad 9', 'ESP32-C3', 'OpenSCAD', 'CERN-OHL-S-2.0'],
    repo: 'https://github.com/deenqtt/usbc-pd-smart-psu',
    video: {
      src: '/media/usbc-psu-demo.mp4',
      poster: '/media/usbc-psu-poster.webp',
      alt: 'USB-C PD 60W Smart PSU 3D showcase featuring live OLED voltage readout and exploded PCB enclosure',
      tone: 'light',
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  summary: string;
}

export const experience: TimelineEntry[] = [
  {
    period: '2024 — Present',
    role: 'IoT Developer',
    org: 'PT GSPE',
    summary:
      'Full-stack DCIM platforms, 11-protocol gateways, GitOps OTA fleet control, and on-site BMS Protocol OUT integration.',
  },
  {
    period: 'Nov — Dec 2023',
    role: 'Panel Wiring',
    org: 'PT GSPE',
    summary:
      'Industrial electrical panel assembly before transitioning into IoT software engineering.',
  },
];

export const education: TimelineEntry[] = [
  {
    period: '2026 — 2030',
    role: 'B.Sc. Informatics Engineering',
    org: 'Universitas Dian Nusantara (UNDIRA)',
    summary: 'S1 Teknik Informatika · Started Sept 2026.',
  },
  {
    period: '2020 — 2023',
    role: 'Industrial Electronics',
    org: 'SMK Negeri Jawa Tengah',
    summary: 'Electronics, microcontrollers, and industrial control systems.',
  },
];

export const stackColumns: Array<{ label: string; items: string[] }> = [
  {
    label: 'Platforms',
    items: ['Next.js', 'React', 'TypeScript', 'Vue 3', 'Three.js'],
  },
  {
    label: 'Backend',
    items: ['Python', 'FastAPI', 'Rust', 'Hono', 'Node.js', 'PostgreSQL', 'Prisma'],
  },
  {
    label: 'Protocols',
    items: ['MQTT', 'Modbus', 'BACnet', 'OPC-UA', 'SNMPv3', 'PROFINET', 'GOOSE'],
  },
  {
    label: 'Infra & Edge',
    items: ['Docker (ARM64)', 'GitOps OTA', 'GitHub Actions', 'WireGuard', 'Linux'],
  },
];
