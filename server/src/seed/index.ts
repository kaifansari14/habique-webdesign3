import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { Project } from '../models/Project.js';
import { Service } from '../models/Service.js';
import { Testimonial } from '../models/Testimonial.js';
import { FAQ } from '../models/FAQ.js';
import { SiteSettings } from '../models/SiteSettings.js';
import { Material } from '../models/Material.js';
import { connectDatabase } from '../config/database.js';

export const seedDatabase = async (): Promise<void> => {
  console.log('🌱 Seeding Habique database with demo architectural content...');

  // 1. Clean existing records
  await Promise.all([
    User.deleteMany({}),
    Project.deleteMany({}),
    Service.deleteMany({}),
    Testimonial.deleteMany({}),
    FAQ.deleteMany({}),
    SiteSettings.deleteMany({}),
    Material.deleteMany({}),
  ]);

  // 2. Create Admin & Manager Accounts
  console.log('👤 Creating default administrative accounts...');
  await User.create([
    {
      name: 'Habique Principal Architect',
      email: 'admin@habique.com',
      password: 'HabiqueAdmin@2026',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    },
    {
      name: 'Design Studio Manager',
      email: 'manager@habique.com',
      password: 'HabiqueManager@2026',
      role: 'manager',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    },
  ]);

  // 3. Create Demo Projects (Clear demo content with architectural excellence)
  console.log('🏛️ Creating demo architectural projects...');
  await Project.create([
    {
      title: 'The Monolith Pavilion',
      slug: 'the-monolith-pavilion',
      category: 'Villas',
      location: 'Aspen, Colorado',
      year: 2025,
      area: '8,400 sq.ft',
      scope: 'Full Architectural Design & Bespoke Interiors',
      status: 'Completed',
      description:
        'A monolithic stone residence nestled on a forested alpine ridge. The home celebrates raw tactile materiality with rammed earth accents, floor-to-ceiling thermal glazing, and custom fluted walnut millwork.',
      concept:
        'Anchored into the mountain topography, the pavilion creates an uninterrupted dialogue between interior warmth and the dramatic alpine landscape through deep cantilevered roof planes.',
      designApproach:
        'We utilized board-formed concrete, local quarried quartzite stone, and brushed smoked oak to establish a grounded, timeless presence.',
      coverImage:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1600&auto=format&fit=crop',
      ],
      beforeImage:
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop',
      afterImage:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      materials: [
        { name: 'Smoked Alpine Oak', category: 'Timber', description: 'Hand-scraped matte finished structural timber joinery.' },
        { name: 'Silver Travertine', category: 'Natural Stone', description: 'Cross-cut unpolished slabs for floor and fireplace monoliths.' },
        { name: 'Brushed Gunmetal', category: 'Metal', description: 'Custom architectural window frames and hardware fittings.' },
      ],
      featured: true,
      published: true,
      order: 1,
      clientStory:
        'The clients sought a mountain sanctuary that embraced quiet luxury and natural shelter while maintaining expansive panoramic outdoor vistas.',
    },
    {
      title: 'Kyoto House & Courtyard',
      slug: 'kyoto-house-courtyard',
      category: 'Residential',
      location: 'Northern Kyoto / Hillside',
      year: 2024,
      area: '4,200 sq.ft',
      scope: 'Architecture, Landscape Integration & Interior Detailing',
      status: 'Completed',
      description:
        'A contemporary interpretation of the traditional Machiya courtyard residence, utilizing shoji screens, charred cedar (Yakisugi), and micro-gardens to filter natural light.',
      concept:
        'Spiritual tranquility achieved through rhythm, shadow, and minimal ornament. Every room frames a dedicated slice of nature.',
      designApproach:
        'Precision woodwork combined with clay plaster walls (Juraku-tsuchi) and dark basalt paving stone.',
      coverImage:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1600&auto=format&fit=crop',
      ],
      materials: [
        { name: 'Charred Yakisugi Cedar', category: 'Timber', description: 'Fire-resistant Japanese carbonized wood siding.' },
        { name: 'Kyoto Clay Plaster', category: 'Finishes', description: 'Organic lime and fine sand textured wall surfaces.' },
        { name: 'Honed Basalt Slab', category: 'Stone', description: 'Deep charcoal wet-room and courtyard paving.' },
      ],
      featured: true,
      published: true,
      order: 2,
    },
    {
      title: 'Tribeca Loft Sanctuary',
      slug: 'tribeca-loft-sanctuary',
      category: 'Apartments',
      location: 'Tribeca, New York',
      year: 2025,
      area: '3,800 sq.ft',
      scope: 'Turnkey Interior Overhaul & Custom Furnishings',
      status: 'Completed',
      description:
        'Transformation of an industrial cast-iron warehouse loft into a warm, gallery-grade residence. Features sculptural lime plaster curved partitions, Calacatta Viola marble island, and custom lighting.',
      concept:
        'Softening historic industrial bones with warm curvilinear geometry and museum-grade tactile materials.',
      designApproach:
        'Preserving original timber columns while introducing seamless acoustic plaster ceilings and architectural brass reveals.',
      coverImage:
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1600&auto=format&fit=crop',
      ],
      beforeImage:
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop',
      afterImage:
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop',
      materials: [
        { name: 'Calacatta Viola Marble', category: 'Stone', description: 'Dramatic deep purple veined Italian natural stone.' },
        { name: 'Bleached European Walnut', category: 'Timber', description: 'Architectural wall paneling and custom credenzas.' },
      ],
      featured: true,
      published: true,
      order: 3,
    },
    {
      title: 'Aethelred Atelier & Gallery',
      slug: 'aethelred-atelier-gallery',
      category: 'Commercial',
      location: 'Mayfair, London',
      year: 2024,
      area: '5,600 sq.ft',
      scope: 'Commercial Architecture & High-End Retail Experience',
      status: 'Completed',
      description:
        'A flagship private atelier for haute horlogerie and bespoke art curation. Built around a central sculptural spiral staircase wrapped in bronze mesh.',
      concept:
        'Creating an intimate ceremonial journey that balances private consultation salons with public architectural impact.',
      designApproach:
        'Monochromatic bronze, suede wall paneling, acoustic oak battens, and concealed precision luminaires.',
      coverImage:
        'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=2000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop',
      ],
      featured: false,
      published: true,
      order: 4,
    },
    {
      title: 'The Solstice Residence',
      slug: 'the-solstice-residence',
      category: 'Renovation',
      location: 'Cotswolds, UK',
      year: 2025,
      area: '6,100 sq.ft',
      scope: 'Heritage Manor Restoration & Contemporary Glass Wing',
      status: 'Completed',
      description:
        'A 19th-century limestone barn converted into a modern estate with an ultra-minimal structural glass conservatory connecting historic masonry with contemporary living.',
      concept: 'Honoring heritage masonry while breathing light and modern thermal performance into centuries-old stone.',
      designApproach: 'Frameless triple-glazing, raw English oak beams, and limestone floor flags with radiant heating.',
      coverImage:
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
      ],
      featured: true,
      published: true,
      order: 5,
    },
    {
      title: 'Boutique Minimal Penthouse',
      slug: 'boutique-minimal-penthouse',
      category: 'Interiors',
      location: 'Sydney Harbour, Australia',
      year: 2024,
      area: '2,900 sq.ft',
      scope: 'Interior Architecture & Bespoke Lighting Design',
      status: 'Completed',
      description:
        'An oceanfront penthouse defined by subtle sand-toned Venetian plaster, floating custom credenzas, and panoramic harbour views.',
      concept: 'Fluidity and softness inspired by coastal winds and sandstone escarpments.',
      designApproach: 'Custom cast bronze hardware, integrated cove illumination, and unlacquered organic finishes.',
      coverImage:
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1600&auto=format&fit=crop',
      ],
      featured: false,
      published: true,
      order: 6,
    },
  ]);

  // 4. Create Core Services
  console.log('📐 Creating service disciplines...');
  await Service.create([
    {
      title: 'Architecture & Master Planning',
      slug: 'architecture',
      shortDescription:
        'End-to-end residential and commercial architectural design, spatial zoning, structural planning, and planning permissions.',
      description:
        'Our architectural team develops holistic, site-responsive structures that endure across generations. We synthesize environmental factors, natural sunlight trajectories, structural engineering, and elegant monolithic silhouettes to craft distinctive spaces.',
      heroImage:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop',
      deliverables: [
        'Site Feasibility & Sun Path Analysis',
        'Schematic Architectural Concept Sketches',
        'Full 3D Volumetric BIM & CGI Modeling',
        'Structural & MEP Engineering Coordination',
        'Statutory Approvals & Permitting Packages',
        'Tender Drawings & Construction Documentation',
      ],
      process: [
        { step: '01', title: 'Site Study & Discovery', description: 'Topography survey, contextual zoning, and client lifestyle briefing.' },
        { step: '02', title: 'Concept Schematics', description: 'Massing models, solar studies, and initial floor layouts.' },
        { step: '03', title: 'Design Development', description: 'Structural integration, material selections, and window schedules.' },
        { step: '04', title: 'Statutory Documentation', description: 'Filing local planning and building authority approvals.' },
      ],
      gallery: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
      ],
      featured: true,
      published: true,
      order: 1,
    },
    {
      title: 'Bespoke Interior Design',
      slug: 'interior-design',
      shortDescription:
        'Luxury interior architecture, custom joinery, curated material palettes, and tailored atmospheric lighting.',
      description:
        'Interior design at Habique is a sensory study in tactile comfort, acoustic harmony, and proportion. Every wall panel, stone slab, and lighting fixture is selected to elevate everyday human rituals.',
      heroImage:
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1800&auto=format&fit=crop',
      deliverables: [
        'Space Planning & Furniture Layout Plans',
        'Custom Millwork & Cabinetry Elevation Drawings',
        'Material, Finish & Textile Specifications',
        'Architectural Lighting & Fixture Layouts',
        'Sanitary Ware & Appliance Curation',
        'Art & Decorative Accessories Advisory',
      ],
      process: [
        { step: '01', title: 'Mood & Spatial Brief', description: 'Defining the aesthetic direction and functional nuances of each room.' },
        { step: '02', title: 'Photorealistic 3D Renders', description: 'Iterative 3D visualization with exact material swatches.' },
        { step: '03', title: 'Technical Joinery Pack', description: 'Millimeter-accurate fabrication drawings for master craftsmen.' },
        { step: '04', title: 'Styling & Final Curation', description: 'On-site styling, art installation, and atmospheric calibration.' },
      ],
      gallery: [
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
      ],
      featured: true,
      published: true,
      order: 2,
    },
    {
      title: 'Turnkey Execution & Fit-Out',
      slug: 'turnkey-execution',
      shortDescription:
        'Seamless single-point execution from bare shell to final handover with rigorous quality control and fixed timelines.',
      description:
        'We remove the stress and friction of construction by taking absolute end-to-end accountability. Our certified master builders, electricians, and millworkers execute the design intent with zero compromise on precision.',
      heroImage:
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1800&auto=format&fit=crop',
      deliverables: [
        'Fixed Price & Milestone Timeline Guarantee',
        'Dedicated On-Site Project Engineer',
        'Civil, MEP & Structural Modifications',
        'Custom Joinery Fabrication & On-Site Installation',
        'Multi-Point Quality Control Audits',
        'Deep Cleaning & White-Glove Handover',
      ],
      process: [
        { step: '01', title: 'Mobilization & Protection', description: 'Site isolation, structural protection, and MEP marking.' },
        { step: '02', title: 'Civil & Services Rough-in', description: 'Concealed plumbing, smart home wiring, and HVAC routing.' },
        { step: '03', title: 'Finishes & Cabinetry', description: 'Precision tiling, lime plaster application, and joinery fitting.' },
        { step: '04', title: 'Handover & Warranty', description: 'Comprehensive snag check, handover pack, and post-occupancy care.' },
      ],
      gallery: [
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
      ],
      featured: true,
      published: true,
      order: 3,
    },
    {
      title: 'Renovation & Adaptive Reuse',
      slug: 'renovation',
      shortDescription:
        'Sensitive structural modernization of historic properties, heritage homes, and dated luxury estates.',
      description:
        'Preserving the character and soul of existing structures while integrating modern structural reinforcement, energy efficiency, and contemporary luxury flow.',
      heroImage:
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop',
      deliverables: [
        'Structural Integrity Assessment',
        'Heritage Preservation Feasibility',
        'Thermal & Acoustic Retrofit Strategy',
        'Modern Spatial Reconfiguration',
      ],
      process: [
        { step: '01', title: 'Diagnostic Survey', description: 'Laser scanning, damp checking, and historical archive review.' },
        { step: '02', title: 'Structural Strategy', description: 'Integrating hidden steel beams and modern insulation.' },
        { step: '03', title: 'Restoration & Rebuild', description: 'Artisanal stone repairs and modern interior insertion.' },
      ],
      gallery: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
      ],
      featured: false,
      published: true,
      order: 4,
    },
  ]);

  // 5. Create Testimonials (Admin-managed client feedback)
  console.log('💬 Creating demo testimonials...');
  await Testimonial.create([
    {
      clientName: 'Alexander & Claire V.',
      project: 'The Monolith Pavilion',
      location: 'Aspen, Colorado',
      quote:
        'Habique conceived our mountain home with an extraordinary balance of structural poetry and absolute craftsmanship. The attention to how natural daylight transforms each room throughout the day is breathtaking.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      rating: 5,
      published: true,
      order: 1,
    },
    {
      clientName: 'Marcus Sterling',
      project: 'Tribeca Loft Sanctuary',
      location: 'Tribeca, New York',
      quote:
        'From our very first 3D concept session to the day we received our keys, Habique delivered with immaculate precision. The turnkey execution team operated with total transparency.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      rating: 5,
      published: true,
      order: 2,
    },
    {
      clientName: 'Elena Rostova',
      project: 'Kyoto House & Courtyard',
      location: 'Kyoto, Japan',
      quote:
        'Finding a design studio that understands both architectural weight and the delicate nuance of bespoke woodwork is rare. Habique is in a class of their own.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
      rating: 5,
      published: true,
      order: 3,
    },
  ]);

  // 6. Create FAQs
  console.log('❓ Creating FAQs...');
  await FAQ.create([
    {
      question: 'What is Habique’s approach to architectural design and interior projects?',
      answer:
        'We practice a unified multidisciplinary approach where architecture, interior design, and turnkey execution are conceived simultaneously. Rather than treating interiors as cosmetic additions, we design spaces from the structural bones outward, ensuring seamless material flow, daylight optimization, and acoustic harmony.',
      category: 'General',
      order: 1,
      published: true,
    },
    {
      question: 'How does the Turnkey Execution model work?',
      answer:
        'Our turnkey service gives you a single, accountable partner from initial blueprint to final handover. We manage all procurement, specialist craftsmen, municipal approvals, on-site engineering, and quality benchmarks. You receive weekly milestone reports and a fixed timeline guarantee.',
      category: 'Execution',
      order: 2,
      published: true,
    },
    {
      question: 'How accurate is the online Project Cost Estimator?',
      answer:
        'The Habique Cost Estimator provides an indicative budget range based on regional averages, square footage, and architectural preference tier (Essential, Premium, or Luxury). Final pricing is formalized following an on-site structural evaluation and detailed design scope.',
      category: 'Pricing',
      order: 3,
      published: true,
    },
    {
      question: 'How does the Habique AI Design Studio work?',
      answer:
        'Our AI Design Studio allows you to upload a photo of your existing space and experiment with room types, aesthetic styles (such as Japandi, Modern, Minimal, or Luxury), and color palettes. It generates realistic conceptual directions to kickstart your collaborative consultation with our team.',
      category: 'AI Studio',
      order: 4,
      published: true,
    },
    {
      question: 'What is the typical timeline for an architectural or interior commission?',
      answer:
        'Timeline varies with project scale. A comprehensive luxury interior fit-out typically ranges between 3 to 6 months, while full ground-up architecture and construction ranges from 9 to 18 months.',
      category: 'Process',
      order: 5,
      published: true,
    },
  ]);

  // 7. Create Materials Showcase
  console.log('🪨 Creating material library...');
  await Material.create([
    {
      name: 'Silver Travertine',
      category: 'Natural Stone',
      texture: 'Honed Cross-Cut',
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=800&auto=format&fit=crop',
      description: 'Porcelain-veined Italian travertine offering organic warmth and quiet mineral elegance.',
      finish: 'Matte Honed',
      featured: true,
      order: 1,
    },
    {
      name: 'Smoked Alpine Oak',
      category: 'Timber',
      texture: 'Open Grain Wire-Brushed',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop',
      description: 'Thermally treated European oak with deep earthy tones and acoustic dampening properties.',
      finish: 'Natural Oil',
      featured: true,
      order: 2,
    },
    {
      name: 'Calacatta Viola',
      category: 'Marble',
      texture: 'Polished Breccia',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
      description: 'Dramatic wine and cream Italian marble commanding monolithic focal presence.',
      finish: 'Satin Silk',
      featured: true,
      order: 3,
    },
    {
      name: 'Unlacquered Raw Brass',
      category: 'Metal',
      texture: 'Hand-Linished Patina',
      image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=800&auto=format&fit=crop',
      description: 'Living architectural metal that gracefully develops a rich bespoke patina over time.',
      finish: 'Living Patina',
      featured: true,
      order: 4,
    },
  ]);

  // 8. Create Site Settings
  console.log('⚙️ Initializing website settings...');
  await SiteSettings.create({
    brandName: 'HABIQUE',
    tagline: 'Unique Habitats. Thoughtfully Designed.',
    phone: '+1 (555) 234-8900',
    whatsapp: '+15552348900',
    email: 'studio@habique.com',
    address: '742 Evergreen Terrace, Design District, Suite 400',
    city: 'San Francisco, CA 94103',
    country: 'United States',
    instagram: 'https://instagram.com/habiquestudio',
    facebook: 'https://facebook.com/habiquestudio',
    linkedin: 'https://linkedin.com/company/habique',
  });

  console.log('✅ Database successfully seeded with Habique architectural content!');
};

export const seedDatabaseIfEmpty = async (): Promise<void> => {
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    console.log('📦 Database is empty. Running automatic seed...');
    await seedDatabase();
  }
};

// Standalone script execution handler
if (process.argv[1] && process.argv[1].includes('seed')) {
  (async () => {
    try {
      await connectDatabase();
      await seedDatabase();
      await mongoose.connection.close();
      process.exit(0);
    } catch (err) {
      console.error('Seed execution error:', err);
      process.exit(1);
    }
  })();
}
