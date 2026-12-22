export type ProjectCategory =
  | "Corporate Office"
  | "Commercial"
  | "Hospitality"
  | "Retail & Showroom"
  | "Residential";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  location: string;
  year?: string;
  featured?: boolean;
  coverImage: string;
  coverAlt: string;
  summary: string;
  concept: string;
  features: string[];
  scope: string[];
  materials?: string[];
  gallery: ProjectImage[];
  layoutVariant: "asymmetric" | "editorial-split" | "wide-gallery";
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sony-office-kolkata",
    title: "Sony Office Project, Kolkata",
    shortTitle: "Sony Office",
    category: "Corporate Office",
    location: "Kolkata, West Bengal",
    year: "2026",
    featured: true,
    coverImage: "/projects/sony-office-kolkata/sony-reception-lobby.jpg",
    coverAlt: "Sony Office Kolkata reception lobby with charcoal feature wall and black pendant lighting",
    summary:
      "A contemporary corporate office and brand reception environment combining acoustic clarity, exposed industrial ceiling services, and sharp architectural contrast.",
    concept:
      "Designed around a disciplined monochrome and warm-neutral palette, the workspace balances a high-impact charcoal reception wall with bright, productive open-plan workstations and a formal boardroom.",
    features: [
      "Premium charcoal feature wall with illuminated brand signage",
      "Modern white reception counter",
      "Designer black pendant lighting",
      "Modern workstation arrangements",
      "Executive conference room",
      "Professional, bright, and productive work environment",
    ],
    scope: [
      "False Ceiling Work",
      "Furniture Work",
      "Paint & Putty Work",
      "Flooring Work",
      "Electrical and Lighting Work",
    ],
    materials: [
      "Matte charcoal architectural feature wall",
      "Exposed galvanized HVAC ducting with linear LED suspension",
      "Large-format polished stone flooring",
      "Bespoke white laminate reception and boardroom joinery",
    ],
    gallery: [
      {
        src: "/projects/sony-office-kolkata/sony-reception-lobby.jpg",
        alt: "Sony Showroom Reception Lobby in Kolkata",
        caption: "Reception lobby with illuminated Sony signage and black dome pendants.",
      },
      {
        src: "/projects/sony-office-kolkata/sony-workspace.jpg",
        alt: "Sony Office open-plan workspace",
        caption: "Open-plan workstation bay with linear suspension lighting and exposed services.",
      },
      {
        src: "/projects/sony-office-kolkata/sony-conference-room.jpg",
        alt: "Sony Office executive conference room",
        caption: "Boardroom featuring cove-lit false ceiling and U-shaped conference table.",
      },
    ],
    layoutVariant: "asymmetric",
  },
  {
    slug: "danieli-india-kolkata",
    title: "Danieli India Project",
    shortTitle: "Danieli India",
    category: "Corporate Office",
    location: "Kolkata, West Bengal",
    featured: true,
    coverImage: "/projects/danieli-india-kolkata/danieli-open-plan-office.jpg",
    coverAlt: "Danieli India minimalist open-plan engineering office",
    summary:
      "An expansive engineering workplace structured around clear departmental zoning, full-height acoustic glass partitions, and abundant uniform illumination.",
    concept:
      "Transparency and spatial order guide the layout—allowing engineering teams to collaborate across glazed bays while maintaining visual calm through light timber-grain flooring and crisp white workstations.",
    features: [
      "Modern open-plan workstation arrangement",
      "Premium full-height glass partitioning",
      "Efficient space planning and department zoning",
      "Professional, bright, and productive work environment",
    ],
    scope: [
      "Space Planning & Zoning",
      "Glass Partitioning",
      "Modular Workstation Execution",
      "Grid Ceiling & Lighting",
      "Flooring & Finishing",
    ],
    gallery: [
      {
        src: "/projects/danieli-india-kolkata/danieli-open-plan-office.jpg",
        alt: "Danieli India minimalist open-plan office",
        caption: "Full-height glazed partition separating engineering bays.",
      },
      {
        src: "/projects/danieli-india-kolkata/danieli-engineering-office.jpg",
        alt: "Danieli India engineering departments",
        caption: "Departmental workstation clusters with suspended wayfinding signage.",
      },
    ],
    layoutVariant: "editorial-split",
  },
  {
    slug: "axis-bank-ashutosh-road",
    title: "Axis Bank Project",
    shortTitle: "Axis Bank",
    category: "Commercial",
    location: "Ashutosh Road, West Bengal",
    featured: true,
    coverImage: "/projects/axis-bank-ashutosh-road/axis-bank-exterior.jpg",
    coverAlt: "Axis Bank Ashutosh Road branch exterior with maroon ACP cladding",
    summary:
      "Complete exterior facade and interior banking hall execution crafted to strict corporate brand standards and high-footfall operational durability.",
    concept:
      "Clean maroon ACP exterior cladding establishes an unmistakable street presence, transitioning into a bright, organized customer service floor with custom curved teller desks and warm wood-accented joinery.",
    features: [
      "Premium maroon ACP exterior cladding",
      "Professional banking reception and service counters",
      "Custom-designed workstations in white, wooden, and maroon palette",
    ],
    scope: [
      "Electrical Work",
      "False Ceiling Work",
      "Flooring Work",
      "Lighting Work",
      "Carpentry Work",
      "Painting Work",
    ],
    gallery: [
      {
        src: "/projects/axis-bank-ashutosh-road/axis-bank-exterior.jpg",
        alt: "Axis Bank Ashutosh Road branch facade",
        caption: "Maroon ACP facade with recessed soffit downlights and frameless glass entry.",
      },
      {
        src: "/projects/axis-bank-ashutosh-road/axis-bank-counters.jpg",
        alt: "Axis Bank customer service counters",
        caption: "Curved banking service counters with acrylic sneeze guards and timber accents.",
      },
      {
        src: "/projects/axis-bank-ashutosh-road/axis-bank-workstations.jpg",
        alt: "Axis Bank open-plan banking floor",
        caption: "Back-office workstation clusters with integrated storage cabinetry.",
      },
    ],
    layoutVariant: "wide-gallery",
  },
  {
    slug: "hilton-hotel-digha",
    title: "Hilton Hotel Project",
    shortTitle: "Hotel Hilton",
    category: "Hospitality",
    location: "Digha, West Bengal",
    featured: true,
    coverImage: "/projects/hilton-hotel-digha/hilton-exterior.jpg",
    coverAlt: "Hotel Hilton Residency contemporary multi-storey facade in Digha",
    summary:
      "Multi-storey hospitality elevation, welcoming reception hall, and banquet dining experience designed for coastal leisure and celebratory gatherings.",
    concept:
      "A rhythmic timber-and-stone facade frames recessed guest balconies, while the interiors pair warm walnut panelling, coffered cove ceilings, and brass-toned pendant lighting.",
    features: [
      "Contemporary multi-storey hotel elevation",
      "Custom-designed reception counter",
      "Contemporary and welcoming reception ambience",
      "Banquet and dining hall with recessed circular ceiling details",
    ],
    scope: [
      "Architectural Elevation & Cladding",
      "Reception & Lobby Interiors",
      "Banquet & Dining Hall Execution",
      "Custom Ceiling & Lighting",
    ],
    gallery: [
      {
        src: "/projects/hilton-hotel-digha/hilton-exterior.jpg",
        alt: "Modern Hotel Hilton Residency exterior",
        caption: "Multi-storey facade with vertical wood-finish cladding and warm architectural uplighting.",
      },
      {
        src: "/projects/hilton-hotel-digha/hilton-reception.jpg",
        alt: "Hotel Hilton reception hall",
        caption: "Main reception lobby with custom slatted front desk and marble flooring.",
      },
      {
        src: "/projects/hilton-hotel-digha/hilton-banquet-dining.jpg",
        alt: "Hotel Hilton banquet and dining hall",
        caption: "Dining and banquet space with timber-lined ceiling and warm cage pendants.",
      },
    ],
    layoutVariant: "asymmetric",
  },
  {
    slug: "jaquar-showroom-singur",
    title: "Jaquar Showroom Project",
    shortTitle: "Jaquar Showroom",
    category: "Retail & Showroom",
    location: "Singur, Hooghly, West Bengal",
    featured: true,
    coverImage: "/projects/jaquar-showroom-singur/jaquar-sanitaryware-display.jpg",
    coverAlt: "Jaquar Showroom Singur sanitaryware and shower display wall",
    summary:
      "A dedicated retail display environment engineered to showcase architectural bathware, overhead showers, and faucets with clarity and brand precision.",
    concept:
      "Crisp white presentation panels contrast with Jaquar's signature teal display plinths, allowing customers to inspect chrome fittings, basins, and water heaters under balanced illumination.",
    features: [
      "Premium Jaquar-branded reception area",
      "Attractive sanitaryware and washbasin displays",
      "Dedicated faucet and shower fitting sections",
    ],
    scope: [
      "Showroom Layout & Display Architecture",
      "Custom Plinths & Niche Carpentry",
      "Plumbing Mockup & Fixture Mounting",
      "Lighting & Brand Signage",
    ],
    gallery: [
      {
        src: "/projects/jaquar-showroom-singur/jaquar-sanitaryware-display.jpg",
        alt: "Jaquar Showroom shower and sanitaryware gallery",
        caption: "Backlit shower fitting wall and tiered sanitaryware display islands.",
      },
      {
        src: "/projects/jaquar-showroom-singur/jaquar-washbasin-wall.jpg",
        alt: "Jaquar Showroom washbasin wall",
        caption: "Vertical teal columns framing vessel and wall-mounted washbasins.",
      },
      {
        src: "/projects/jaquar-showroom-singur/jaquar-reception-display.jpg",
        alt: "Jaquar Showroom branded reception",
        caption: "Illuminated Jaquar reception backdrop with spotlighted display niches.",
      },
    ],
    layoutVariant: "editorial-split",
  },
  {
    slug: "haldia-power-plant-office",
    title: "Haldia Power Plant Office",
    shortTitle: "Haldia Power Plant",
    category: "Commercial",
    location: "Haldia, West Bengal",
    featured: true,
    coverImage: "/projects/haldia-power-plant-office/haldia-exterior-cladding.png",
    coverAlt: "Haldia Power Plant Office contemporary ACP cladding and glazed entrance",
    summary:
      "An industrial-grade administrative facility featuring a weather-resistant ACP envelope and organized, ergonomic interior workstations.",
    concept:
      "Positioned within an active power plant bay, the building pairs dark charcoal and warm sand-toned ACP panels with a timber-accented entrance vestibule, opening into warm wood-and-ivory workstation bays.",
    features: [
      "Contemporary ACP cladding design",
      "Ergonomic and organized workstations",
      "Efficient space utilization",
      "Bright and comfortable working environment",
    ],
    scope: [
      "Exterior ACP Cladding & Glazing",
      "Interior Partitioning & Workstations",
      "False Ceiling & HVAC Integration",
      "Electrical & Lighting Execution",
    ],
    gallery: [
      {
        src: "/projects/haldia-power-plant-office/haldia-exterior-cladding.png",
        alt: "Haldia Power Plant Office exterior",
        caption: "Modular ACP facade with glazed entry vestibule and timber-finish accent.",
      },
      {
        src: "/projects/haldia-power-plant-office/haldia-workplace-corridor.png",
        alt: "Haldia Power Plant Office corridor and cabins",
        caption: "Primary circulation spine with timber-trimmed workstations and storage.",
      },
      {
        src: "/projects/haldia-power-plant-office/haldia-workstations.png",
        alt: "Haldia Power Plant Office workstation floor",
        caption: "High-density ergonomic workstation bays under uniform acoustic ceiling.",
      },
    ],
    layoutVariant: "wide-gallery",
  },
  {
    slug: "hotel-golden-sun-digha",
    title: "Hotel Golden Sun Project",
    shortTitle: "Hotel Golden Sun",
    category: "Hospitality",
    location: "Digha, West Bengal",
    featured: true,
    coverImage: "/projects/hotel-golden-sun-digha/golden-sun-suite-tv-unit.png",
    coverAlt: "Hotel Golden Sun Digha guest suite with floating timber TV unit",
    summary:
      "Warm, serene hotel guest rooms and family suites designed around rich timber panelling, recessed cove ceilings, and custom upholstered headboards.",
    concept:
      "Clean horizontal timber grain, floating storage consoles, and concealed warm perimeter lighting create an inviting retreat tailored for coastal hospitality.",
    features: [
      "Modern floating TV unit with storage",
      "Contemporary wooden wardrobe",
      "Designer false ceiling with ambient lighting",
    ],
    scope: [
      "Guest Room Interior Design",
      "Custom Carpentry & Wardrobes",
      "False Ceiling & Cove Lighting",
      "Soft Furnishing & Styling",
    ],
    gallery: [
      {
        src: "/projects/hotel-golden-sun-digha/golden-sun-suite-tv-unit.png",
        alt: "Hotel Golden Sun twin suite",
        caption: "Twin guest suite with timber media wall and floating console.",
      },
      {
        src: "/projects/hotel-golden-sun-digha/golden-sun-double-suite.png",
        alt: "Hotel Golden Sun double suite with balcony",
        caption: "Double suite with panelled headboard wall and balcony seating.",
      },
      {
        src: "/projects/hotel-golden-sun-digha/golden-sun-bedroom-headboard.png",
        alt: "Hotel Golden Sun master room",
        caption: "Master bedroom featuring geometric upholstered headboard and backlit feature wall.",
      },
    ],
    layoutVariant: "asymmetric",
  },
  {
    slug: "hotel-marlin-digha",
    title: "Hotel Marlin Project",
    shortTitle: "Hotel Marlin",
    category: "Hospitality",
    location: "Digha, West Bengal",
    coverImage: "/projects/hotel-marlin-digha/hotel-marlin-lounge.png",
    coverAlt: "Hotel Marlin Digha reception lounge with wooden wall panelling and chandelier",
    summary:
      "An inviting hospitality reception and waiting lounge featuring rich vertical timber panelling, decorative ceiling cove work, and warm ambient illumination.",
    concept:
      "Designed to create an immediate sense of warmth upon arrival, pairing glossy dark wood panelling, herringbone timber-look flooring, and sculpted ceiling lighting.",
    features: [
      "Premium wooden wall panelling",
      "Elegant false ceiling with decorative chandelier",
      "Contemporary leather sofa and centre table",
      "Warm lighting and luxurious finishes",
      "Modern and welcoming lounge ambience",
    ],
    scope: [
      "Reception & Lounge Interior Design",
      "Wall Panelling & Ceiling Execution",
      "Furniture & Lighting Installation",
    ],
    gallery: [
      {
        src: "/projects/hotel-marlin-digha/hotel-marlin-lounge.png",
        alt: "Hotel Marlin waiting lounge",
        caption: "Reception waiting lounge with sculpted ceiling chandelier and leather seating.",
      },
      {
        src: "/projects/hotel-marlin-digha/hotel-marlin-reception.png",
        alt: "Hotel Marlin reception hall",
        caption: "Main reception lobby with herringbone floor and frosted glass corridor entry.",
      },
    ],
    layoutVariant: "editorial-split",
  },
  {
    slug: "ola-office-kolkata",
    title: "Ola Office Project",
    shortTitle: "Ola Office",
    category: "Corporate Office",
    location: "Kolkata, West Bengal",
    coverImage: "/projects/OLA-placeholder",
    coverAlt: "Ola Office Kolkata reception and waiting lounge",
    summary:
      "A high-energy customer service and training centre uniting Ola's signature lime-green brand identity with durable waiting and counter zones.",
    concept:
      "Crisp white wall planes are punctuated by lime-green architectural bands, black stone-finish reception desks, and structured service counters for smooth visitor flow.",
    features: [
      "Attractive lime-green and white colour combination",
      "Comfortable and spacious waiting area",
      "Premium black seating arrangements",
    ],
    scope: [
      "Reception & Training Zone Layout",
      "Service Counter Carpentry",
      "Brand Colour & Wall Graphic Execution",
      "Flooring & Lighting",
    ],
    gallery: [
      {
        src: "/projects/ola-office-kolkata/ola-waiting-lounge.png",
        alt: "Ola Office waiting lounge",
        caption: "Visitor waiting lounge with timber-look flooring and black reception desk.",
      },
      {
        src: "/projects/ola-office-kolkata/ola-service-counters.png",
        alt: "Ola Office numbered service counters",
        caption: "Glazed service counter bays with frosted privacy banding.",
      },
      {
        src: "/projects/ola-office-kolkata/ola-corridor.png",
        alt: "Ola Office corridor",
        caption: "Clean circulation corridor leading to accounts and administrative offices.",
      },
    ],
    layoutVariant: "wide-gallery",
  },
  {
    slug: "excel-infocom-institute",
    title: "Excel Infocom Project",
    shortTitle: "Excel Infocom",
    category: "Commercial",
    location: "West Bengal",
    coverImage: "/projects/excel-infocom-institute/excel-infocom-corridor.png",
    coverAlt: "Excel Infocom Institute corridor with wooden-finish glass partitions",
    summary:
      "A clean, disciplined educational and office interior maximizing natural sightlines and storage efficiency through timber-framed glass partitions.",
    concept:
      "Warm walnut-laminate cabinetry lines the circulation spine opposite frosted glass-partitioned cabins, maintaining acoustic separation without sacrificing brightness.",
    features: [
      "Premium wooden-finish with glass partitions",
      "Clean and elegant interior",
      "Efficient space utilization",
    ],
    scope: [
      "Partitioning & Cabin Framing",
      "Full-Height Storage Joinery",
      "Ceiling, Flooring & Lighting",
    ],
    gallery: [
      {
        src: "/projects/excel-infocom-institute/excel-infocom-corridor.png",
        alt: "Excel Infocom Institute corridor",
        caption: "Full-height dual-tone storage wall opposite glazed office cabins.",
      },
      {
        src: "/projects/excel-infocom-institute/excel-infocom-cabins.png",
        alt: "Excel Infocom cabin entry",
        caption: "Timber-framed glass doors with frosted privacy bands.",
      },
    ],
    layoutVariant: "editorial-split",
  },
  {
    slug: "residential-projects",
    title: "Residential Projects",
    shortTitle: "Residential",
    category: "Residential",
    location: "West Bengal",
    featured: true,
    coverImage: "/projects/residential-projects/residential-classic-living-room.jpg",
    coverAlt: "Classic residential living room with warm lighting and carved seating",
    summary:
      "Bespoke private residences combining warm ambient lighting, textured feature walls, and custom-crafted furniture and wardrobes.",
    concept:
      "Intimate domestic spaces tailored to each family's lifestyle—balancing classic warmth, tactile upholstery, and concealed cove lighting.",
    features: [
      "Warm lighting and luxurious finishes",
      "Decorative floral wallpaper with warm backlighting",
      "Contemporary wardrobe with premium finishes",
      "Premium upholstered headboard with vertical panel detailing",
    ],
    scope: [
      "Residential Interior Design",
      "Custom Furniture & Wardrobes",
      "Lighting & Wallpaper Styling",
      "Turnkey Execution",
    ],
    gallery: [
      {
        src: "/projects/residential-projects/residential-classic-living-room.jpg",
        alt: "Classic living room interior",
        caption: "Classic living room with warm timber flooring and sculpted seating.",
      },
      {
        src: "/projects/residential-projects/residential-master-bedroom.jpg",
        alt: "Master bedroom with upholstered headboard",
        caption: "Master bedroom featuring vertical-panel headboard and backlit floral wallpaper.",
      },
    ],
    layoutVariant: "asymmetric",
  },
];

// Fix Ola coverImage path cleanly
PROJECTS.forEach((p) => {
  if (p.slug === "ola-office-kolkata") {
    p.coverImage = "/projects/ola-office-kolkata/ola-waiting-lounge.png";
  }
});

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string, count = 3): ProjectItem[] {
  const current = getProjectBySlug(currentSlug);
  const others = PROJECTS.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, count);
  const sameCat = others.filter((p) => p.category === current.category);
  const diffCat = others.filter((p) => p.category !== current.category);
  return [...sameCat, ...diffCat].slice(0, count);
}
