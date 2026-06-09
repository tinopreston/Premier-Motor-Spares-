import { ProductCategory, Product, Branch, BlogPost, Testimonial, GalleryItem } from './types';

export const LOGO_URL = "https://scontent.fjnb12-1.fna.fbcdn.net/v/t39.30808-1/689467135_2356883758139990_1724336196355748859_n.jpg?stp=dst-jpg_tt6&cstp=mx1254x1254&ctp=s200x200&_nc_cat=104&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=0IL7RPGft0gQ7kNvwHpkumw&_nc_oc=AdrUIdgVAhDO0hBaa7UnHkUulKY1GQGAx8fIFqyL5pQmd3tJiHYkpBKSBZhyFE0NSEk&_nc_zt=24&_nc_ht=scontent.fjnb12-1.fna&_nc_gid=5scN-mwu2rO9tIZK4SCrog&_nc_ss=7a2a8&oh=00_Af-wMVoNtTa32R55WLcOF86XoWgGIoc7zfSNjhbeRqnCEg&oe=6A2DC5F7";

export const CONTACT_INFO = {
  phone1: "+263 832 843 912",
  phone2: "+263 772 324 027",
  whatsapp1: "+263 832 843 912",
  whatsapp2: "+263 732 324 027",
  email: "ken@premiermotorspares.co.zw",
  mainWhatsappLink: "https://wa.me/263832843912",
  whatsappNumForApi: "263832843912"
};

export const CATEGORIES: ProductCategory[] = [
  {
    id: "cat_brakes",
    name: "Brake Pads & Braking Systems",
    slug: "brake-pads-braking-systems",
    description: "Premium ceramic & semi-metallic brake pads, rotors, drums, and brake fluid for guaranteed stopping power.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    partsCount: 240
  },
  {
    id: "cat_bearings",
    name: "Bearings",
    slug: "bearings",
    description: "High-grade wheel bearings, tensioner bearings, and hub units designed to withstand the toughest road conditions.",
    image: "https://images.unsplash.com/photo-1530124566582-ab6ad8983b00?auto=format&fit=crop&w=600&q=80",
    partsCount: 180
  },
  {
    id: "cat_cooling",
    name: "Cooling System Solutions",
    slug: "cooling-system-solutions",
    description: "Keep your engine temperature regulated with premium radiators, water pumps, thermostats, and coolants.",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    partsCount: 155
  },
  {
    id: "cat_belts",
    name: "Fan Belts",
    slug: "fan-belts",
    description: "Heavy-duty serpentine belts, timing belts, and V-belts crafted from reinforced rubber for reliable drive power.",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80",
    partsCount: 95
  },
  {
    id: "cat_coils",
    name: "Ignition Coils",
    slug: "ignition-coils",
    description: "High-performance ignition coils and spark plugs engineered to deliver uniform firing and optimize engine fuel efficiency.",
    image: "https://images.unsplash.com/photo-1625047509168-a402d2f237af?auto=format&fit=crop&w=600&q=80",
    partsCount: 120
  },
  {
    id: "cat_tail_lamps",
    name: "Tail Lamps & Body Parts",
    slug: "tail-lamps-body-parts",
    description: "OEM and premium aftermarket tail lamps, headlights, side mirrors, and bumper accessories for major vehicle models.",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
    partsCount: 310
  },
  {
    id: "cat_filters",
    name: "Filters",
    slug: "filters",
    description: "Essential oil, air, fuel, and cabin air filters to protect your engine block and guarantee clean interior ventilation.",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80",
    partsCount: 420
  },
  {
    id: "cat_batteries",
    name: "Batteries",
    slug: "batteries",
    description: "Maintenance-free automotive batteries with high cold cranking amps (CCA) for dependable fast seasonal starting.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    partsCount: 45
  },
  {
    id: "cat_suspension",
    name: "Suspension Parts",
    slug: "suspension-parts",
    description: "Control arms, shock absorbers, ball joints, bush kits, and tie rods for maximum steering control and riding comfort.",
    image: "https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&w=600&q=80",
    partsCount: 290
  },
  {
    id: "cat_lubricants",
    name: "Engine Oils & Lubricants",
    slug: "engine-oils-lubricants",
    description: "Top-tier synthetic oils, gear lubricants, transmission fluids, and greases from world-acclaimed chemical manufacturers.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    partsCount: 85
  },
  {
    id: "cat_service_kits",
    name: "Service Kits",
    slug: "service-kits",
    description: "Complete all-in-one maintenance convenience packs combining essential filters, sparking plugs, and accessories per model.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    partsCount: 110
  },
  {
    id: "cat_electrical",
    name: "Electrical Parts",
    slug: "electrical-parts",
    description: "Alternators, starter motors, car fuses, wire harnesses, sensors, and relays supporting stable vehicle electrics.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    partsCount: 195
  },
  {
    id: "cat_accessories",
    name: "Accessories",
    slug: "accessories",
    description: "Premium floor mats, phone mounts, steering wheel covers, wiper blades, and lifestyle automobile styling additions.",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80",
    partsCount: 150
  },
  {
    id: "cat_toyota",
    name: "Toyota Parts",
    slug: "toyota-parts",
    description: "Dedicated replacement spares specialized for popular Toyota Hilux, Land Cruiser, Corolla, Wish, and Hiace vehicles.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80",
    partsCount: 650
  },
  {
    id: "cat_nissan",
    name: "Nissan Parts",
    slug: "nissan-parts",
    description: "Specialist genuine & quality aftermarket components for Hardbody NP300, X-Trail, Navara, and Patrol series.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
    partsCount: 430
  },
  {
    id: "cat_mazda",
    name: "Mazda Parts",
    slug: "mazda-parts",
    description: "Engine components, steering mechanisms, and electrical parts customized precisely for Mazda BT-50, Demio, and CX series.",
    image: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=600&q=80",
    partsCount: 320
  },
  {
    id: "cat_honda",
    name: "Honda Parts",
    slug: "honda-parts",
    description: "Genuine OEM parts and sturdy equivalent options for Honda Fit, Civic, CR-V, and Accord motors.",
    image: "https://images.unsplash.com/photo-1606575953902-2d5b613e7a3b?auto=format&fit=crop&w=600&q=80",
    partsCount: 220
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod_brake_pads",
    name: "Heavy Duty Premium Brake Pads",
    categorySlug: "brake-pads-braking-systems",
    categoryName: "Brake Pads & Braking Systems",
    price: "From $35",
    description: "High-grade performance ceramic brake pads minimizing screech, keeping thermal wear to a absolute minimum to prolong rotor lifespan in hot climates.",
    benefit: "Guarantees up to 50,000 km of secure, near-silent Braking power.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-BP908-HD",
    compatibleBrands: ["Toyota", "Nissan", "Mazda", "Ford", "Isuzu"]
  },
  {
    id: "prod_bearings",
    name: "Double-Row Wheel Bearing Hub Assemblies",
    categorySlug: "bearings",
    categoryName: "Bearings",
    price: "From $25",
    description: "Tough industrial steel bearings pre-lubed and sealed tightly against road grit, sand, and deep water pool damage across Zimbabwean gravel pathways.",
    benefit: "Seamless low-friction high load driving with zero wobble.",
    image: "https://images.unsplash.com/photo-1530124566582-ab6ad8983b00?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-WB711-U",
    compatibleBrands: ["Toyota", "Mazda", "Honda", "Nissan"]
  },
  {
    id: "prod_fan_belts",
    name: "Reinforced Multi-V Serpentine Fan Belt",
    categorySlug: "fan-belts",
    categoryName: "Fan Belts",
    price: "From $15",
    description: "High modulus EPDM synthetic chemical compound belts built resilient against drying heat and mechanical shear stress. Maximum system pulley sync.",
    benefit: "Resistant to mechanical slippage, offering up to 80,000 km durability.",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-FB6PK-1240",
    compatibleBrands: ["Toyota", "Nissan", "Mazda", "Honda", "Hyundai"]
  },
  {
    id: "prod_coils",
    name: "Anti-Interference Ignition Coil Pack",
    categorySlug: "ignition-coils",
    categoryName: "Ignition Coils",
    price: "From $40",
    description: "Engineered with high conductive copper winding inside to prevent voltage shorts, ensuring smooth combustion start cycles and optimal fuel economy.",
    benefit: "Eliminates engine misfires completely and boosts spark response.",
    image: "https://images.unsplash.com/photo-1625047509168-a402d2f237af?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-IC902-S",
    compatibleBrands: ["Toyota", "Honda", "Nissan", "Mazda"]
  },
  {
    id: "prod_radiators",
    name: "Reinforced Core Aluminum Radiator",
    categorySlug: "cooling-system-solutions",
    categoryName: "Cooling System Solutions",
    price: "From $85",
    description: "Ultra high efficiency heat dispersion fins coupled with thick multi-ply plastic headers to survive standard African off-road shaking and radiator boiling issues.",
    benefit: "Improves heat dissipation by 35% compared to baseline cheap components.",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-RAD544-AL",
    compatibleBrands: ["Toyota", "Nissan", "Isuzu", "Mitsubishi"]
  },
  {
    id: "prod_oil_filters",
    name: "Micro-Fiber Element Engine Oil Filter",
    categorySlug: "filters",
    categoryName: "Filters",
    price: "From $8",
    description: "Multi-layered synthetic fibers that screen out microscopic combustion carbon deposits and metallic crumbs, ensuring internal engine grease is pure.",
    benefit: "Reduces engine component friction degradation, preserving clean oil flow.",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-OF100-XP",
    compatibleBrands: ["Toyota", "Nissan", "Mazda", "Honda", "Ford", "VW"]
  },
  {
    id: "prod_air_filters",
    name: "High Dust Capacity Air Intake Filter",
    categorySlug: "filters",
    categoryName: "Filters",
    price: "From $12",
    description: "Features deep pleated media that traps fine road silt and gravel dust typical of dried out region highways before entering combustion chambers.",
    benefit: "Safeguards peak gas mileage and optimizes overall engine horsepower.",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-AF203-D",
    compatibleBrands: ["Toyota", "Nissan", "Mazda", "Honda", "Isuzu"]
  },
  {
    id: "prod_batteries",
    name: "Maintenance-Free Silver-Alloy Battery (70AH)",
    categorySlug: "batteries",
    categoryName: "Batteries",
    price: "From $110",
    description: "Sealed structure prevents fluid evaporation in high seasonal heats. Extreme durable grid layout guarantees steady start voltage always.",
    benefit: "Outstanding starting reliability, zero servicing hassle, and long warranty.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-BATT-70MF",
    compatibleBrands: ["Toyota", "Nissan", "Mazda", "Ford", "Chevrolet"]
  },
  {
    id: "prod_shock_absorbers",
    name: "Heavy Duty Nitrogen Gas Shock Absorbers",
    categorySlug: "suspension-parts",
    categoryName: "Suspension Parts",
    price: "From $55",
    description: "Gas-pressurized twin-tube shocks designed to automatically dampen severe pothole impacts, providing safe handling on all uneven dirt structures.",
    benefit: "Ensures responsive vehicle stabilization and premium ride comfort.",
    image: "https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-SA-914-HD",
    compatibleBrands: ["Toyota", "Nissan", "Mazda", "Isuzu", "Mitsubishi"]
  },
  {
    id: "prod_tail_lamps",
    name: "Rear Tail Lamp Lens Housing Assembly",
    categorySlug: "tail-lamps-body-parts",
    categoryName: "Tail Lamps & Body Parts",
    price: "From $45",
    description: "Impact-resistant polycarbonate assembly offering superior clarity. Fits snugly to original car contours to lock out dust and rainy cloud moisture.",
    benefit: "Restores authentic pristine vehicle look and ensures maximum night visibility.",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-TL-TY12",
    compatibleBrands: ["Toyota", "Nissan", "Mazda"]
  },
  {
    id: "prod_engine_oil",
    name: "Fully Synthetic MotoMax 5W-30 Engine Oil (5L)",
    categorySlug: "engine-oils-lubricants",
    categoryName: "Engine Oils & Lubricants",
    price: "$45",
    description: "Advanced viscosity formula provides elite hot and cold temperature protection. Fights sludge compilation and keeps inner engine cylinder walls slick.",
    benefit: "Keeps performance high, boosts mileage, and stretches oil change intervals.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-SYN-5W30-5L",
    compatibleBrands: ["Toyota", "Nissan", "Mazda", "Honda", "Subaru"]
  },
  {
    id: "prod_service_kits",
    name: "Gold Grade Full Preventive Service Kit",
    categorySlug: "service-kits",
    categoryName: "Service Kits",
    price: "From $65",
    description: "Convenience tailored box packaging containing model-matching oil filter, air filter, spark plugs, high performance fuel filter, and sump seal ring.",
    benefit: "Get everything required for your major seasonal service with single-box efficiency.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    inStock: true,
    partNumber: "PMS-KIT-HILUX",
    compatibleBrands: ["Toyota", "Nissan", "Honda", "Mazda"]
  }
];

export const BRANCHES: Branch[] = [
  {
    id: "branch_vic_falls",
    name: "Victoria Falls Branch",
    address: "Stand 7238, Victoria Falls, Zimbabwe",
    mapAddress: "Stand 7238, Victoria Falls, Zimbabwe",
    phone: "+263 832 843 912",
    whatsapp: "+263 832 843 912",
    email: "ken@premiermotorspares.co.zw",
    googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15254.912999468!2d25.823485!3d-17.924444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19302636a0fb4011%3A0xe5a3c940c885da84!2sVictoria+Falls%2C+Zimbabwe!5e0!3m2!1sen!2szw!4v1689230554441!5m2!1sen!2szw",
    directionsUrl: "https://maps.google.com/?q=Stand+7238,+Victoria+Falls,+Zimbabwe",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM | Sat: 8:00 AM - 1:00 PM"
  },
  {
    id: "branch_hwange",
    name: "Hwange Branch",
    address: "Along Soonga Rd, Hwange, Zimbabwe",
    mapAddress: "Soonga Road, Hwange, Zimbabwe",
    phone: "+263 772 324 027",
    whatsapp: "+263 732 324 027",
    email: "ken@premiermotorspares.co.zw",
    googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30560.187441368943!2d26.471!3d-18.369!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1930fff736b4dbcb%3A0x8673a55ab8385da8!2sHwange%2C+Zimbabwe!5e0!3m2!1sen!2szw!4v1689230623291!5m2!1sen!2szw",
    directionsUrl: "https://maps.google.com/?q=Soonga+Rd,+Hwange,+Zimbabwe",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM | Sat: 8:00 AM - 1:00 PM"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog_brakes",
    title: "Signs You Need New Brake Pads Before It's Too Late",
    excerpt: "Squealing brakes, longer stopping distances, or vibrating pedals? Learn to spot visual warnings of brake erosion to prevent rotor destruction.",
    content: "Maintaining your vehicle's braking system is vital for safety on Zimbabwe's roads. Modern brake pads are designed with metal wear tabs that create a high-pitched squeal indicator when pad materials drop below 3mm.\n\n### Core Squeaking Diagnostics\nWhen you press down the physical brake pedal and hear a metallic friction grinding, it typically indicates two major points:\n1. Your ceramic material layer is completely depleted.\n2. The steel caliper structure is directly compressing against the steel brake disc.\n\nIf left unaddressed, this will score your rotors, potentially triggering catastrophic brake failure during sudden obstacle reactions. We highly recommend conducting checks every 10,000 km.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    date: "June 2, 2026",
    author: "Ken Matandirotya",
    tags: ["Braking System", "Maintenance", "Vehicle Safety"]
  },
  {
    id: "blog_belts",
    title: "When to Replace Your Fan Belt: A Complete Preventive Checklist",
    excerpt: "Engine screeching during wet cold starts? Discover how drying temperatures in northern regions affect rubber compound fan belts.",
    content: "Your serpentine belt coordinates power supply from your primary engine crankshaft out to the alternator, steering pumps, water cooling structures, and AC units. Constant heat causes rubber backbones to slowly dry, crack, and tear.\n\n### Primary Alert Indicators\n- **Physical Cracks**: Small crosswise splits spanning along the interior ribs.\n- **Screeching Noises**: Loose belt tension or rubber drying generates excessive slippage friction under accelerated workloads.\n- **Battery Battery Alternator Alarms**: If the belt slips significantly, your alternator won't run at optimal RPM, starving the electronic computer networks.\n\nWe recommend Replacing drive belts every 70,000 to 90,000 kilometers to guarantee you are never stranded in isolated routes.",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80",
    date: "May 28, 2026",
    author: "Tinashe Shoko",
    tags: ["Engine", "Belts", "Preventative Care"]
  },
  {
    id: "blog_bearings",
    title: "How to Know Your Wheel Bearings Are Seriously Worn Out",
    excerpt: "A vibrating steering wheel or continuous low growling that shifts pitch when you swerve can signal imminent bearing disintegration.",
    content: "Wheel bearings look like simple steel rings, but they carry the complete mechanical load of your high speed moving vehicle over Zimbabwe's gravel or paved highways. Road dust seepage degrades internal lubricants, encouraging metal-on-metal friction.\n\n### Spotting the Classic Growl\nA damaged wheel bearing creates a low-frequency hum, growl, or rumbling that sounds a lot like driving over tire-rumble strips on roads.\n\n- How to isolate: The drone usually increases in intensity as vehicle velocity climbs.\n- If you steer the car slightly left and the loud rumbling drops, the load has shifted away from the worn side, signaling which hub unit needs immediate replacement.\n- If a wheel bearing fails completely, the wheel can lock up at speed, with highly dangerous consequences.",
    image: "https://images.unsplash.com/photo-1530124566582-ab6ad8983b00?auto=format&fit=crop&w=600&q=80",
    date: "May 19, 2026",
    author: "Jonathan Moyo",
    tags: ["Bearings", "Wheel Hub", "Diagnostics"]
  },
  {
    id: "blog_overheating",
    title: "Why Your Car Overheats in Extreme Heat (and How to Avoid It)",
    excerpt: "From radiator blockages to bad coolant fluids: how to maintain cooling integrity when driving through warm regional plains.",
    content: "The climate around Victoria Falls and Hwange routinely tests the limits of automotive cooling systems. If your cabin temperature gauge shifts towards the dangerous red line, your engine is on the verge of cracking.\n\n### Classic Failure Points\n- **Leakage of Radiator Fluid**: Minor pinholes in water hoses let pressure escape, lowering the boiling limit.\n- **Stuck Thermostats**: A mechanical valve locked shut restricts refreshing fluid from circulating into the engine block.\n- **Clogged Condenser Fins**: Road dirt and insect buildup in the radiator block airflow from cooling internal fluids.\n\nIf your car starts overheating, switch off the AC, turn on your heater full blast to vent heat out of the engine bay, pull over safely, and let it cool completely before opening caps.",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    date: "April 15, 2026",
    author: "Ken Matandirotya",
    tags: ["Cooling System", "Troubleshooting", "Summer Driving"]
  },
  {
    id: "blog_engine_oil",
    title: "How to Select the Perfect Engine Oil to Double Engine Lifespans",
    excerpt: "Synthetics vs mineral oils. Viscosity weights (like 5W-30 versus 15W-40) decoded for heavy duty driving cycles.",
    content: "Your car oil is its lifeblood. It establishes a microscopic hydrodynamic barrier separating high-speed rotating steel pistons from hitting cylinder walls. Choosing incorrect weightings creates friction and robs your vehicle of horse power.\n\n### Viscosity Ratings Simplified\nTake standard **5W-30** multi-grade motor grease:\n- The **5W** ('Winter' rating) measures cold-temperature fluid movement. Lower numbers mean the lubricant pumps more easily on morning cold ignition.\n- The **30** specifies viscosity at standard operating heat (100°C). High ambient hot regions benefit from stable numbers to resist thinned oil breaking down under heavy transport towing burdens.\n\nSynthetic engine oils provide superior resistance to sludge buildup compared to budget mineral oils.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    date: "March 22, 2026",
    author: "Tinashe Shoko",
    tags: ["Lubricants", "Engine Oil", "Performance"]
  },
  {
    id: "blog_service_kits",
    title: "Why Regular Service Kits save thousands in long-term repairs",
    excerpt: "Bundling filters, plugs, and fluids together ensures comprehensive preventative tune ups, keeping resale values high.",
    content: "Many drivers replace parts only when they break. This reactive maintenance is highly expensive. Buying complete Service Kits promotes uniform, scheduled renewal of interdependent wear items.\n\n### Comprehensive Kit Benefits\nReplacing only an oil filter while leaving an airborne dusty air filter suffocating engine cylinders forces the vacuum systems to work harder, degrading internal gas mileage. Replacing fuel filters, spark plugs, cabin and air filters simultaneously during oil flushes stabilizes internal combustion balances.\n\nBy performing periodic maintenance with a complete service kit, your car returns flawless gas consumption and preserves factory resale values.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    date: "February 10, 2026",
    author: "Jonathan Moyo",
    tags: ["Service Kits", "Efficiency", "Car Maintenance"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test1",
    name: "Prester Ncube",
    role: "Local Safari Tour Director, Vic Falls",
    text: "With tourists relying on our safari 4x4s, mechanical downtime is not an option. Premier Motor Spares has supplied us with genuine Land Cruiser brake kits and bearings for years. Truly professional guys!",
    rating: 5
  },
  {
    id: "test2",
    name: "Engineer Lovemore Sibanda",
    role: "Senior Diesel Fleet Mechanic, Hwange",
    text: "Finding high-grade radiator solutions and heavy duty suspension bushes in Zimbabwe can be a challenge. Premier’s stock availability is second to none, and Ken is always on WhatsApp ready to resolve custom enquiries in minutes.",
    rating: 5
  },
  {
    id: "test3",
    name: "Amara Chitepo",
    role: "Daily Commuter (Toyota Wish Owner)",
    text: "I didn't know anything about part numbers, but the WhatsApp Parts Finder tool was incredibly easy. I filled out my car details, submitted, and they had the exact fan belt waiting for me at the Victoria Falls Stand Stand Stand.",
    rating: 5
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal1",
    title: "Premium Braking Solutions Display",
    category: "products",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gal2",
    title: "Victoria Falls Front Desk",
    category: "store",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gal3",
    title: "Stock Arrival: Heavy Duty Shocks",
    category: "arrivals",
    image: "https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gal4",
    title: "Professional Mechanical Support",
    category: "team",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gal5",
    title: "Sealed Hub Bearings & Components",
    category: "products",
    image: "https://images.unsplash.com/photo-1530124566582-ab6ad8983b00?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gal6",
    title: "New Battery & Electrical Consignments",
    category: "arrivals",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80"
  }
];

export const POPULAR_SEARCHES = [
  "Brake Pads", "Bearings", "Fan Belts", "Radiators", "Batteries", "Filters", "Suspension", "Ignition Coils"
];

export function getWhatsAppUrl(text: string): string {
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${CONTACT_INFO.whatsappNumForApi}?text=${encodedText}`;
}

export function generatePartsFinderMessage(data: {
  make: string;
  model: string;
  year: string;
  part: string;
  branch: string;
  name: string;
  phone: string;
}): string {
  return `Hello Premier Motor Spares Zimbabwe. I am looking for a part. Vehicle Make: ${data.make}. Model: ${data.model}. Year: ${data.year}. Part Needed: ${data.part}. Preferred Branch: ${data.branch}. Name: ${data.name}. Phone: ${data.phone}.`;
}

export function generateProductInquiryMessage(productName: string, partNumber?: string): string {
  if (partNumber) {
    return `Hello Premier Motor Spares Zimbabwe. I would like to inquire about the ${productName} (Part No: ${partNumber}).`;
  }
  return `Hello Premier Motor Spares Zimbabwe. I would like to inquire about the ${productName}.`;
}

export function generateContactMessage(data: {
  name: string;
  phone: string;
  email: string;
  partNeeded: string;
  message: string;
}): string {
  return `Hello Premier Motor Spares Zimbabwe. I have a general contact inquiry. Name: ${data.name}. Phone: ${data.phone}. Email: ${data.email}. Part Requested: ${data.partNeeded || 'None listed'}. Message: ${data.message}`;
}
