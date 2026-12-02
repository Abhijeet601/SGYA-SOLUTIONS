export const company = {
  name: "SGYA SOLUTION PRIVATE LIMITED",
  short: "SGYA Solution",
  cin: "U74999BR2022PTC057466",
  type: "Service Provider",
  address: "Shree Uma Complex, Near Gyani Chowk, Kutubpur, Bakhri Road, Khagaria, Bihar - 851204, India",
  phone: "+91 9330777707",
  phoneHref: "tel:+919330777707",
  emails: ["info@sgyasolution.com", "sgyasolution@gmail.com"],
  website: "www.sgyasolution.com",
  tagline: "Engineering Excellence. Building Tomorrow.",
};

export type Service = { slug: string; title: string; kind: "main" | "technical"; blurb: string; what: string; used: string; matters: string; image?: string; imageAlt?: string };

export const services: Service[] = [
  { slug: "railway-signalling-telecommunication", title: "Railway Signalling & Telecommunication", kind: "main", blurb: "Signalling and communication systems that support safe, coordinated railway operations.", what: "Railway signalling and telecommunication works coordinate information between trackside equipment, control points and operating teams.", used: "Rail corridors, stations, level crossings, equipment rooms and trackside communication routes.", matters: "Clear signalling and dependable communication help teams coordinate railway movements and maintenance activity.", image: "/images/01_railway_signalling_telecommunication (2).jpg", imageAlt: "Railway signalling and telecommunication infrastructure" },
  { slug: "electrical-earthing", title: "Electrical Earthing", kind: "main", blurb: "Grounding systems that give fault current a safe path and protect people and equipment.", what: "Electrical earthing connects exposed conductive parts and electrical systems to a suitable grounding path.", used: "Power installations, signalling equipment, buildings, cabinets and other infrastructure assets.", matters: "A considered earthing arrangement supports electrical safety and helps manage fault conditions.", image: "/images/02_electrical_earthing.png", imageAlt: "Electrical earthing installation" },
  { slug: "pipeline-works", title: "Pipeline Works", kind: "main", blurb: "Pipeline installation and associated infrastructure works aligned to project specifications.", what: "Pipeline works cover routing, laying, jointing and associated civil coordination for project-defined pipe systems.", used: "Infrastructure sites, utility corridors, facilities and service distribution networks.", matters: "Well-coordinated pipe routes protect services and make inspection and maintenance easier.", image: "/images/03_pipeline_works.jpg", imageAlt: "Pipeline works installation" },
  { slug: "plumbing", title: "Plumbing Work", kind: "main", blurb: "Piping and water distribution works for infrastructure and facilities.", what: "Plumbing work includes water supply, drainage and fixture connections planned for a facility or worksite.", used: "Buildings, site facilities, utility areas and infrastructure support spaces.", matters: "Reliable water and drainage services support safe, usable and maintainable facilities.", image: "/images/04_plumbing_work.jpg", imageAlt: "Plumbing work installation" },
  { slug: "manpower-outsourcing", title: "Manpower Outsourcing", kind: "main", blurb: "Skilled, semi-skilled and general industrial manpower for projects in India and internationally.", what: "Manpower outsourcing provides project teams with personnel matched to their trade requirements, work environment and planned deployment needs.", used: "Industrial facilities, construction sites, infrastructure projects, shutdown work, maintenance assignments and international project locations.", matters: "The right workforce mix helps projects mobilise efficiently while keeping responsibilities, reporting lines and site requirements clear.", image: "/images/manpower-outsourcing-solution.jpg", imageAlt: "Industrial manpower team at work" },
  { slug: "cable-trench", title: "Cable Trench", kind: "technical", blurb: "Organised, protected routes for power and signalling cables.", what: "Cable trenches provide planned routes for cable runs, with separation, protection and access considered during installation.", used: "Railway corridors, equipment approaches, stations and utility compounds.", matters: "Organised cable routes reduce confusion and support future inspection or maintenance." },
  { slug: "earth-leakage-detector", title: "Earth Leakage Detector", kind: "technical", blurb: "Leakage monitoring that supports electrical safety.", what: "An earth leakage detector monitors a circuit for unintended current paths and provides an indication for attention.", used: "Electrical panels, equipment supplies and infrastructure installations where leakage monitoring is required.", matters: "Early indication can help teams investigate electrical conditions before they become more serious." },
  { slug: "level-crossing-gate", title: "Level Crossing Gate", kind: "technical", blurb: "Controlled crossings where road and rail meet.", what: "Level crossing gate works support the physical control point where a road or pathway intersects a railway track.", used: "Road-rail crossings, pedestrian crossings and associated approach areas.", matters: "Clear crossing arrangements help separate road users from railway movements." },
  { slug: "location-boxes", title: "Location Boxes", kind: "technical", blurb: "Trackside enclosures housing signalling equipment and connections.", what: "Location boxes are trackside enclosures used to organise equipment, terminations and cable interfaces.", used: "Railway signalling routes, station approaches and equipment locations.", matters: "Protected and clearly arranged interfaces support inspection and coordinated maintenance." },
  { slug: "ofc-joint-enclosures", title: "OFC Joint Enclosures", kind: "technical", blurb: "Protected optical fibre joints that keep networks continuous.", what: "OFC joint enclosures protect optical fibre splice points and provide an organised interface for the cable route.", used: "Telecommunication corridors, railway communication routes and fibre distribution points.", matters: "Protected joints support continuity and make future access more manageable." },
  { slug: "power-supply-system", title: "Power Supply System", kind: "technical", blurb: "Reliable power distribution for infrastructure equipment.", what: "Power supply system works coordinate incoming supply, distribution, protection and equipment connections.", used: "Signalling rooms, trackside cabinets, stations and infrastructure compounds.", matters: "Stable, well-organised power arrangements support equipment availability and safe working." },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services", mega: true },
  { href: "/projects", label: "Projects" },
  { href: "/clients", label: "Our Clients" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export const clients = [
  { name: "Spime Technology Private Limited", logo: "/Clients/1. Spime Technology Private Limited.jpeg" },
  { name: "Abdullah Naif Abdullah - Al Subaie Trading Est.", logo: "/Clients/Abdullah Naif Abdullah - Al Subaie Trading Est..jpeg" },
  { name: "Gemstone Trading Establishment", logo: "/Clients/Gemstone Trading Establishment.jpeg" },
  { name: "Manoj Enterprises", logo: "/Clients/Manoj Enterprises.jpeg" },
  { name: "Ridha Zain Al Zain Contracting & Trading Est.", logo: "/Clients/Ridha Zain Al Zain Contracting & Trading Est..jpeg" },
  { name: "Sidra Abu Rashid Safety Contracting & Trading Est.", logo: "/Clients/Sidra Abu Rashid Safety Contracting & Trading Est..jpeg" },
  { name: "Wadha Al Ezz Safety Establishment", logo: "/Clients/Wadha Al Ezz Safety Establishment.jpeg" },
] as const;

export const commitments = [
  ["Quality-Focused Approach", "We plan work around clear requirements, practical coordination and reviewable outputs."],
  ["Safety-Conscious Execution", "We keep safe work practices, site awareness and clear communication in view."],
  ["Technical Coordination", "We connect drawings, materials, interfaces and people before work reaches the field."],
  ["Professional Commitment", "We aim for responsive communication and dependable project support."],
] as const;

export const technicalSolutions = services.filter((service) => service.kind === "technical");
