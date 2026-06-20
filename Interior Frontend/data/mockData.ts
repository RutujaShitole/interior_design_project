export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  sqft: number;
  location: string;
  timeline: string;
  concept: string;
  description: string;
  materials: string[];
  mainImage: string;
  galleryImages: string[];
  beforeImage: string;
  afterImage: string;
  testimonial: {
    client: string;
    role: string;
    content: string;
  };
  featured: boolean;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  coverImage: string;
}

export const servicesData: Service[] = [
  {
    id: "residential",
    title: "Residential Interior Design",
    subtitle: "Bespoke environments for modern living",
    description: "Creating refined personal spaces that seamlessly blend elegant aesthetics with functional harmony. Our residential projects celebrate individuality through curated luxury.",
    details: [
      "Custom villas and penthouse styling",
      "Tailored material and textile curation",
      "Ergonomic kitchen & wardrobe systems",
      "Curated luxury lighting and soundscapes"
    ],
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "commercial",
    title: "Commercial Interior Design",
    subtitle: "Brand-elevating, high-converting spaces",
    description: "Architecting commercially viable layouts designed to enrich customer journeys and maximize operational efficiency while projecting a strong brand identity.",
    details: [
      "Retail boutiques and experience galleries",
      "Premium dining and hospitality spaces",
      "Acoustic and flow optimization",
      "High-durability luxury specifications"
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "corporate",
    title: "Corporate Office Design",
    subtitle: "High-performance collaborative ecosystems",
    description: "Fostering synergy, focus, and wellness through progressive workplace layouts that capture corporate culture and empower modern teams.",
    details: [
      "Agile workspace planning & zoning",
      "Ergonomic furniture installations",
      "Executive boardrooms and VIP lounges",
      "Smart tech and system integration"
    ],
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "turnkey",
    title: "Turnkey Contracting",
    subtitle: "Flawless concept-to-completion realization",
    description: "Our core strength. Single-point accountability managing all material sourcing, site safety, vendor coordination, and strict budget ceilings.",
    details: [
      "Single-point billing & management",
      "Rigorous quality-control protocol",
      "Pre-negotiated millwork & material lines",
      "Zero-tolerance delivery compliance"
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "space-planning",
    title: "Space Planning",
    subtitle: "Mathematical spatial intelligence",
    description: "Maximizing the spatial footprint with high-precision engineering models. We examine structural limitations to ensure perfect functional utility.",
    details: [
      "Circulation and zoning matrix models",
      "Ergonomic standard alignment",
      "Structural compatibility analysis",
      "Future-adaptable configurations"
    ],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "3d-visualization",
    title: "3D Visualization",
    subtitle: "Hyper-realistic conceptual alignment",
    description: "Translating architectural philosophies into ultra-high-definition virtual walkthroughs so you experience materials and lighting before build.",
    details: [
      "Ultra-HD static interior renders",
      "360-degree immersive virtual tours",
      "Accurate material-reflectivity simulations",
      "Lighting analysis models"
    ],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "furniture-design",
    title: "Custom Furniture Design",
    subtitle: "Distinctive heirloom-grade craftsmanship",
    description: "Designing bespoke custom furniture pieces handcrafted in our specialized factories, built using global structural specifications and premium wood veneers.",
    details: [
      "Custom veneers, premium stones & metals",
      "Proprietary joint-crafting methods",
      "Space-calibrated fitments",
      "Luxury Italian fabric options"
    ],
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "project-management",
    title: "Project Management",
    subtitle: "Rigorous planning and timeline compliance",
    description: "Our management framework coordinates safety standard enforcement, material tracking checklists, and budget tracking systems to guarantee zero surprises.",
    details: [
      "Real-time digital status reporting",
      "Comprehensive cost-capping monitoring",
      "Procurement timeline tracking",
      "Multi-stage quality audits"
    ],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
  }
];

export const projectsData: Project[] = [
  {
    id: "double-height-lounge",
    title: "Double-Height Grand Lounge",
    slug: "double-height-lounge",
    category: "Luxury Residential",
    sqft: 2800,
    location: "Bandra West, Mumbai",
    timeline: "3 Months",
    concept: "Expansive volume and monumental scale connecting interior and exterior spaces through full-height glazing.",
    description: "A spectacular open-plan living and dining space featuring soaring double-height ceilings and floor-to-ceiling structural glazing. The minimalist palette of Italian marble floors, walnut veneer paneling and sleek black leather sofas creates a statement of refined luxury. The dining area merges seamlessly with the lounge to craft one of our most breathtaking spatial compositions.",
    materials: ["Italian Marble Flooring", "Structural Glazing", "Black Leather Upholstery", "Walnut Veneer Panels"],
    mainImage: "/project_images/18.jpeg",
    galleryImages: [
      "/project_images/3.jpeg"
    ],
    beforeImage: "/project_images/5 (2).jpeg",
    afterImage: "/project_images/18.jpeg",
    testimonial: {
      client: "Arjun & Priya M.",
      role: "Private Homeowners, Bandra West",
      content: "The scale of the living room is breathtaking. The seamless integration between the seating area and the dining space makes it perfect for hosting. ELARC delivered beyond every expectation."
    },
    featured: true
  },
  {
    id: "monolith-headquarters",
    title: "The Monolith Headquarters",
    slug: "monolith-headquarters",
    category: "Office Spaces",
    sqft: 45000,
    location: "Financial District, BKC",
    timeline: "6 Months",
    concept: "Minimalist brutalism combined with organic, warm light layers.",
    description: "Commissioned by a global asset management firm, this workspace redefines executive luxury. By utilizing raw concrete walls balanced with soft beige travertines, warm Scandinavian oak panels, and custom-engineered modular task desks, the office builds a high-performing collaborative ecosystem that prioritizes human ergonomics.",
    materials: ["Italian Travertine", "Raw Microconcrete", "Acoustic Oak Slatting", "Brushed Brass Accents"],
    mainImage: "/project_images/office.webp",
    galleryImages: [
      "/project_images/10.jpeg",
      "/project_images/11.jpeg",
      "/project_images/12.jpeg"
    ],
    beforeImage: "/project_images/13.jpeg",
    afterImage: "/project_images/office.webp",
    testimonial: {
      client: "Vikram Sen",
      role: "Managing Director, Monolith Capital",
      content: "ELARC achieved an incredible turnaround. They capped the cost exactly as promised, kept billing transparent, and delivered a space that our international partners praise as an architectural masterpiece."
    },
    featured: true
  },
  {
    id: "casa-scandinavia",
    title: "Casa Scandinavia Penthouse",
    slug: "casa-scandinavia",
    category: "Luxury Homes",
    sqft: 8500,
    location: "Worli Sea Face",
    timeline: "5 Months",
    concept: "Simplicity with substance: light oak, pure whites, and textured stones.",
    description: "A private high-rise penthouse celebrating the pure luxury of minimalist light. Every wall was treated with premium marble lime-plasters to reflect natural sunrise hues from the sea. Features custom-engineered Italian walk-in closets, an integrated structural fireplace element, and bespoke furniture handcrafted to align with architectural lines.",
    materials: ["Bianco Carrara Marble", "Lime Plaster Coat", "White Ash Oak", "Linen Wallcoverings"],
    mainImage: "/project_images/1 (2).jpeg",
    galleryImages: [
      "/project_images/2 (2).jpeg",
      "/project_images/3.jpeg",
      "/project_images/4.jpeg"
    ],
    beforeImage: "/project_images/5 (2).jpeg",
    afterImage: "/project_images/1 (2).jpeg",
    testimonial: {
      client: "Meera & Rajesh K.",
      role: "Private Homeowners",
      content: "Living here feels incredibly peaceful. The attention to detailing, from the micro-joints on the floor timber to the way shadows move across the custom travertine elements, shows ELARC's true mastery of craft."
    },
    featured: true
  },
  {
    id: "aethel-wellness-club",
    title: "Aethel Wellness Club",
    slug: "aethel-wellness-club",
    category: "Commercial",
    sqft: 18000,
    location: "Alibaug",
    timeline: "8 Months",
    concept: "Biophilic architectural sanctuary using stone monoliths and water streams.",
    description: "An ultra-premium spa and social lounge prioritizing high sensory immersion. Incorporating massive rough-cut natural black basalt stone blocks, linear water pools, and concealed lighting. The project required sophisticated waterproofing, structural loading planning, and bespoke architectural elements designed in collaboration with landscape planners.",
    materials: ["Black Basalt Stone", "Teakwood Decking", "Textured Slate Walls", "Concealed Solid Copper Trim"],
    mainImage: "/project_images/6.jpeg",
    galleryImages: [
      "/project_images/8.jpeg",
      "/project_images/9.jpeg"
    ],
    beforeImage: "/project_images/17.jpeg",
    afterImage: "/project_images/6.jpeg",
    testimonial: {
      client: "Siddharth Mehta",
      role: "CEO, Aethel Group",
      content: "ELARC handled the complicated structural loads of internal water pools effortlessly. They are not just interior decorators — they are highly competent turnkey engineers."
    },
    featured: true
  },
  {
    id: "illuminated-master-suite",
    title: "Illuminated Master Suite",
    slug: "illuminated-master-suite",
    category: "Luxury Homes",
    sqft: 850,
    location: "Worli, Mumbai",
    timeline: "2 Months",
    concept: "Contemporary comfort with dynamic ambient lighting and premium upholstery.",
    description: "A luxurious bedroom suite featuring a striking semi-circular illuminated stone headboard. Designed with acoustic consideration and layered ambient lighting to create a serene, restful atmosphere.",
    materials: ["Textured Stone", "Velvet Upholstery", "LED Ambient Channels", "Oak Flooring"],
    mainImage: "/project_images/7 (2).jpeg",
    galleryImages: [
      "/project_images/5.jpeg"
    ],
    beforeImage: "/project_images/5 (2).jpeg",
    afterImage: "/project_images/7 (2).jpeg",
    testimonial: {
      client: "Private Client",
      role: "Homeowner",
      content: "The illuminated headboard completely transformed our bedroom into a luxury hotel experience. The attention to detail is immaculate."
    },
    featured: true
  },
  {
    id: "linear-loft",
    title: "Linear Loft",
    slug: "linear-loft",
    category: "Residential",
    sqft: 4200,
    location: "Lonavala Foothills",
    timeline: "4 Months",
    concept: "Brutalist minimalism with floating floorplates and full glass panels.",
    description: "An elegant mountain holiday home. Floor-to-ceiling glass systems capture views of the green valley. Emphasizes clean parallel horizons, natural beige stones, and minimalist custom lighting channels designed to vanish completely during the day.",
    materials: ["Pietra Gray Marble", "Structural Glazing", "Raw Teak Wood", "Brushed Steel Panels"],
    mainImage: "/project_images/14.jpeg",
    galleryImages: [
      "/project_images/15.jpeg",
      "/project_images/16.jpeg"
    ],
    beforeImage: "/project_images/17.jpeg",
    afterImage: "/project_images/14.jpeg",
    testimonial: {
      client: "Anjali & Devendra S.",
      role: "Architectural Enthusiasts",
      content: "Every single horizontal architectural line aligns with absolute mathematical precision. ELARC matches international standards of luxury design execution."
    },
    featured: false
  },
  {
    id: "apex-corporate-tower",
    title: "Apex Tech Corporate Hub",
    slug: "apex-corporate-tower",
    category: "Corporate Interiors",
    sqft: 82000,
    location: "Vikhroli IT Park",
    timeline: "7 Months",
    concept: "Biophilic high-tech environment optimized for workflow efficiency and staff wellness.",
    description: "A monumental 82,000 sqft workplace design for a global software brand. Standard-setting design emphasizing acoustic insulation panels, ergonomic active workstations, healthy indoor air micro-filtering systems, and stunning modern breakout zones with lush green planters.",
    materials: ["Acoustic Fabric Panels", "Eco-Certified Engineered Wood", "Recycled Steel Modules", "Tensioned Fabric Ceilings"],
    mainImage: "/project_images/13.jpeg",
    galleryImages: [
      "/project_images/11.jpeg",
      "/project_images/12.jpeg"
    ],
    beforeImage: "/project_images/10.jpeg",
    afterImage: "/project_images/13.jpeg",
    testimonial: {
      client: "Rohit Deshmukh",
      role: "Head of Infrastructure, Apex Software Corp",
      content: "ELARC executed this massive scale project with perfect alignment to global MNC guidelines. Their turnkey workflow, cost-capping, and safety monitoring were exemplary."
    },
    featured: false
  },
  {
    id: "modern-home-office",
    title: "Modern Home Office",
    slug: "modern-home-office",
    category: "Office Spaces",
    sqft: 400,
    location: "Bandra West",
    timeline: "1 Month",
    concept: "Focused productivity through clean lines and ergonomic comfort.",
    description: "A contemporary home office designed for maximum focus. Features a floating square lighting channel, custom open library shelving, and accented with vibrant red lounge chairs to break the neutral palette.",
    materials: ["Matte Black Metal", "Engineered Wood", "Linear LED Profile", "Textured Paint"],
    mainImage: "/project_images/12.jpeg",
    galleryImages: [
      "/project_images/11.jpeg"
    ],
    beforeImage: "/project_images/10.jpeg",
    afterImage: "/project_images/12.jpeg",
    testimonial: {
      client: "Private Client",
      role: "Homeowner",
      content: "A perfect blend of functionality and style. The custom lighting and shelving make this my favorite room in the house."
    },
    featured: false
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: "1",
    title: "The Poetics of Space: Luxury Minimalism in Architecture",
    slug: "poetics-of-space-luxury-minimalism",
    excerpt: "Exploring how luxury is defined not by ornamentation, but by spatial proportions, light layers, and high-precision raw materials.",
    content: "<p>In modern high-end architectural design, luxury has undergone a fundamental transformation. Rather than displaying grand gold gilded carvings and complex visual patterns, today's premium structures celebrate simplicity, proportion, and the purity of natural light.</p><p>True spatial quality manifests in raw texture. When Travertine stone meets brushed bronze metal, there is an unspoken dialogue of weight, durability, and timeless permanence. We focus on 'Form follows Function' to build functional spaces that allow room for human breath and visual comfort.</p><p>By reducing unnecessary visual noise, each functional element receives architectural significance. A solitary Travertine wall becomes a sculpture; a clean mountain silhouette visible through a structural glass pane becomes a living painting. At ELARC, we believe this minimalist approach creates spaces that evoke pure emotional serenity.</p>",
    date: "May 12, 2026",
    category: "Design Philosophy",
    readTime: "4 min read",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "2",
    title: "Understanding Turnkey Execution: The Ultimate Guide",
    slug: "understanding-turnkey-execution",
    excerpt: "Why corporate offices and luxury homes benefit from a single point of accountability. Learn how we prevent budget overruns.",
    content: "<p>Turnkey execution is the gold standard for complex interior buildouts. Many clients make the mistake of hiring separate designers, structural consultants, masonry vendors, and carpentry teams, resulting in fractured communications and massive budget overruns.</p><p>A proper turnkey system consolidates responsibility into a single, highly accountable entity. The design intent translates directly to shop-drawings, material purchase specs, and final on-site installation, reducing errors to zero.</p><p>Furthermore, ELARC's signature 'cost-capped delivery' prevents typical inflation of project costs. Our direct supply relationships with high-quality European and local factories mean we secure premium materials at optimized rates and share those advantages with our clients, completely eliminating surprise billing.</p>",
    date: "April 28, 2026",
    category: "Execution",
    readTime: "6 min read",
    coverImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "3",
    title: "Lighting Design: Crucial Rules for High-End Office Spaces",
    slug: "lighting-design-high-end-offices",
    excerpt: "How dynamic circadian light levels and low-glare luminaires boost team focus and spatial quality.",
    content: "<p>Office spaces should never be illuminated using harsh, uniform fluorescent light boxes. Proper corporate lighting acts as an architectural layer that guides focus, highlights luxury textures, and synchronizes office team biological clocks.</p><p>By using smart LED systems that match the color temperatures of natural sunlight outside (warm morning levels, bright white afternoon peaks, soft golden evening registers), we reduce fatigue and stress levels.</p><p>We conceal lighting elements inside architectural ceiling channels, casting soft ambient glows while utilizing focused, low-glare luminaires exactly above desk surfaces. The result is a premium workspace that feels elevated, comfortable, and productive.</p>",
    date: "March 15, 2026",
    category: "Office Spaces",
    readTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80"
  }
];

export const faqData = [
  {
    question: "What does 'Turnkey Contracting' mean?",
    answer: "Turnkey contracting means we take complete, end-to-end responsibility for the project. From initial space planning and hyper-realistic 3D visualizations, to structural engineering, material procurement, civil work, custom carpentry in our factories, and final hand-over. You deal with a single team, a single bill, and receive zero coordination stress."
  },
  {
    question: "How do you guarantee a 'Cost-Capped' delivery?",
    answer: "Unlike traditional designers who charge modular percentages that inflate when costs rise, we provide a detailed structural bill of quantities (BOQ) with locked-in material rates. Once signed, the budget is capped. We absorb any downstream material cost inflations, ensuring complete budget security and transparent, surprise-free billing."
  },
  {
    question: "What is your typical project timeline?",
    answer: "Depending on the scale: premium residential projects range between 4 to 6 months; corporate offices up to 50,000 sqft are typically executed in 5 to 7 months. We establish strict timeline schedules backed by clear penalty clauses for delays, ensuring professional project delivery."
  },
  {
    question: "Do your projects carry a post-execution warranty?",
    answer: "Yes, all our interior works are backed by a comprehensive warranty package (typically 3 to 5 years depending on the material specs chosen). This covers structural timber integrity, hinges, custom glass installations, and wall-finishing layers, managed by a dedicated post-project support desk."
  },
  {
    question: "Can you collaborate with our pre-selected architects?",
    answer: "Absolutely. While we offer in-house design engineering, we frequently collaborate with premier international and national architectural design firms. In these projects, we act as the high-precision turnkey execution contractor, taking responsibility for translating their creative design schemes into built reality."
  }
];


export const brandPhilosophy = {
  quote: "Strength in every line. Beauty in every detail.",
  philosophy: "We believe that true luxury is architectural, timeless, and structural. It is found in clean lines, premium materials, and flawless construction details. We balance simplicity with substance, delivering space plans that flow naturally and structural elements built to endure for generations.",
  mission: "To redefine interior design through a fully unified design-to-build pipeline, eliminating coordination friction and delivering premium, cost-capped spaces with absolute transparency. We engineer environments that prioritize human comfort, functional efficiency, and enduring structural quality — ensuring every project is delivered on time, within locked budgets, and to the highest standards of craftsmanship.",
  vision: "To become India's most trusted turnkey interior contracting firm — recognized for uncompromising quality, zero-surprise pricing, and architectural innovation. We envision a future where every home, office, and commercial space we touch becomes a benchmark of precision engineering and timeless design, setting new industry standards for client trust and execution excellence.",
  founder: {
    name: "Vikram R. Rawat",
    role: "Founder & Lead Architect",
    bio: "With over 12 years of structural engineering and premium spatial design experience managing commercial projects for multinational corporations and high-end residential clients across the country, Vikram established ELARC to solve the coordination gaps that plague the design and build industry. Under his leadership, the firm has delivered over 200,000 sqft of turnkey premium spaces with 100% transparent execution.",
    image: "/images/founder.png"
  }
};
