import { Product, Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    name: "Electronics",
    icon: "Tv",
    description: "Premium screens, monitors, and smart home appliances.",
    color: "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100"
  },
  {
    name: "Gadgets",
    icon: "Smartphone",
    description: "Wearables, audio equipment, and wireless tech accessories.",
    color: "bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100"
  },
  {
    name: "Kitchen Products",
    icon: "ChefHat",
    description: "High-performance cookers, blenders, and coffee makers.",
    color: "bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100"
  },
  {
    name: "Home Essentials",
    icon: "Home",
    description: "Smart vacuums, purifiers, sleek tumblers, and organizers.",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100"
  },
  {
    name: "Beauty Products",
    icon: "Sparkles",
    description: "Top-rated skincare serums, masks, and styling devices.",
    color: "bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100"
  },
  {
    name: "Mobile Accessories",
    icon: "Cpu",
    description: "High-speed chargers, protective gear, and portable power.",
    color: "bg-cyan-50 text-cyan-600 border-cyan-100 hover:bg-cyan-100"
  },
  {
    name: "Fashion",
    icon: "Shirt",
    description: "Trending minimalist clothing, bags, and eyewear.",
    color: "bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100"
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Noise Pulse 2 Max Smart Watch",
    price: "₹1,499",
    numericPrice: 1499,
    category: "Gadgets",
    rating: 4.5,
    reviewCount: 1420,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Large 1.85\" Display, Bluetooth Calling, 550 Nits Brightness, Smart Watch with Multi-Sport Modes and 10-day battery life.",
    features: [
      "Massive 1.85-inch LCD screen for ultra-clear visibility",
      "Direct Bluetooth Calling with built-in mic and speaker",
      "550 Nits brightness makes it easily readable under direct sunlight",
      "Comprehensive health tracking: Heart Rate, SpO2, and Sleep Monitor",
      "IP68 sweat and water resistance for intense workouts"
    ],
    cons: [
      "Companion application features some unskippable ads",
      "Automatic screen wake can occasionally have a 1-second lag"
    ],
    buyLabel: "View on Amazon",
    dateAdded: "2026-01-10",
    featured: true,
    isHot: true
  },
  {
    id: "2",
    title: "Sony WH-1000XM4 Noise Cancelling Headphones",
    price: "₹19,990",
    numericPrice: 19990,
    category: "Gadgets",
    rating: 4.9,
    reviewCount: 3840,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Industry-leading active noise canceling overhead headphones with Dual Noise Sensor technology and premium Hi-Res sound quality.",
    features: [
      "Dual Noise Sensor tech with HD Noise Cancelling Processor QN1",
      "Touch sensor controls to pause, play, skip tracks, and adjust volume",
      "Up to 30 hours of battery life with convenient quick-charging",
      "Speak-to-chat technology automatically reduces volume during conversations",
      "Edge-AI co-developed with Sony Music Studios for high-fidelity audio upscaling"
    ],
    cons: [
      "Multipoint connection can occasionally drop with certain older laptops",
      "Included travel case is somewhat bulky for compact backpacks"
    ],
    buyLabel: "Get Current Deal",
    dateAdded: "2026-02-15",
    featured: true,
    isHot: true
  },
  {
    id: "3",
    title: "Logitech MX Master 3S Wireless Mouse",
    price: "₹8,495",
    numericPrice: 8495,
    category: "Electronics",
    rating: 4.8,
    reviewCount: 950,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Ergonomic ultra-precise wireless mouse featuring quiet-click technology, an 8K DPI sensor, and an electromagnetic MagSpeed scrolling wheel.",
    features: [
      "Incredibly quiet clicks deliver satisfying, reduced-noise tactile feedback",
      "8,000 DPI sensory tracking works flawlessly on virtually any surface, including glass",
      "MagSpeed Electromagnetic scroll wheel spins 1,000 lines per second in silence",
      "Perfect ergonomic shape supports your palm and wrists during long workdays",
      "Flow-enabled control lets you copy-paste text and files across up to 3 computers"
    ],
    cons: [
      "Available primarily in right-handed design profile only",
      "Slightly heavy compared to minimalist travel mice"
    ],
    buyLabel: "Buy on Amazon",
    dateAdded: "2026-03-01",
    featured: true,
    isHot: false
  },
  {
    id: "4",
    title: "Instant Pot Duo 7-in-1 Pressure Cooker",
    price: "₹7,299",
    numericPrice: 7299,
    category: "Kitchen Products",
    rating: 4.7,
    reviewCount: 4210,
    image: "https://images.unsplash.com/photo-1584990344667-51ce8c97ec9e?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "The quintessential multi-cooker replacing 7 kitchen appliances: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, and food warmer.",
    features: [
      "Prepares food up to 70% faster than conventional cooking methodologies",
      "13 fully customized smart programs touch-activated on the front panel",
      "Food-grade stainless steel inner pot with a tri-ply bottom for even heat distribution",
      "Over 10 built-in safety mechanisms including overheat protection and safety lid-lock",
      "Dishwasher-safe lid, inner pot, and utility accessories for effortless cleanup"
    ],
    cons: [
      "Replacing the silicone sealing rings is recommended every 12 months",
      "Large footprint occupies notable counter space in tiny kitchens"
    ],
    buyLabel: "Check Price",
    dateAdded: "2026-03-20",
    featured: false,
    isHot: true
  },
  {
    id: "5",
    title: "Samsung Galaxy Tab S8 Ultra",
    price: "₹84,999",
    numericPrice: 84999,
    category: "Electronics",
    rating: 4.6,
    reviewCount: 310,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "The ultimate massive-screen productivity tablet boasting a stunning 14.6\" Super AMOLED display, premium Snapdragon CPU, and include ultra-responsive S-Pen.",
    features: [
      "Gigantic 14.6-inch Super AMOLED screen with snappy 120Hz refresh rate",
      "Ultra-low latency S-Pen accessory included in the box for drawing and writing",
      "Powerful Qualcomm Snapdragon 8 Gen 1 processor guarantees gaming speed",
      "Dual front-facing wide angle cameras with 4K video recording excellence",
      "Dex Mode creates a fully seamless desktop computer atmosphere anywhere"
    ],
    cons: [
      "May feel overly unwieldy when used strictly as a single-hand e-reader",
      "Expensive price tag for non-professional utility usage"
    ],
    buyLabel: "Get Marketplace Deal",
    dateAdded: "2026-04-05",
    featured: false,
    isHot: false
  },
  {
    id: "6",
    title: "Cosmic Byte Mechanical Keyboard",
    price: "₹2,199",
    numericPrice: 2199,
    category: "Gadgets",
    rating: 4.4,
    reviewCount: 840,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Compact tenkeyless mechanical board designed with clicky blue switches, vivid RGB customizable lighting, and integrated anti-ghosting keys.",
    features: [
      "Tactile Outemu Blue mechanical switches for satisfying sound click and typing feel",
      "Full spectrum RGB backlighting with 18 pre-loaded gaming animation modes",
      "Anti-ghosting capabilities across all keys ensures inputs register accurately",
      "Rugged aluminum faceplate structure provides heavyweight stability and durability",
      "Braided key cord with gold plated USB housing ensures static-free connection"
    ],
    cons: [
      "Generates deep mechanical click sounds that might disturb quiet workspaces",
      "Keycap font typeface has a gaming aesthetic that some professionals find distracting"
    ],
    buyLabel: "View on Amazon",
    dateAdded: "2026-04-18",
    featured: false,
    isHot: false
  },
  {
    id: "7",
    title: "Apple AirPods Pro (2nd Gen)",
    price: "₹18,900",
    numericPrice: 18900,
    category: "Mobile Accessories",
    rating: 4.8,
    reviewCount: 2240,
    image: "https://images.unsplash.com/photo-1588449668338-d15168b5a4c5?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Intelligent in-ear audio powered by the custom H2 chip. Features 2x stronger Active Noise Cancellation, Adaptive Audio, and conversation awareness.",
    features: [
      "Custom Apple-designed H2 audio chip delivers multi-dimensional clear sound",
      "Twice the noise-cancelling power of the previous AirPods generation",
      "Adaptive Audio custom-blends noise control dynamically as your surroundings shift",
      "MagSafe charging case featuring built-in micro-speaker and precision find loop",
      "Four pairs of soft-silicone ear tip sizes included for custom comfortable sealing"
    ],
    cons: [
      "Advanced features are locked behind the iOS/macOS system setting barrier",
      "Touch volume swiping stems requires precise finger positioning"
    ],
    buyLabel: "Get AirPods Deal",
    dateAdded: "2026-05-02",
    featured: true,
    isHot: true
  },
  {
    id: "8",
    title: "Dyson V8 Absolute Cordless Vacuum",
    price: "₹32,900",
    numericPrice: 32900,
    category: "Home Essentials",
    rating: 4.7,
    reviewCount: 1120,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Lightweight cordless stick vacuum cleaner engineered to deep clean whole homes. Offers up to 40 minutes of powerful fade-free suction.",
    features: [
      "Engineered with detangling de-tangling technology to capture long pet hairs",
      "Converts easily into a compact handhold vacuum for hard-to-reach vehicle cleaning",
      "Advanced whole-machine filtration captures allergen particles and expels clean air",
      "Powerful Dyson digital motor V8 spins up to 110,000rpm for superior carpet extraction",
      "No-touch hygienic dirt emptying bin dumps debris downward in a single pull"
    ],
    cons: [
      "Max/Boost suction mode drains battery charge rapidly in under 8 minutes",
      "Trigger-activated start mechanism must be held down during operation"
    ],
    buyLabel: "View Marketplace",
    dateAdded: "2026-05-12",
    featured: true,
    isHot: false
  },
  {
    id: "9",
    title: "Kindle Paperwhite (16 GB)",
    price: "₹13,999",
    numericPrice: 13999,
    category: "Electronics",
    rating: 4.8,
    reviewCount: 3120,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "6.8\" glare-free screen with adjustable warm light. Up to 10 weeks of battery life, waterproof, and sports and a 20% faster page turn speed.",
    features: [
      "Stunning 300 ppi glare-free e-ink screen reads precisely like ink on printed page",
      "Adjustable warmth shade slides from bright white to soothing golden amber hue",
      "IPX8 waterproof built to withstand continuous accidental submersion in water pools",
      "Generous 16 GB memory storage accommodates thousands of audiobooks and novels",
      "A single battery charge via standard USB-C lasts up to 10 full runtime weeks"
    ],
    cons: [
      "Browser engine is extremely minimalistic and limited to basic web reading",
      "Does not feature built-in audio speakers (requires Bluetooth headphones)"
    ],
    buyLabel: "Buy on Amazon",
    dateAdded: "2026-05-22",
    featured: false,
    isHot: true
  },
  {
    id: "10",
    title: "Stanley Quencher H2.0 FlowState Flow",
    price: "₹3,999",
    numericPrice: 3999,
    category: "Home Essentials",
    rating: 4.6,
    reviewCount: 2210,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "The hyper-viral double-wall vacuum insulated travel tumbler. Keeps cold liquids iced for up to 48 hours, made of recycled sanitary steel.",
    features: [
      "Keeps drinks iced for 2 full days, cold for 11 hours, and boiling hot for 7 hours",
      "Eco-conscious engineering using 90% recycled food-grade 18/8 stainless steel",
      "FlowState rotating cover features 3 positions: straw opening, standard splash-resistant close",
      "Ergonomic comfort-grip handle makes it extremely easy to carry anywhere",
      "Slim tapered bottom base fits perfectly in standard automobile cup holders"
    ],
    cons: [
      "Can leak slowly if turned completely upside down with the straw inserted",
      "Outer surface shell paint can occasionally chip if repeatedly scraped against concrete"
    ],
    buyLabel: "Get Viral Deal",
    dateAdded: "2026-06-01",
    featured: true,
    isHot: true
  },
  {
    id: "11",
    title: "Laneige Lip Sleeping Mask",
    price: "₹1,430",
    numericPrice: 1430,
    category: "Beauty Products",
    rating: 4.7,
    reviewCount: 1690,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Hydrating overnight treatment enriched with hyaluronic acid, Vitamin C, and nourishing berry fruit complexes to cure dry, chapped lips.",
    features: [
      "Berry Mix Complex delivers sweet berries scent and heavy antioxidants",
      "Exclusive Moisture Wrap technology locks in hydration and vital active ingredients",
      "Vitamin C encourages soft lips texture by gently exfoliating skin flakes overnight",
      "Include custom compact applicator wand for clean hygienically sound scoop-outs",
      "Non-sticky, thick texture melts smoothly feel on skin lines upon contact"
    ],
    cons: [
      "Applicator spoon is easy to misplace due to its miniature size",
      "Contains artificial fragrances which ultra-sensitive skin types may dislike"
    ],
    buyLabel: "Shop Laneige Custom",
    dateAdded: "2026-06-05",
    featured: false,
    isHot: false
  },
  {
    id: "12",
    title: "CeraVe Hydrating Facial Cleanser",
    price: "₹1,250",
    numericPrice: 1250,
    category: "Beauty Products",
    rating: 4.8,
    reviewCount: 4920,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=600",
    link: "https://amazon.com",
    desc: "Dermatologist-recommended non-foaming hydrating wash formulated with three essential healthy ceramides and hydrating hyaluronic acid.",
    features: [
      "Formulated with Ceramides 1, 3, and 6-II to rebuild protective barrier layer",
      "Hyaluronic acid targets water molecules to lock in critical moisture reserves",
      "MVE Technology guarantees controlled release of hydration over up to 24 hours",
      "Non-foaming milk gel texture lifts away oil and light makeup in gentle sweeps",
      "Earned official seal of validation from National Eczema Association panels"
    ],
    cons: [
      "Does not create standard rich soapy foam bubbles some users prefer",
      "Struggles to completely lift stubborn, high-strength waterproof mascara"
    ],
    buyLabel: "Check on Amazon",
    dateAdded: "2026-06-12",
    featured: false,
    isHot: false
  }
];

export const MOCK_REVIEWS: Record<string, typeof INITIAL_PRODUCTS[0]['id'][]> = {};

export const DEFAULT_REVIEWS: Record<string, any[]> = {
  "1": [
    { id: "r1", author: "Sarah M.", rating: 5, date: "2026-05-14", comment: "Honestly surprised by the quality for ₹1,500. Battery lasts over a week, and phone notifications are lag-free. Highly recommended!", verified: true },
    { id: "r2", author: "Rajesh K.", rating: 4, date: "2026-05-22", comment: "Excellent display! Recommending it. The count of sports modes is great, and sleep tracking looks very accurate.", verified: true }
  ],
  "2": [
    { id: "r3", author: "James L.", rating: 5, date: "2026-06-01", comment: "Best headphones on Earth. The passive noise cancelling handles loud gym din perfectly, and the battery feels bottomless.", verified: true },
    { id: "r4", author: "Elena R.", rating: 4.5, date: "2026-06-08", comment: "Ultra-comfortable ear cushions. Seamlessly hops between my MacBook and phone. Audiophile-level resolution.", verified: true }
  ]
};
