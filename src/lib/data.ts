export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: "Northeast India" | "India" | "International";
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface PackageItem {
  id: string;
  title: string;
  destination: string;
  duration: string;
  category: string;
  overview: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  priceLabel: "Contact for Price";
  whatsappMessage: string;
}

export interface VehicleItem {
  id: string;
  category: string;
  name: string;
  idealFor: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface SangyalGalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const HERO_SLIDES = [
  {
    src: "/images/hero-himalayas.jpg",
    alt: "Golden sunrise sweeping across snow-capped Eastern Himalayan peaks and misty valleys",
    label: "Eastern Himalayas & Northeast India",
  },
  {
    src: "/images/hero-coast.jpg",
    alt: "Serene turquoise tropical coastline fringed with coconut palms at warm sunset",
    label: "Coastal Escapes & International Journeys",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "consultancy-support",
    title: "Consultancy and Support",
    shortDesc:
      "End-to-end itinerary advice, route guidance, and dedicated travel support from planning until your safe return.",
    fullDesc:
      "Whether you are organizing your first family vacation, a serene mountain retreat, or a multi-city international trip, our travel consultancy guides you through route selection, ideal travel seasons, documentation guidance, and practical on-trip coordination.",
    image: "/images/service-consultancy.jpg",
    imageAlt: "Travel planning desk with world map, compass, and itinerary notebook",
    highlights: [
      "Personalized destination and route consultation",
      "Seasonal planning across domestic and overseas regions",
      "Dedicated pre-departure and on-journey assistance",
      "Single-point coordination via WhatsApp",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about Jatra Path travel Consultancy and Support services.",
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    shortDesc:
      "Thoughtfully arranged stays from scenic Himalayan homestays to city hotels and resort accommodations.",
    fullDesc:
      "We help travelers arrange comfortable, well-located accommodations matching their itinerary, group size, and budget expectations—including direct bookings at our own property, Sangyal Home Stay in Dirang, Arunachal Pradesh.",
    image: "/images/hotel-boutique.jpg",
    imageAlt: "Bright boutique hotel room with crisp linens and calm interior design",
    highlights: [
      "Direct booking support for Sangyal Home Stay, Dirang",
      "Assistance for domestic and international hotels",
      "Family-friendly, couple, and group stay coordination",
      "Transparent tariff quotes shared directly on WhatsApp",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about Hotel Booking assistance with Jatra Path.",
  },
  {
    id: "car-rentals",
    title: "Car Rentals and Packages",
    shortDesc:
      "Reliable chauffeurs and well-maintained vehicles for hill routes, airport transfers, sightseeing, and outstation tours.",
    fullDesc:
      "Travel comfortably across city routes, weekend highways, and winding Himalayan roads. We arrange car rentals and customized transport packages tailored for solo travelers, families, and larger groups.",
    image: "/images/car-suv.jpg",
    imageAlt: "Touring SUV suited for scenic Himalayan road journeys",
    highlights: [
      "Private sightseeing and outstation vehicle packages",
      "Pickup and drop coordination for stations and airports",
      "Experienced route-familiar drivers for hill travel",
      "Flexible options for families and large groups",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about Car Rentals and Packages from Jatra Path.",
  },
  {
    id: "weekend-tours",
    title: "Weekend Tours",
    shortDesc:
      "Refreshing short escapes curated for quick breaks from busy city life with seamless travel logistics.",
    fullDesc:
      "Step away for a rejuvenating two- or three-day getaway to nearby hills, coastlines, forests, or heritage towns. We coordinate transport, accommodation, and sightseeing flow so you spend more time enjoying the break.",
    image: "/images/service-weekend-roadtrip.jpg",
    imageAlt: "Misty green Darjeeling tea gardens and winding hill roads ideal for weekend escapes",
    highlights: [
      "Quick departures ideal for families and working professionals",
      "Balanced pacing with scenic stops and relaxed stays",
      "Coordinated road, rail, and stay arrangements",
      "Custom dates arranged on request",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about Weekend Tour options with Jatra Path.",
  },
  {
    id: "group-tours",
    title: "Group Tours and Package Tours",
    shortDesc:
      "Well-organized tours for extended families, friends, community clubs, and corporate or institutional groups.",
    fullDesc:
      "Managing travel for a group takes precision. From synchronized transport and hotel room blocks to guided day schedules and meal planning coordination, Jatra Path handles every logistical detail smoothly.",
    image: "/images/service-group-tour.jpg",
    imageAlt: "Sweeping Himalayan Yumthang Valley mountain panorama in Sikkim",
    highlights: [
      "Smooth logistics for family reunions and friend circles",
      "Coordinated vehicles, room allocations, and daily routing",
      "Dedicated Jatra Path tour support before and during travel",
      "Custom group proposals shared promptly on WhatsApp",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about Group Tours and Package Tours with Jatra Path.",
  },
  {
    id: "domestic-international",
    title: "Domestic and International Tours",
    shortDesc:
      "From Arunachal, Sikkim, and Kashmir to Kerala, Goa, and global destinations—complete holidays planned smoothly.",
    fullDesc:
      "Discover the extraordinary diversity of India alongside memorable overseas getaways. We arrange multi-destination domestic circuits and international itineraries tailored around your preferred pace and travel dates.",
    image: "/images/dest-international.jpg",
    imageAlt: "Scenic international alpine lake village framed by snow-capped peaks",
    highlights: [
      "Iconic Northeast, Himalayan, coastal, and heritage India circuits",
      "International leisure and family holiday planning",
      "Integrated stays, sightseeing, and ticketing support",
      "Personalized consultation from West Bengal to the world",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about Domestic and International Tours with Jatra Path.",
  },
  {
    id: "customized-tours",
    title: "Customized Tour Packages",
    shortDesc:
      "Bespoke itineraries shaped around your travel dates, preferred comfort level, group composition, and interests.",
    fullDesc:
      "No two travelers share the same rhythm. Whether you prefer unhurried mountain mornings, cultural heritage trails, scenic photography routes, or relaxing beach time, we craft custom packages from scratch.",
    image: "/images/dest-arunachal.jpg",
    imageAlt: "Tawang Monastery overlooking misty mountains in Arunachal Pradesh",
    highlights: [
      "Flexible durations, travel dates, and departure points",
      "Handpicked pace suitable for seniors, couples, and kids",
      "Custom mix of sightseeing, rest days, and local experiences",
      "Clear, personalized itinerary proposal on WhatsApp",
    ],
    whatsappMessage:
      "Hello, I would like to plan a Customized Tour Package with Jatra Path.",
  },
  {
    id: "flights-trains-cruise",
    title: "Flights, Trains and Cruise Bookings",
    shortDesc:
      "Seamless ticketing assistance for domestic and international flights, rail journeys, and scenic cruise voyages.",
    fullDesc:
      "Skip the guesswork of multi-leg reservations. Our team helps organize flight bookings, railway journeys, and cruise holiday bookings seamlessly coordinated with your hotel check-ins and ground transfers.",
    image: "/images/service-cruise-flight.jpg",
    imageAlt: "Ocean cruise ship sailing across deep sapphire water at sunset",
    highlights: [
      "Domestic and international flight ticket assistance",
      "Indian Railways journey booking support",
      "Cruise holiday enquiry and itinerary coordination",
      "Aligned connections with hotels and car rentals",
    ],
    whatsappMessage:
      "Hello, I would like to enquire about Flights, Trains and Cruise Bookings with Jatra Path.",
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "arunachal-pradesh",
    name: "Arunachal Pradesh",
    region: "Northeast India",
    tagline: "Monasteries, alpine passes & Dirang valleys",
    description:
      "Home to Tawang Monastery, dramatic high-altitude passes, pine valleys, and our own Sangyal Home Stay in Dirang.",
    image: "/images/dest-arunachal.jpg",
    imageAlt: "Tawang Monastery perched on a ridge in Arunachal Pradesh",
    whatsappMessage:
      "Hello, I would like to enquire about Arunachal Pradesh tour packages with Jatra Path.",
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    region: "Northeast India",
    tagline: "Living root bridges, waterfalls & misty plateaus",
    description:
      "Journey through lush rainforests, dramatic canyons, cascading falls, and crystal-clear streams across Shillong and Cherrapunji.",
    image: "/images/dest-meghalaya.jpg",
    imageAlt: "Wooden boats floating on the crystal-clear emerald Umngot River in Dawki, Meghalaya",
    whatsappMessage:
      "Hello, I would like to enquire about Meghalaya tour packages with Jatra Path.",
  },
  {
    id: "sikkim",
    name: "Sikkim",
    region: "Northeast India",
    tagline: "Glacial lakes, prayer flags & Kanchenjunga views",
    description:
      "Serene Buddhist monasteries, high-altitude lakes like Tsomgo, vibrant hillside towns, and sweeping Eastern Himalayan vistas.",
    image: "/images/dest-sikkim.jpg",
    imageAlt: "Tsomgo Lake surrounded by snow-dusted mountains in Sikkim",
    whatsappMessage:
      "Hello, I would like to enquire about Sikkim tour packages with Jatra Path.",
  },
  {
    id: "kashmir",
    name: "Kashmir",
    region: "India",
    tagline: "Dal Lake shikaras, alpine meadows & snow peaks",
    description:
      "Drift along calm Srinagar waters at sunrise, explore vibrant gardens, and admire breathtaking valley panoramas year-round.",
    image: "/images/dest-kashmir.jpg",
    imageAlt: "Wooden shikara boats gliding across Dal Lake in Kashmir",
    whatsappMessage:
      "Hello, I would like to enquire about Kashmir tour packages with Jatra Path.",
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "India",
    tagline: "Cedar valleys, mountain towns & alpine roads",
    description:
      "Classic hill station charm spanning Shimla, Manali, snow-dusted passes, apple orchards, and tranquil riverside retreats.",
    image: "/images/dest-himachal.jpg",
    imageAlt: "Scenic cedar-forested Himalayan valley in Manali, Himachal Pradesh",
    whatsappMessage:
      "Hello, I would like to enquire about Himachal Pradesh tour packages with Jatra Path.",
  },
  {
    id: "kerala",
    name: "Kerala",
    region: "India",
    tagline: "Emerald backwaters, houseboats & lush hills",
    description:
      "Unwind aboard traditional houseboats in Alleppey, wander misty spice plantations, and soak in South India's coastal serenity.",
    image: "/images/dest-kerala.jpg",
    imageAlt: "Traditional wooden houseboat cruising the Alleppey backwaters in Kerala",
    whatsappMessage:
      "Hello, I would like to enquire about Kerala tour packages with Jatra Path.",
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    region: "India",
    tagline: "Royal forts, sandstone palaces & timeless culture",
    description:
      "Step into India's royal heritage across Jaipur, Udaipur, Jodhpur, and golden desert horizons filled with warm hospitality.",
    image: "/images/dest-rajasthan.jpg",
    imageAlt: "Sandstone ramparts of Amber Fort overlooking Maota Lake in Jaipur, Rajasthan",
    whatsappMessage:
      "Hello, I would like to enquire about Rajasthan tour packages with Jatra Path.",
  },
  {
    id: "goa",
    name: "Goa",
    region: "India",
    tagline: "Sunlit palm beaches & relaxed coastal charm",
    description:
      "Golden shorelines, serene South Goa coves, vibrant coastal heritage, and effortless seaside relaxation for families and friends.",
    image: "/images/dest-goa.jpg",
    imageAlt: "Palm-lined tropical coastline and golden sand beach in Goa",
    whatsappMessage:
      "Hello, I would like to enquire about Goa tour packages with Jatra Path.",
  },
  {
    id: "international",
    name: "International Destinations",
    region: "International",
    tagline: "Global horizons, iconic cities & coastal escapes",
    description:
      "Thoughtfully coordinated overseas holidays spanning scenic lakes, island retreats, cultural capitals, and ocean cruise experiences.",
    image: "/images/dest-international.jpg",
    imageAlt: "Iconic lakeside mountain town representing international holiday destinations",
    whatsappMessage:
      "Hello, I would like to enquire about International Tour packages with Jatra Path.",
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: "pkg-arunachal-tawang",
    title: "Dirang & Tawang Himalayan Circuit",
    destination: "Arunachal Pradesh",
    duration: "Customized Duration (Typically 6–7 Days)",
    category: "Signature Northeast Tour",
    overview:
      "Experience the serene beauty of West Kameng and Tawang—complete with valley stays in Dirang, including our own Sangyal Home Stay, majestic monastery visits, and breathtaking mountain passes.",
    highlights: [
      "Stay coordination featuring Sangyal Home Stay, Dirang",
      "Explore Dirang Valley & Tawang Monastery landscapes",
      "Private vehicle sightseeing and route assistance",
      "Custom itinerary tailored to your travel dates",
    ],
    image: "/images/dest-arunachal.jpg",
    imageAlt: "Tawang Monastery rising above misty Arunachal Pradesh valleys",
    priceLabel: "Contact for Price",
    whatsappMessage:
      "Hello, I would like to enquire about the Dirang & Tawang Himalayan Circuit tour package and pricing.",
  },
  {
    id: "pkg-meghalaya-explorer",
    title: "Meghalaya Waterfalls & Root Bridges",
    destination: "Meghalaya",
    duration: "Customized Duration (Typically 4–5 Days)",
    category: "Nature & Scenic Escape",
    overview:
      "Discover the Abode of Clouds across Shillong, Cherrapunji, and misty rainforest trails, balanced seamlessly with scenic drives and comfortable stays.",
    highlights: [
      "Guided routing across key plateaus and waterfalls",
      "Living root bridge region exploration support",
      "Comfortable ground transport and stay coordination",
      "Flexible dates for families and friend groups",
    ],
    image: "/images/dest-meghalaya.jpg",
    imageAlt: "Crystal-clear emerald waters of Umngot River at Dawki in Meghalaya",
    priceLabel: "Contact for Price",
    whatsappMessage:
      "Hello, I would like to enquire about the Meghalaya Waterfalls & Root Bridges tour package and pricing.",
  },
  {
    id: "pkg-sikkim-glacier",
    title: "Sikkim Monasteries & Glacial Lakes",
    destination: "Sikkim",
    duration: "Customized Duration (Typically 5–6 Days)",
    category: "Mountain Retreat",
    overview:
      "Soak in crisp alpine air around Gangtok, high-altitude Tsomgo Lake, and peaceful mountain monasteries surrounded by sweeping Himalayan peaks.",
    highlights: [
      "High-altitude lake and mountain pass excursion routing",
      "Handpicked Gangtok and hillside accommodation support",
      "End-to-end vehicle and travel support",
      "Tailorable pace for couples, families, and seniors",
    ],
    image: "/images/dest-sikkim.jpg",
    imageAlt: "Reflective glacial waters of Tsomgo Lake in Sikkim",
    priceLabel: "Contact for Price",
    whatsappMessage:
      "Hello, I would like to enquire about the Sikkim Monasteries & Glacial Lakes tour package and pricing.",
  },
  {
    id: "pkg-kashmir-paradise",
    title: "Kashmir Valley & Dal Lake Escape",
    destination: "Kashmir",
    duration: "Customized Duration (Typically 5–6 Days)",
    category: "Classic India Holiday",
    overview:
      "A timeless Himalayan journey combining tranquil Srinagar lake mornings, iconic valley viewpoints, and smooth end-to-end hospitality arrangements.",
    highlights: [
      "Srinagar and scenic valley day-trip coordination",
      "Flight, hotel, and local transport integration",
      "Custom family and honeymoon itinerary options",
      "Full travel support from West Bengal to Kashmir",
    ],
    image: "/images/dest-kashmir.jpg",
    imageAlt: "Shikara boats drifting calmly on Dal Lake in Srinagar, Kashmir",
    priceLabel: "Contact for Price",
    whatsappMessage:
      "Hello, I would like to enquire about the Kashmir Valley & Dal Lake Escape tour package and pricing.",
  },
  {
    id: "pkg-kerala-backwaters",
    title: "Kerala Backwaters & Coastal Serenity",
    destination: "Kerala",
    duration: "Customized Duration (Typically 5–6 Days)",
    category: "Wellness & Leisure",
    overview:
      "Drift gently past palm-fringed canals on classic Alleppey waters, unwind amid lush green landscapes, and enjoy a thoughtfully paced South India holiday.",
    highlights: [
      "Houseboat and resort stay enquiry assistance",
      "Private inter-city transfers and sightseeing flow",
      "Flexible coastal and hill-station combinations",
      "Tailored itineraries for every season",
    ],
    image: "/images/dest-kerala.jpg",
    imageAlt: "Traditional Kerala houseboat gliding along palm-lined backwaters",
    priceLabel: "Contact for Price",
    whatsappMessage:
      "Hello, I would like to enquire about the Kerala Backwaters & Coastal Serenity tour package and pricing.",
  },
  {
    id: "pkg-rajasthan-heritage",
    title: "Royal Rajasthan Heritage Trail",
    destination: "Rajasthan",
    duration: "Customized Duration (Typically 6–7 Days)",
    category: "Culture & Heritage",
    overview:
      "Walk through centuries of grandeur across grand forts, palaces, shimmering lakes, and historic bazaars arranged seamlessly for effortless discovery.",
    highlights: [
      "Jaipur and multi-city Rajasthan route planning",
      "Rail or flight connections aligned with hotel stays",
      "Private sightseeing vehicle options",
      "Personalized cultural pacing and support",
    ],
    image: "/images/dest-rajasthan.jpg",
    imageAlt: "Amber Fort reflected over Maota Lake in Jaipur, Rajasthan",
    priceLabel: "Contact for Price",
    whatsappMessage:
      "Hello, I would like to enquire about the Royal Rajasthan Heritage Trail tour package and pricing.",
  },
];

export const SANGYAL_GALLERY: SangyalGalleryItem[] = [
  {
    id: "sangyal-dirang-valley",
    title: "Dirang Monastery & Heritage",
    caption: "Thupsung Dhargyelling Monastery nestled against pine-covered West Kameng slopes in Dirang, Arunachal Pradesh.",
    image: "/images/sangyal-exterior.jpg",
    imageAlt: "Thupsung Dhargyelling Monastery in Dirang, Arunachal Pradesh, India",
  },
  {
    id: "sangyal-room-view",
    title: "Warm Boutique Stay Aesthetic",
    caption: "Peaceful, welcoming accommodation inspiration. Contact us on WhatsApp for exact Sangyal Home Stay room photos, verified amenities, and current availability.",
    image: "/images/sangyal-room.jpg",
    imageAlt: "Warm wooden lounge interior representative of restful boutique homestay hospitality",
  },
  {
    id: "sangyal-valley-monastery",
    title: "Dirang Valley River & Fields",
    caption: "Sweeping Himalayan river views, terraced golden fields, and forested ridges across Dirang Valley.",
    image: "/images/sangyal-valley.jpg",
    imageAlt: "Panoramic view of Dirang Valley river, terraced fields, and pine hills in Arunachal Pradesh",
  },
  {
    id: "sangyal-hospitality",
    title: "West Kameng Cultural Route",
    caption: "Ideally positioned along the scenic Dirang–Bomdila–Tawang corridor for relaxed Himalayan exploration.",
    image: "/images/sangyal-dining.jpg",
    imageAlt: "Traditional Buddhist monastery and tranquil Himalayan heritage near Dirang in West Kameng, Arunachal Pradesh",
  },
];

export const FLEET: VehicleItem[] = [
  {
    id: "fleet-sedan",
    category: "Sedan",
    name: "Executive Sedan",
    idealFor: "Couples, solo travelers & small families",
    description:
      "Smooth, comfortable sedan travel for airport pickups, railway station transfers, city sightseeing, and relaxed weekend road trips.",
    details: [
      "Ideal for smooth highway and city journeys",
      "Available for point-to-point transfers and day tours",
      "Enquire on WhatsApp for exact model availability and seating details",
    ],
    image: "/images/car-sedan.jpg",
    imageAlt: "Modern white executive sedan for comfortable travel and transfers",
    whatsappMessage:
      "Hello, I would like to enquire about Sedan Car Rental availability, seating, and rates with Jatra Path.",
  },
  {
    id: "fleet-suv",
    category: "Touring SUV",
    name: "Himalayan Touring SUV",
    idealFor: "Family holidays & hilly terrain routes",
    description:
      "Spacious, dependable SUV travel built for scenic hill stations, Arunachal Pradesh and Sikkim mountain roads, and multi-day outstation packages.",
    details: [
      "Well suited for mountain routes and long family tours",
      "Route-experienced drivers arranged for hill circuits",
      "Enquire on WhatsApp for exact vehicle model, seating capacity, and tariff",
    ],
    image: "/images/car-suv.jpg",
    imageAlt: "Dependable touring SUV suited for mountain passes and family road trips",
    whatsappMessage:
      "Hello, I would like to enquire about Touring SUV Car Rental availability, seating, and rates with Jatra Path.",
  },
  {
    id: "fleet-traveller",
    category: "Group Coach",
    name: "Group Traveller Van",
    idealFor: "Extended families, friends & organized group tours",
    description:
      "Keep everyone travelling together smoothly on group excursions, pilgrimage circuits, weekend outings, and corporate retreats.",
    details: [
      "Coordinated group travel keeping your entire party together",
      "Ideal for package tours and multi-day sightseeing",
      "Enquire on WhatsApp for verified seating options and availability",
    ],
    image: "/images/car-traveller.jpg",
    imageAlt: "Spacious tourist traveller van for group tours and excursions",
    whatsappMessage:
      "Hello, I would like to enquire about Group Traveller Van rental availability, seating, and rates with Jatra Path.",
  },
];

export const WHY_CHOOSE = [
  {
    id: "customized",
    title: "Customized Travel Experiences",
    description:
      "Every journey is shaped around your dates, pace, and interests—never a rigid one-size-fits-all template.",
    icon: "Compass",
  },
  {
    id: "domestic-intl",
    title: "Domestic and International Tours",
    description:
      "From Northeast India and classic domestic circuits to international holidays planned under one trusted roof.",
    icon: "Globe",
  },
  {
    id: "hotel-assist",
    title: "Hotel and Travel Assistance",
    description:
      "Comfortable hotel arrangements worldwide, alongside direct hosting at Sangyal Home Stay in Dirang.",
    icon: "Building2",
  },
  {
    id: "group-tours",
    title: "Group Tour Arrangements",
    description:
      "Smoothly coordinated stays, vehicles, and schedules for families, friends, clubs, and institutional groups.",
    icon: "Users",
  },
  {
    id: "car-rentals",
    title: "Car Rental Services",
    description:
      "Dependable private vehicles and outstation packages for city transfers, weekend drives, and hill routes.",
    icon: "Car",
  },
  {
    id: "complete-support",
    title: "Complete Travel Support",
    description:
      "Consultancy, flights, trains, cruises, hotels, and on-trip WhatsApp guidance—every step carefully handled.",
    icon: "ShieldCheck",
  },
] as const;
