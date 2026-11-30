import { PrismaClient } from '@prisma/client';

export async function seedAwfis(prisma: PrismaClient) {
  console.log('🌱 Seeding Awfis Space Solutions tenant and centres...');

  const awfis = await prisma.organization.upsert({
    where: { slug: 'awfis' },
    update: {
      name: 'Awfis Space Solutions',
      brand: "India's Largest Flexible Workspace Network",
      industry: 'COWORKING',
      tagline: 'Where India Works - Premium Pro-working Workspaces across 18+ Indian Cities',
      description: "India's leading flexible workspace provider across 18+ cities with 180+ centres. Listed on NSE/BSE. Offering Awfis Flex, Dedicated Desks, Premium Acoustic Cabins, and Enterprise Managed Offices for GCCs and high-growth enterprises.",
      phone: '+918031453020',
      email: 'sales@awfis.com',
      website: 'https://www.awfis.com',
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      locationNoun: 'Centre',
      assetNoun: 'Workspace Solution',
      visitNoun: 'Centre Walkthrough Tour',
      visitCodePrefix: 'AWFIS',
      pipelineStages: JSON.stringify(['NEW', 'QUALIFIED', 'VISIT_BOOKED', 'VISITED', 'PROPOSAL', 'WON', 'LOST']),
      scoringRules: JSON.stringify([
        { field: 'seats', op: 'gte', value: 10, points: 30 },
        { field: 'seats', op: 'gte', value: 4, points: 20 },
        { field: 'moveInDate', op: 'within_days', value: 30, points: 20 },
        { field: 'tenureMonths', op: 'gte', value: 6, points: 15 },
      ]),
      customFieldsSchema: JSON.stringify({
        seats: 'number',
        centre: 'string',
        moveInDate: 'string',
        tenureMonths: 'number',
      }),
    },
    create: {
      slug: 'awfis',
      name: 'Awfis Space Solutions',
      brand: "India's Largest Flexible Workspace Network",
      industry: 'COWORKING',
      tagline: 'Where India Works - Premium Pro-working Workspaces across 18+ Indian Cities',
      description: "India's leading flexible workspace provider across 18+ cities with 180+ centres. Listed on NSE/BSE. Offering Awfis Flex, Dedicated Desks, Premium Acoustic Cabins, and Enterprise Managed Offices for GCCs and high-growth enterprises.",
      phone: '+918031453020',
      email: 'sales@awfis.com',
      website: 'https://www.awfis.com',
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      locationNoun: 'Centre',
      assetNoun: 'Workspace Solution',
      visitNoun: 'Centre Walkthrough Tour',
      visitCodePrefix: 'AWFIS',
      pipelineStages: JSON.stringify(['NEW', 'QUALIFIED', 'VISIT_BOOKED', 'VISITED', 'PROPOSAL', 'WON', 'LOST']),
      scoringRules: JSON.stringify([
        { field: 'seats', op: 'gte', value: 10, points: 30 },
        { field: 'seats', op: 'gte', value: 4, points: 20 },
        { field: 'moveInDate', op: 'within_days', value: 30, points: 20 },
        { field: 'tenureMonths', op: 'gte', value: 6, points: 15 },
      ]),
      customFieldsSchema: JSON.stringify({
        seats: 'number',
        centre: 'string',
        moveInDate: 'string',
        tenureMonths: 'number',
      }),
    },
  });

  // Flagship Centres
  const cpDelhi = await prisma.location.upsert({
    where: { organizationId_code: { organizationId: awfis.id, code: 'DEL-CP' } },
    update: {
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/bacf1cb932bfa1ab9fae42f3de5fc990.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/fc5a83f164ee697b19c45620bd3566db.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1665663262383.jpg',
      ]),
    },
    create: {
      organizationId: awfis.id,
      code: 'DEL-CP',
      name: 'Connaught Place - Barakhamba',
      address: 'M-Block, Middle Circle, Connaught Place, New Delhi 110001',
      city: 'New Delhi',
      state: 'Delhi',
      postalCode: '110001',
      mapCoordinates: '28.6328,77.2197',
      googleMapsUrl: 'https://maps.google.com/?q=28.6328,77.2197',
      operatingHours: 'Monday–Saturday 8:00 AM – 8:00 PM (24/7 Member Biometric Access)',
      managerName: 'Kunal Sharma',
      managerPhone: '+919811023456',
      managerEmail: 'kunal.sharma@awfis.com',
      amenities: JSON.stringify([
        '1 Gbps Leased Line High-Speed WiFi',
        'Awfis Live Café & Barista',
        '100% DG Power Backup',
        'Smart 4K Video Boardrooms',
        'Biometric Access Control',
        'Acoustic Calling Pods',
        'Concierge & Valet Parking',
        'Courier & Mail Handling',
      ]),
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/bacf1cb932bfa1ab9fae42f3de5fc990.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/fc5a83f164ee697b19c45620bd3566db.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1665663262383.jpg',
      ]),
    },
  });

  const bkcMumbai = await prisma.location.upsert({
    where: { organizationId_code: { organizationId: awfis.id, code: 'BOM-BKC' } },
    update: {
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/0c87fd3757192c4dfb7ed500be9470be.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/80b7e2375c565d840ca26784135311d0.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/4d2ce1c7ac54b6ac408155faa5ddbb99.jpg',
      ]),
    },
    create: {
      organizationId: awfis.id,
      code: 'BOM-BKC',
      name: 'Bandra-Kurla Complex (BKC) - Parinee Crescenzo',
      address: 'Parinee Crescenzo, G Block, Bandra Kurla Complex, Bandra East, Mumbai 400051',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400051',
      mapCoordinates: '19.0662,72.8687',
      googleMapsUrl: 'https://maps.google.com/?q=19.0662,72.8687',
      operatingHours: 'Monday–Saturday 8:00 AM – 8:00 PM (24/7 Member Biometric Access)',
      managerName: 'Pooja Deshmukh',
      managerPhone: '+919820034567',
      managerEmail: 'pooja.d@awfis.com',
      amenities: JSON.stringify([
        '1 Gbps High-Speed WiFi',
        'Awfis Live Café',
        'Soundproof Executive Cabins',
        'Crestron Video Conference Room',
        '100% Power Backup',
        'Basement Multi-Level Parking',
      ]),
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/0c87fd3757192c4dfb7ed500be9470be.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/80b7e2375c565d840ca26784135311d0.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/4d2ce1c7ac54b6ac408155faa5ddbb99.jpg',
      ]),
    },
  });

  const indiranagarBlr = await prisma.location.upsert({
    where: { organizationId_code: { organizationId: awfis.id, code: 'BLR-IND' } },
    update: {
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/83555014e7d1e4ee4a8748260454e2e0.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/a4b662c2df7388fc283995988d2b561b.jpg',
      ]),
    },
    create: {
      organizationId: awfis.id,
      code: 'BLR-IND',
      name: 'Indiranagar 100 Feet Road',
      address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560038',
      mapCoordinates: '12.9719,77.6412',
      googleMapsUrl: 'https://maps.google.com/?q=12.9719,77.6412',
      operatingHours: 'Monday–Saturday 8:00 AM – 8:00 PM (24/7 Member Biometric Access)',
      managerName: 'Suresh Raman',
      managerPhone: '+919845045678',
      managerEmail: 'suresh.raman@awfis.com',
      amenities: JSON.stringify([
        'High-Speed Leased Line WiFi',
        'Terrace Open Breakout Garden',
        'Awfis Beverage Bar',
        'Ergonomic Herman Miller Chairs',
        'EV Charging & Parking',
        '100% DG Backup',
      ]),
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/83555014e7d1e4ee4a8748260454e2e0.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/a4b662c2df7388fc283995988d2b561b.jpg',
      ]),
    },
  });

  const orrBlr = await prisma.location.upsert({
    where: { organizationId_code: { organizationId: awfis.id, code: 'BLR-ORR' } },
    update: {
      photos: JSON.stringify([
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1695318119739.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1695318123240.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1695318125846.jpg',
      ]),
    },
    create: {
      organizationId: awfis.id,
      code: 'BLR-ORR',
      name: 'Outer Ring Road - Prestige Tech Park',
      address: 'Prestige Tech Park, Kadubeesanahalli, Outer Ring Road, Bengaluru 560103',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560103',
      mapCoordinates: '12.9385,77.6948',
      googleMapsUrl: 'https://maps.google.com/?q=12.9385,77.6948',
      operatingHours: 'Monday–Saturday 8:00 AM – 8:00 PM (24/7 Member Biometric Access)',
      managerName: 'Ananya Roy',
      managerPhone: '+919845056789',
      managerEmail: 'ananya.roy@awfis.com',
      amenities: JSON.stringify([
        '1 Gbps High-Speed Fiber',
        'Enterprise GCC Wing Floor',
        'High-Security Biometrics',
        'Multi-Cuisine Food Court Access',
        '24/7 Air Conditioning',
        '100% DG Backup',
      ]),
      photos: JSON.stringify([
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1695318119739.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1695318123240.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1695318125846.jpg',
      ]),
    },
  });

  const cyberCityGgn = await prisma.location.upsert({
    where: { organizationId_code: { organizationId: awfis.id, code: 'GGN-CYBER' } },
    update: {
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/0c5c23c6529bb3762d5d536d01f608f2.png',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/e37d2613849d5170505c77f3743950d4.png',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/8d83f70f3cd215f006372d6f1f314221.png',
      ]),
    },
    create: {
      organizationId: awfis.id,
      code: 'GGN-CYBER',
      name: 'DLF Cyber City - Building 10B',
      address: 'Building 10B, DLF Cyber City, Phase 2, Gurugram, Haryana 122002',
      city: 'Gurugram',
      state: 'Haryana',
      postalCode: '122002',
      mapCoordinates: '28.4908,77.0903',
      googleMapsUrl: 'https://maps.google.com/?q=28.4908,77.0903',
      operatingHours: 'Monday–Saturday 8:00 AM – 8:00 PM',
      managerName: 'Vikram Malhotra',
      managerPhone: '+919818067890',
      managerEmail: 'vikram.m@awfis.com',
      amenities: JSON.stringify([
        'Rapid Metro Direct Walkway',
        '1 Gbps WiFi',
        '100% DG Backup',
        'Executive Lounge',
        'Ample Reserved Parking',
      ]),
      photos: JSON.stringify([
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/0c5c23c6529bb3762d5d536d01f608f2.png',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/e37d2613849d5170505c77f3743950d4.png',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/8d83f70f3cd215f006372d6f1f314221.png',
      ]),
    },
  });

  // Assets / Products
  const assets = [
    {
      code: 'DAY',
      name: 'Awfis Now / Flex Day Pass',
      category: 'SHORT_TERM',
      description: 'Single full-day access with high-speed WiFi, central AC, and unlimited tea & coffee across any Awfis centre.',
      startingPrice: 499.0,
      pricingUnit: 'per day',
      capacityPax: 1,
      totalInventory: 50,
      bookingMode: 'INSTANT_PAY',
      photos: [
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1674810913667.jpg',
        'https://www.awfis.com/images/explore_workspace/coworking4.jpg',
      ],
      amenities: ['1 Gbps WiFi', 'Awfis Café Access', 'Central AC', 'Lounge Seating', 'Printing Credits'],
    },
    {
      code: 'MTG',
      name: 'Executive Meeting Room (4-6 Pax)',
      category: 'SHORT_TERM',
      description: 'Smart executive meeting room with presentation TV, high-speed WiFi, and unlimited tea/coffee.',
      startingPrice: 600.0,
      pricingUnit: 'per hour',
      capacityPax: 6,
      totalInventory: 10,
      bookingMode: 'INSTANT_PAY',
      photos: [
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1698317103785.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1700683490961.jpeg',
      ],
      amenities: ['55" 4K Smart TV', 'Conference Camera & Mic', 'Glass Whiteboard', 'Beverage Service'],
    },
    {
      code: 'CONF',
      name: 'Smart Boardroom & Conference Hall (10-14 Pax)',
      category: 'SHORT_TERM',
      description: 'Premier boardroom equipped with 4K video conferencing, Zoom Rooms integration, and acoustic dampening.',
      startingPrice: 900.0,
      pricingUnit: 'per hour',
      capacityPax: 14,
      totalInventory: 6,
      bookingMode: 'INSTANT_PAY',
      photos: [
        'https://s3-ap-south-1.amazonaws.com/static.awfis.com/wp-content/uploads/2016/05/05133037/RFHJP-Conference-Hall-4.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1694003740673.jpg',
      ],
      amenities: ['Dual 65" 4K Displays', 'Ceiling Microphone Array', 'Acoustic Soundproofing', 'Pantry Catering'],
    },
    {
      code: 'FLEX',
      name: 'Awfis Flexi Hot Desk (Multi-City)',
      category: 'LONG_TERM',
      description: 'Flexible unreserved seat with national mobility pass to work across any Awfis centre nationwide.',
      startingPrice: 7000.0,
      pricingUnit: 'per seat / month',
      capacityPax: 1,
      totalInventory: 40,
      bookingMode: 'SITE_VISIT',
      photos: [
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/d2777af1e4306e1f4ae1c710f4313bb1.jpg',
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1674810913667.jpg',
      ],
      amenities: ['National Multi-City Pass', 'High-speed 1 Gbps WiFi', 'Unlimited Beverages', 'Community Events'],
    },
    {
      code: 'FIXED',
      name: 'Dedicated Assigned Desk',
      category: 'LONG_TERM',
      description: 'Reserved personal workstation with lockable storage pedestal, power strip, and ergonomic chair.',
      startingPrice: 9500.0,
      pricingUnit: 'per seat / month',
      capacityPax: 1,
      totalInventory: 30,
      bookingMode: 'SITE_VISIT',
      photos: [
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1694761146877.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/ef4e8f9c6608c34935157bde0df0d9de.jpg',
      ],
      amenities: ['Dedicated Personal Desk', 'Lockable 3-Tier Pedestal', 'Herman Miller Chair', 'LAN Port'],
    },
    {
      code: 'CABIN',
      name: 'Premium Acoustic Private Cabin (4-12 Seats)',
      category: 'LONG_TERM',
      description: 'Fully enclosed lockable acoustic private cabin with biometric door lock and custom frosted company branding.',
      startingPrice: 12500.0,
      pricingUnit: 'per seat / month',
      capacityPax: 8,
      totalInventory: 12,
      bookingMode: 'SITE_VISIT',
      photos: [
        'https://awfis-bpm-bucket.s3.ap-south-1.amazonaws.com/compliance/1602158001876.jpg',
        'https://s3.ap-south-1.amazonaws.com/awfis-live-data/SPACE/35133fe91c0b33a2cef5a79f84c4b356.jpg',
      ],
      amenities: ['Acoustic Sound-Dampening', 'Biometric Access Door', 'Company Frosting Branding', 'Private Subnet'],
    },
    {
      code: 'ENT',
      name: 'Awfis Enterprise Managed Office / GCC Suite (20-100+ Seats)',
      category: 'LONG_TERM',
      description: 'Bespoke custom-designed enterprise floor wing with private reception, meeting rooms, and IT server rack.',
      startingPrice: 14000.0,
      pricingUnit: 'per seat / month',
      capacityPax: 60,
      totalInventory: 4,
      bookingMode: 'SALES_HANDOFF',
      photos: [
        'https://www.awfis.com/images/explore_workspace/enterprise1.png',
        'https://www.awfis.com/images/explore_workspace/enterprise2.png',
        'https://www.awfis.com/images/explore_workspace/enterprise3.png',
      ],
      amenities: ['Entire Managed Floor Wing', 'Private Manager Cabin & Phone Booths', 'Private Server Room', 'Bespoke Reception Branding'],
    },
    {
      code: 'VO',
      name: 'Virtual Office & GST Registration',
      category: 'VIRTUAL',
      description: 'Prime commercial address for official company registration, MCA/GST compliance, courier handling, and 10 hours monthly meeting room credits.',
      startingPrice: 1499.0,
      pricingUnit: 'per month',
      capacityPax: 1,
      totalInventory: 999,
      bookingMode: 'SALES_HANDOFF',
      photos: [
        'https://www.awfis.com/images/awfis-home/Delhi.jpg',
        'https://www.awfis.com/images/explore_workspace/enterprise4.png',
      ],
      amenities: ['MCA & GST Registration Compliance', 'Official Business Address', 'Courier & Mail Forwarding', '10 Hrs Monthly Meeting Room Credits'],
    },
  ];

  for (const a of assets) {
    await prisma.asset.upsert({
      where: { organizationId_code: { organizationId: awfis.id, code: a.code } },
      update: {
        name: a.name,
        category: a.category,
        description: a.description,
        startingPrice: a.startingPrice,
        pricingUnit: a.pricingUnit,
        capacityPax: a.capacityPax,
        totalInventory: a.totalInventory,
        bookingMode: a.bookingMode,
        photos: JSON.stringify(a.photos),
        amenities: JSON.stringify(a.amenities),
      },
      create: {
        organizationId: awfis.id,
        locationId: cpDelhi.id,
        code: a.code,
        name: a.name,
        category: a.category,
        description: a.description,
        startingPrice: a.startingPrice,
        pricingUnit: a.pricingUnit,
        capacityPax: a.capacityPax,
        totalInventory: a.totalInventory,
        bookingMode: a.bookingMode,
        photos: JSON.stringify(a.photos),
        amenities: JSON.stringify(a.amenities),
      },
    });
  }

  // Pre-seed CBO Alok Gupta VIP Lead and Visit for live demonstration
  const vipLead = await prisma.lead.upsert({
    where: { id: 'demo-lead-alok-gupta' },
    update: {},
    create: {
      id: 'demo-lead-alok-gupta',
      organizationId: awfis.id,
      phone: '+919811099999',
      name: 'Kumar Alok Gupta',
      email: 'alok.gupta@awfis.com',
      companyName: 'Awfis Space Solutions Ltd',
      stage: 'VISIT_BOOKED',
      temperature: 'HOT',
      leadScore: 95,
      ownerName: 'Kunal Sharma (Centre Manager)',
      intent: 'ENQ_CABIN',
      source: 'VOICE_AI',
      summary: 'Executive walkthrough tour booked for 12-person acoustic private cabin at Connaught Place centre. Move-in 15th December.',
      customFields: JSON.stringify({
        seats: 12,
        centre: 'Connaught Place - Barakhamba',
        moveInDate: '2026-12-15',
        tenureMonths: 12,
      }),
    },
  });

  await prisma.siteVisit.upsert({
    where: { reference: 'AWFIS-8091' },
    update: {},
    create: {
      organizationId: awfis.id,
      locationId: cpDelhi.id,
      leadId: vipLead.id,
      reference: 'AWFIS-8091',
      visitDate: '2026-12-02',
      timeSlot: '11:30 AM',
      status: 'SCHEDULED',
      assignedHostName: 'Kunal Sharma',
      assignedHostPhone: '+919811023456',
      notes: 'Executive walkthrough tour of 12-seater soundproof acoustic cabin & leased line speed verification.',
    },
  });

  console.log('✅ Awfis Space Solutions successfully seeded in database!');
  return awfis;
}
