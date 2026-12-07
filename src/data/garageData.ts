export const BRAND_NAME = 'Apex AutoCare';
export const BRAND_TAGLINE = 'Expert Care. Every Mile.';
export const PHONE_DISPLAY = '7982880396';
export const TEL_LINK = 'tel:7982880396';
export const WHATSAPP_BASE_URL = 'https://wa.me/917982880396';

export type PageRoute = '/' | '/about' | '/services' | '/gallery' | '/booking' | '/contact';

export const ROUTE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Apex AutoCare – Expert Care. Every Mile. | Car Service',
    description:
      'Expert car servicing, engine diagnostics, AC repair, brakes, and wheel alignment. Explore the Apex AutoCare demo or call 7982880396.',
  },
  '/about': {
    title: 'About Us | Apex AutoCare – Expert Care. Every Mile.',
    description:
      'Learn about the Apex AutoCare demonstration automotive service brand, workshop standards, and commitment to transparent car care.',
  },
  '/services': {
    title: 'Our Services | Apex AutoCare – Complete Car Care',
    description:
      'Explore all 8 car repair and maintenance services at Apex AutoCare including diagnostics, AC repair, brakes, oil change, denting, battery, and alignment.',
  },
  '/gallery': {
    title: 'Work Gallery | Apex AutoCare – Workshop & Service Bays',
    description:
      'Inspect Apex AutoCare diagnostic stations, hydraulic brake bays, paint finishing booth, and computerized wheel alignment setup.',
  },
  '/booking': {
    title: 'Book a Service | Apex AutoCare Appointment Request',
    description:
      'Schedule a car service or repair appointment online with Apex AutoCare or connect directly via phone and WhatsApp.',
  },
  '/contact': {
    title: 'Contact Us | Apex AutoCare – Call 7982880396',
    description:
      'Reach Apex AutoCare by phone at 7982880396, message via WhatsApp, or submit an inquiry on our dedicated contact page.',
  },
};

export const IMAGES = {
  heroWorkshop: '/src/assets/images/hero_automotive_workshop_1796622241194.jpg',
  aboutGarage: '/src/assets/images/about_garage_interior_1796622241429.jpg',
  galleryDiagnostics: '/src/assets/images/gallery_engine_diagnostics_1796622242715.jpg',
  galleryBrakes: '/src/assets/images/gallery_brake_wheel_service_1796622242540.jpg',
  galleryPaint: '/src/assets/images/gallery_paint_booth_1796622243256.jpg',
  galleryAlignment: '/src/assets/images/gallery_alignment_bay_1796622243599.jpg',
} as const;

export type ServiceCategory = 'All' | 'Maintenance' | 'Diagnostics & Repair' | 'Body & Tyres';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  description: string;
  deliverable: string;
  idealFor: string;
  includedChecks: string[];
  iconName:
    | 'wrench'
    | 'cpu'
    | 'snowflake'
    | 'disc'
    | 'droplet'
    | 'paintbrush'
    | 'battery'
    | 'gauge';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'general-servicing',
    index: '01',
    title: 'General Car Servicing',
    category: 'Maintenance',
    description:
      'Scheduled multi-point inspections covering fluids, belts, filters, suspension joints, and safety checks aligned with factory maintenance intervals.',
    deliverable: 'Full inspection checklist & fluid top-up',
    idealFor: 'Periodic 10,000 km or annual preventive upkeep',
    includedChecks: [
      'Engine oil, coolant, and brake fluid level & condition inspection',
      'Air filter, cabin filter, and wiper blade assessment',
      'Drive belt, hose, and underbody suspension bush check',
      'Road test and multi-point safety verification',
    ],
    iconName: 'wrench',
  },
  {
    id: 'engine-diagnostics',
    index: '02',
    title: 'Engine Diagnostics & Repair',
    category: 'Diagnostics & Repair',
    description:
      'Computerized OBD-II fault scanning, fuel injection testing, ignition troubleshooting, and mechanical powertrain repair for smooth output.',
    deliverable: 'Digital fault scan & root-cause report',
    idealFor: 'Check-engine alerts, misfires, rough idling, or power loss',
    includedChecks: [
      'Full ECU & module OBD-II fault-code scan and live sensor telemetry',
      'Spark plug, ignition coil, and fuel injector performance testing',
      'Compression, intake vacuum, and exhaust emission checks',
      'Detailed diagnostic summary prior to component replacement',
    ],
    iconName: 'cpu',
  },
  {
    id: 'car-ac-repair',
    index: '03',
    title: 'Car AC Repair',
    category: 'Diagnostics & Repair',
    description:
      'Refrigerant pressure testing, leak detection, compressor servicing, condenser cleaning, and cabin filter replacement for reliable cooling.',
    deliverable: 'Vent temperature & pressure verification',
    idealFor: 'Weak cabin cooling, compressor noise, or musty vent airflow',
    includedChecks: [
      'High/low-side refrigerant pressure gauge diagnostics',
      'UV dye and nitrogen leak inspection across hoses and evaporator',
      'Condenser fin cleaning and cooling fan operation test',
      'Cabin pollen filter replacement and vent temperature check',
    ],
    iconName: 'snowflake',
  },
  {
    id: 'brake-inspection',
    index: '04',
    title: 'Brake Inspection & Repair',
    category: 'Diagnostics & Repair',
    description:
      'Brake pad and rotor thickness measurement, caliper lubrication, hydraulic fluid bleeding, and ABS sensor checks for confident stopping power.',
    deliverable: 'Pad wear measurement & road test',
    idealFor: 'Squealing brakes, pedal vibration, or increased stopping distance',
    includedChecks: [
      'Front & rear brake pad thickness and disc rotor runout measurement',
      'Caliper slide-pin cleaning and high-temp lubrication',
      'Brake fluid moisture test and hydraulic line bleeding',
      'ABS wheel speed sensor and parking brake tension check',
    ],
    iconName: 'disc',
  },
  {
    id: 'oil-change',
    index: '05',
    title: 'Oil Change & Maintenance',
    category: 'Maintenance',
    description:
      'Clean engine oil drain and refill using grade-matched synthetic lubricants alongside OEM-spec oil filter replacement and underbody check.',
    deliverable: 'Synthetic oil & OEM-grade filter swap',
    idealFor: 'Scheduled oil intervals and heavy city stop-and-go driving',
    includedChecks: [
      'Complete warm engine oil drain and sump plug gasket replacement',
      'Grade-matched synthetic engine oil refill to manufacturer spec',
      'OEM-grade oil filter replacement and housing seal check',
      'Underbody leak inspection and service reminder reset',
    ],
    iconName: 'droplet',
  },
  {
    id: 'denting-painting',
    index: '06',
    title: 'Denting & Painting',
    category: 'Body & Tyres',
    description:
      'Precision panel straightening, surface preparation, computerized paint matching, and dust-free clear-coat curing to restore factory finish.',
    deliverable: 'Color-matched multi-coat refinishing',
    idealFor: 'Scratches, bumper scuffs, door dings, and panel restoration',
    includedChecks: [
      'Precision dent pulling and metal surface realignment',
      'Multi-stage primer leveling and sanding preparation',
      'Spectrophotometer color-code matching and basecoat application',
      'High-gloss UV clear-coat curing and machine polishing',
    ],
    iconName: 'paintbrush',
  },
  {
    id: 'battery-replacement',
    index: '07',
    title: 'Battery Replacement',
    category: 'Maintenance',
    description:
      'Cranking health and alternator charging tests, terminal corrosion cleaning, and proper-spec battery fitment with memory preservation.',
    deliverable: 'Alternator & load test included',
    idealFor: 'Slow engine cranking, electrical dimming, or aging batteries',
    includedChecks: [
      'Digital battery conductance and cold-cranking amp test',
      'Alternator charging voltage and parasitic draw inspection',
      'Terminal cleaning, anti-corrosion treatment, and secure mounting',
      'Proper Ah/CCA rating replacement with ECU memory backup',
    ],
    iconName: 'battery',
  },
  {
    id: 'wheel-alignment',
    index: '08',
    title: 'Wheel Alignment & Tyre Services',
    category: 'Body & Tyres',
    description:
      'Laser-guided four-wheel camber and toe calibration, dynamic wheel balancing, tyre rotation, and tread wear evaluation for straight tracking.',
    deliverable: 'Before/after alignment geometry readout',
    idealFor: 'Steering pull, uneven tyre wear, or post-pothole impacts',
    includedChecks: [
      'Laser-guided camber, caster, and toe angle calibration',
      'Computerized spin balancing to eliminate steering vibration',
      'Cross-pattern tyre rotation and tread depth measurement',
      'Tie-rod, ball-joint, and tyre pressure inspection',
    ],
    iconName: 'gauge',
  },
];

export interface WhyChooseUsItem {
  index: string;
  title: string;
  description: string;
  iconName: 'award' | 'package' | 'receipt' | 'scan' | 'users' | 'shield';
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    index: '01',
    title: 'Experienced Technicians',
    description:
      'Skilled automotive specialists trained across multi-brand mechanical, electrical, and climate systems.',
    iconName: 'award',
  },
  {
    index: '02',
    title: 'Quality Spare Parts',
    description:
      'Dependable OEM-grade components and lubricants selected for exact fitment and lasting performance.',
    iconName: 'package',
  },
  {
    index: '03',
    title: 'Transparent Pricing',
    description:
      'Clear, itemized service estimates communicated upfront before any repair work begins on your car.',
    iconName: 'receipt',
  },
  {
    index: '04',
    title: 'Modern Diagnostic Equipment',
    description:
      'Up-to-date digital OBD scanners, laser wheel alignment rigs, and calibrated testing tools.',
    iconName: 'scan',
  },
  {
    index: '05',
    title: 'Customer-Focused Service',
    description:
      'Straightforward repair explanations, timely status updates, and flexible appointment scheduling.',
    iconName: 'users',
  },
  {
    index: '06',
    title: 'Reliable Workmanship',
    description:
      'Structured multi-point post-service quality inspection before vehicle handover on every bay visit.',
    iconName: 'shield',
  },
];

export interface GalleryItem {
  id: string;
  bay: string;
  category: string;
  title: string;
  caption: string;
  technicalNote: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'diagnostics-bay',
    bay: 'Bay 01',
    category: 'Engine Diagnostics',
    title: 'Computerized ECU & Sensor Diagnostics',
    caption:
      'Live telemetry scanning and fault-code isolation inside an active engine inspection bay.',
    technicalNote: 'OBD-II live waveform logging, injector pulse testing, and sensor validation.',
    image: IMAGES.galleryDiagnostics,
    alt: 'Automotive technician using a digital diagnostic tablet beside an open luxury car engine bay',
  },
  {
    id: 'brake-bay',
    bay: 'Bay 02',
    category: 'Brakes & Suspension',
    title: 'Precision Rotor & Caliper Inspection',
    caption:
      'Micrometer brake disc checks, pad clearance measurement, and alloy wheel hub servicing.',
    technicalNote: 'Dial indicator rotor runout checks, caliper slide service, and ABS bleeding.',
    image: IMAGES.galleryBrakes,
    alt: 'Close-up of a performance alloy wheel and ventilated brake rotor being inspected on a workshop lift',
  },
  {
    id: 'paint-bay',
    bay: 'Bay 03',
    category: 'Body & Refinishing',
    title: 'Denting, Paint Matching & Finish Bay',
    caption:
      'Controlled linear inspection lighting for panel alignment verification and gloss finishing.',
    technicalNote: 'Optical paint shade matching, dust-controlled application, and clear-coat curing.',
    image: IMAGES.galleryPaint,
    alt: 'Glossy dark grey coupe inside a pristine modern detailing and paint finishing bay',
  },
  {
    id: 'alignment-bay',
    bay: 'Bay 04',
    category: 'Wheel Alignment',
    title: 'Four-Wheel Laser Alignment Station',
    caption:
      'Optical wheel geometry calibration and dynamic balancing for steady highway handling.',
    technicalNote: 'Four-wheel camber, caster, and toe calibration with steering angle reset.',
    image: IMAGES.galleryAlignment,
    alt: 'Modern computerized four-wheel alignment bay with laser sensors attached to a sedan',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  vehicle: string;
  service: string;
  quote: string;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    name: 'Rohan Verma',
    vehicle: 'Hyundai Creta SX',
    service: 'Engine Diagnostics & General Service',
    quote:
      'Brought my SUV in for a persistent rough idle. The technician ran a complete diagnostic scan, explained the faulty ignition coil with the old part in hand, and returned the car running smoothly the same evening.',
  },
  {
    id: 'sample-2',
    name: 'Meera Nair',
    vehicle: 'Honda City ZX',
    service: 'Car AC Repair & Wheel Alignment',
    quote:
      'Cabin cooling had dropped sharply in peak traffic. After pressure testing and recharging the AC system along with a four-wheel alignment, the drive feels crisp and steady with zero unexpected billing.',
  },
  {
    id: 'sample-3',
    name: 'Arjun Kulkarni',
    vehicle: 'Volkswagen Virtus GT',
    service: 'Brake Inspection & Oil Maintenance',
    quote:
      'Appreciated the itemized estimate before work started. They measured front rotor thickness, replaced worn pads, flushed the brake fluid, and completed a clean synthetic oil service right on schedule.',
  },
];
