export interface ServiceDiscipline {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
}

export interface ApproachStage {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface TeamMember {
  index: string;
  slug: string;
  name: string;
  role: string;
  initials: string;
  photo?: string;
  summary: string;
  focusAreas: string[];
  studioLocation: string;
}

export interface ClientLogo {
  name: string;
  logo: string;
  sector: string;
}

export interface DesignDiscipline {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const STUDIO_INFO = {
  brand: "SPACEZIN",
  tagline: "Inspired Interior",
  established: 2015,
  heroYoutubeId: "NoWyNgAQe34",
  heroVideo: undefined as string | undefined,
  stats: [
    { label: "Established", value: "2015", note: "Over a decade of architectural & interior practice" },
    { label: "Completed Projects", value: "100+", note: "Residential, corporate, hospitality & retail" },
    { label: "Geographic Reach", value: "5+ States", note: "Delivering turnkey projects across India" },
  ],
  contact: {
    email: "spacezin2016@gmail.com",
    phones: ["+91 84819 56055", "+91 99339 95802", "+91 90078 02727"],
    headOffice: "Station Road, Begampur, Hooghly - 712306 (Near Jagannath Mandir), West Bengal, India",
    branchOffice: "Ranapara, Begampur, Hooghly - 712306, West Bengal, India",
  },
  collaborationPrinciples: [
    {
      title: "Clear Communication",
      description: "Regular updates keep you informed as the design develops.",
    },
    {
      title: "Budget Awareness",
      description: "We review priorities and costs before confirming key selections.",
    },
    {
      title: "Shared Decisions",
      description: "Your feedback helps shape the layout, materials, and finishing details.",
    },
  ],
};

export const DESIGN_DISCIPLINES: DesignDiscipline[] = [
  {
    index: "01",
    slug: "Residential",
    title: "Residential Design",
    subtitle: "Private Homes & Living Environments",
    description:
      "Warm lighting, bespoke joinery, and considered material palettes crafted around the rhythm of daily life.",
    image: "/projects/residential-projects/residential-classic-living-room.jpg",
    imageAlt: "Residential classic living room designed by SPACEZIN",
  },
  {
    index: "02",
    slug: "Commercial",
    title: "Commercial Design",
    subtitle: "Banking, Institutional & Industrial Facilities",
    description:
      "Functional, durable commercial environments engineered for clarity of circulation, brand presence, and daily operations.",
    image: "/projects/haldia-power-plant-office/haldia-exterior-cladding.png",
    imageAlt: "Haldia Power Plant commercial exterior cladding by SPACEZIN",
  },
  {
    index: "03",
    slug: "Corporate Office",
    title: "Corporate Office Design",
    subtitle: "Workplaces, Studios & Executive Suites",
    description:
      "Open-plan workstations, acoustic glass partitioning, and conference rooms built for focused collaboration.",
    image: "/projects/sony-office-kolkata/sony-reception-lobby.jpg",
    imageAlt: "Sony Office Kolkata reception lobby designed by SPACEZIN",
  },
  {
    index: "04",
    slug: "Hospitality",
    title: "Hospitality Design",
    subtitle: "Hotels, Receptions & Guest Suites",
    description:
      "Welcoming lobbies, dining halls, and tranquil guest rooms that balance architectural warmth with enduring finishes.",
    image: "/projects/hilton-hotel-digha/hilton-exterior.jpg",
    imageAlt: "Hotel Hilton Residency Digha exterior elevation by SPACEZIN",
  },
  {
    index: "05",
    slug: "Retail & Showroom",
    title: "Retail & Showroom Design",
    subtitle: "Brand Experience & Display Architecture",
    description:
      "Purpose-built display systems, product lighting, and customer-centric layouts that elevate brand storytelling.",
    image: "/projects/jaquar-showroom-singur/jaquar-sanitaryware-display.jpg",
    imageAlt: "Jaquar Showroom Singur sanitaryware display by SPACEZIN",
  },
];

export const CAPABILITIES: ServiceDiscipline[] = [
  {
    id: "architecture-design",
    index: "01",
    title: "Architecture & Design",
    description:
      "End-to-end spatial thinking from initial architectural planning and 3D visualization to bespoke interior styling and product design.",
    items: [
      "Architectural services",
      "Interior designing",
      "Interior decoration",
      "Product designing",
    ],
    image: "/projects/sony-office-kolkata/sony-conference-room.jpg",
    imageAlt: "Architectural interior and lighting design in Sony Office conference room",
  },
  {
    id: "construction-engineering",
    index: "02",
    title: "Construction & Engineering",
    description:
      "Integrated civil execution and electrical engineering delivered under one roof with strict adherence to predefined timelines.",
    items: ["Civil construction", "Electrical engineering"],
    image: "/projects/haldia-power-plant-office/haldia-exterior-cladding.png",
    imageAlt: "Civil construction and ACP exterior cladding at Haldia Power Plant Office",
  },
  {
    id: "building-services",
    index: "03",
    title: "Building Services",
    description:
      "Essential MEP and workplace infrastructure seamlessly coordinated into ceilings, partitions, and structural envelopes.",
    items: ["Plumbing", "Air conditioning", "LAN networking"],
    image: "/projects/danieli-india-kolkata/danieli-open-plan-office.jpg",
    imageAlt: "Integrated HVAC, lighting, and LAN infrastructure at Danieli India",
  },
  {
    id: "maintenance",
    index: "04",
    title: "Maintenance",
    description:
      "Ongoing post-handover care to preserve material finishes, technical systems, and day-to-day operational reliability.",
    items: ["Repairs & maintenance"],
    image: "/projects/axis-bank-ashutosh-road/axis-bank-exterior.jpg",
    imageAlt: "Axis Bank Ashutosh Road branch exterior and interior maintenance",
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: "01",
    title: "Discovery",
    summary: "Define the brief, priorities, and budget.",
    detail:
      "We begin by listening—studying site constraints, operational workflows, spatial requirements, and financial parameters before drawing a single line.",
  },
  {
    number: "02",
    title: "Concept Design",
    summary: "Develop the layout, mood, and material direction.",
    detail:
      "Spatial zoning, circulation paths, 3D visualization, and curated material palettes establish the architectural character of the environment.",
  },
  {
    number: "03",
    title: "Design Development",
    summary: "Refine finishes, lighting, furniture, and detailed specifications.",
    detail:
      "Working drawings, MEP coordination, custom joinery details, and lighting specifications translate the concept into buildable precision.",
  },
  {
    number: "04",
    title: "Final Styling",
    summary: "Arrange final details and prepare the completed space.",
    detail:
      "Execution supervision, quality inspection, furniture placement, and final styling ensure the space is delivered ready for occupancy.",
  },
];

export const STUDIO_TEAM: TeamMember[] = [
  {
    index: "01",
    slug: "soumen-laha",
    name: "Soumen Laha",
    role: "Founder & Creative Director",
    initials: "SL",
    summary:
      "Leading SPACEZIN's architectural and interior design direction since 2015, overseeing residential, corporate, hospitality, and retail commissions across India.",
    focusAreas: [
      "Architectural & Interior Direction",
      "Concept & Spatial Strategy",
      "Client Brief Alignment",
      "Turnkey Design Oversight",
    ],
    studioLocation: "Begampur, Hooghly, West Bengal",
  },
  {
    index: "02",
    slug: "dipam-chakraborty",
    name: "Dipam Chakraborty",
    role: "Interior Designer",
    initials: "DC",
    summary:
      "Translating client briefs into cohesive spatial layouts, material palettes, lighting plans, and bespoke furniture and interior detailing.",
    focusAreas: [
      "Space Planning & Circulation",
      "Material & Finish Selection",
      "Lighting & Ceiling Concepts",
      "Furniture & Styling Detailing",
    ],
    studioLocation: "Begampur, Hooghly, West Bengal",
  },
  {
    index: "03",
    slug: "rohan-langal",
    name: "Rohan Langal",
    role: "Project Coordinator",
    initials: "RL",
    summary:
      "Coordinating civil, electrical, MEP, and turnkey execution teams to maintain predefined project timelines and consistent on-site workmanship.",
    focusAreas: [
      "Turnkey Site Coordination",
      "Timeline & Budget Tracking",
      "MEP & Engineering Alignment",
      "Handover & Quality Inspection",
    ],
    studioLocation: "Begampur, Hooghly, West Bengal",
  },
];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return STUDIO_TEAM.find((m) => m.slug === slug);
}

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Sony India", logo: "/assets/clients/p3_img3_600x600.jpeg", sector: "Corporate & Showroom" },
  { name: "Danieli India", logo: "/assets/clients/p3_img1_524x120.jpeg", sector: "Engineering Office" },
  { name: "Axis Bank", logo: "/assets/clients/p3_img10_768x200.png", sector: "Banking" },
  { name: "RBL Bank", logo: "/assets/clients/p3_img12_288x288.png", sector: "Banking" },
  { name: "Land Rover", logo: "/assets/clients/p3_img14_768x404.png", sector: "Automotive" },
  { name: "Swiggy", logo: "/assets/clients/p3_img13_420x281.jpeg", sector: "Corporate Office" },
  { name: "Jakson", logo: "/assets/clients/p3_img9_313x313.jpeg", sector: "Industrial & Corporate" },
  { name: "Gajraj Hyundai", logo: "/assets/clients/p3_img6_179x179.jpeg", sector: "Automotive Showroom" },
  { name: "Lexus Motors", logo: "/assets/clients/p3_img4_224x224.jpeg", sector: "Automotive" },
  { name: "Vibrant Motors", logo: "/assets/clients/p3_img18_629x140.png", sector: "Automotive Showroom" },
  { name: "Hiranmaye Energy", logo: "/assets/clients/p3_img8_192x96.jpeg", sector: "Power & Energy" },
  { name: "Ramkrishna Mission", logo: "/assets/clients/p3_img11_240x240.png", sector: "Institutional" },
  { name: "Mother Teresa Health Point", logo: "/assets/clients/p3_img20_277x181.jpeg", sector: "Healthcare" },
  { name: "Excel Infocom Pvt Ltd", logo: "/assets/clients/p3_img7_180x180.jpeg", sector: "Education & IT" },
  { name: "Aurum Chain", logo: "/assets/clients/p3_img2_269x269.jpeg", sector: "Retail" },
  { name: "Motovolt", logo: "/assets/clients/p3_img16_298x168.jpeg", sector: "Mobility" },
  { name: "NSDC", logo: "/assets/clients/p3_img19_280x130.png", sector: "Government of India" },
  { name: "Ivan Infotech", logo: "/assets/clients/p3_img21_280x280.png", sector: "Technology" },
];
