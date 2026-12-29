import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const TRAX_GOOGLE_PROFILE_URL = 'https://share.google/ZCtQzhzCHGUGPxTzV';
export const TRAX_INSTAGRAM_URL = 'https://www.instagram.com/traxlandmanagement/';
export const TRAX_FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61571227093376';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '4.0.0',
  updatedAt: '2026-12-29T15:00:00.000Z',
  theme: {
    primaryColor: '#788535',
    primaryDarkColor: '#596424',
    accentColor: '#C8B994',
    lightGreenColor: '#C6D18B',
    darkSurfaceColor: '#221E15',
    darkCardColor: '#2E291D',
  },
  business: {
    businessName: 'Trax Land Management LLC',
    shortName: 'Trax Land Management',
    brandMonogram: 'TLM',
    ownerName: 'Tag W. Sufferling',
    assistantName: 'Isabelle',
    primaryKeyword: {
      en: 'Clearing the Way for Tomorrow.',
      es: 'Abriendo Camino Para el Mañana.',
    },
    cityState: 'Venice, FL · Manatee, Sarasota & Charlotte',
    serviceArea:
      'Manatee, Sarasota & Charlotte Counties — Venice, Sarasota, Bradenton, Lakewood Ranch, Palmetto, Parrish, North Port, Port Charlotte, Punta Gorda, Englewood, Osprey & Nokomis',
    serviceCities: [
      'Manatee County',
      'Sarasota County',
      'Charlotte County',
      'Venice',
      'Sarasota',
      'Bradenton',
      'Lakewood Ranch',
      'North Port',
      'Port Charlotte',
      'Punta Gorda',
      'Englewood',
      'Palmetto',
    ],
    phone: '(941) 451-9113',
    phoneHref: 'tel:+19414519113',
    email: 'Traxlandmanagement@gmail.com',
    operatingHours: {
      en: 'Mon–Fri · 8:00 AM – 6:00 PM',
      es: 'Lun–Vie · 8:00 AM – 6:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 0,
    googleRatingLabel: {
      en: 'Google Business · Facebook · Instagram',
      es: 'Google Business · Facebook · Instagram',
    },
    logoUrl: '/assets/trax/logo.jpg',
    heroImageUrl: '/assets/trax/10.jpg',
    assistantAvatarUrl: '/assets/trax/isabelle-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 950,
    bulkDiscountRate: 0.15,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential lot, brush & palmetto cleanup',
        subtitleEs: 'Lote residencial, maleza y palmetos',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Homesite mulching & underbrush clearing',
        subtitleEs: 'Desbroce forestal y limpieza de sótano arbóreo',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acre forestry mulching & selective clearing',
        subtitleEs: 'Acre completo de desbroce selectivo',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Multi-acre parcel clearing & access lanes',
        subtitleEs: 'Parcela rural y apertura de accesos',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Large tracts & acreage · 15% volume savings',
        subtitleEs: 'Fincas y terrenos grandes · 15% de ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Overgrowth',
        labelEs: 'Maleza Ligera y Brotes',
        descriptionEn: 'Tall grass, small saplings, light brush & overgrown edge cleanup.',
        descriptionEs: 'Pasto alto, brotes pequeños, maleza ligera y limpieza de bordes.',
        fixedRates: {
          '0.25': [950, 1275],
          '0.50': [1200, 1600],
          '1.00': [1550, 2050],
          '2.00': [2800, 3750],
        },
        perAcreRange: [1350, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Moderate Palmettos & Underbrush',
        labelEs: 'Palmetos y Maleza Media',
        descriptionEn: 'Florida palmettos, Brazilian pepper, small trees & dense undergrowth.',
        descriptionEs: 'Palmetos de Florida, arbustos invasores y árboles pequeños.',
        fixedRates: {
          '0.25': [1275, 1725],
          '0.50': [1600, 2175],
          '1.00': [2100, 2800],
          '2.00': [3900, 5200],
        },
        perAcreRange: [1850, 2450],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Dense Scrub & Storm Debris',
        labelEs: 'Matorral Denso y Escombro',
        descriptionEn: 'Heavy wooded scrub, downed limbs, thick palms & full land clearing prep.',
        descriptionEs: 'Vegetación densa, ramas caídas por tormenta y despeje completo.',
        fixedRates: {
          '0.25': [1650, 2200],
          '0.50': [2050, 2750],
          '1.00': [2750, 3650],
          '2.00': [5250, 6950],
        },
        perAcreRange: [2500, 3350],
      },
    ],
    addons: [
      {
        id: 'selective-canopy',
        icon: 'disc',
        price: 450,
        labelEn: 'Selective Mature Tree Preservation',
        labelEs: 'Preservación Selectiva de Árboles',
        descriptionEn: 'Careful mulching around marked oaks and palms to keep healthy shade trees.',
        descriptionEs: 'Desbroce cuidadoso alrededor de robles y palmas marcados para conservar sombra.',
      },
      {
        id: 'storm-prep-cleanup',
        icon: 'wrench',
        price: 550,
        labelEn: 'Storm Prep & Fallen Limb Cleanup',
        labelEs: 'Preparación y Limpieza de Tormentas',
        descriptionEn: 'Pre-storm hazard clearing or post-storm downed limb and brush processing.',
        descriptionEs: 'Despeje preventivo o retiro y triturado de ramas caídas tras tormentas.',
      },
      {
        id: 'driveway-shell-gravel',
        icon: 'truck',
        price: 850,
        labelEn: 'Driveway Resurfacing (Shell / Gravel)',
        labelEs: 'Renovación de Entrada (Concha / Grava)',
        descriptionEn: 'Fresh shell, gravel, or recycled asphalt laid smoothly across worn driveways.',
        descriptionEs: 'Colocación nivelada de concha, grava o asfalto reciclado en accesos.',
      },
      {
        id: 'access-trail-prep',
        icon: 'shovel',
        price: 600,
        labelEn: 'Perimeter Trail & Fence Line Clearing',
        labelEs: 'Apertura de Senderos y Linderos',
        descriptionEn: 'Clean boundary lines, walking trails, or equipment access corridors.',
        descriptionEs: 'Despeje limpio de cercas, linderos, senderos o corredores de acceso.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'The Proof is in the Mulch · Manatee, Sarasota & Charlotte Counties',
        es: 'La Prueba Está en el Mantillo · Manatee, Sarasota y Charlotte',
      },
      licensedLabel: {
        en: 'Forestry Mulching & Land Clearing',
        es: 'Desbroce Forestal y Limpieza de Terrenos',
      },
      spanishBadge: {
        en: 'The Proof is in the Mulch',
        es: 'La Prueba Está en el Mantillo',
      },
      subheadline: {
        en: 'Professional and personalized forestry mulching, land clearing, storm preparation & cleanup, and driveway resurfacing across Manatee, Sarasota, and Charlotte Counties. Transforming overgrown Florida properties into clean, usable ground.',
        es: 'Servicios profesionales y personalizados de desbroce forestal, limpieza de terrenos, preparación y limpieza por tormentas, y renovación de entradas en los condados de Manatee, Sarasota y Charlotte.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Request Your Free On-Site Quote',
        es: 'Solicita Tu Cotización Gratis',
      },
      formSubtitle: {
        en: 'Tell us about your property and goals—Trax Land Management LLC delivers clean, eco-friendly results.',
        es: 'Cuéntanos sobre tu terreno y objetivos: Trax Land Management LLC ofrece resultados limpios y ecológicos.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Preliminary Ballpark',
        es: 'Estimador Transparente · Referencia Rápida',
      },
      title: {
        en: 'Instant Forestry Mulching & Clearing Estimator',
        es: 'Calcula Tu Proyecto de Terreno al Instante',
      },
      subtitle: {
        en: 'Enter any property size, pick brush and palmetto density, and add optional storm cleanup, selective preservation, or driveway resurfacing. 15% volume savings apply at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige la densidad de vegetación y agrega limpieza por tormenta, preservación selectiva o renovación de entrada. 15% de descuento desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '15% Volume Discount Applied (5+ Acres)',
        es: '15% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary estimates include equipment mobilization. Final pricing depends on vegetation density, tree sizes, terrain access & material selection—confirmed free on site.',
        es: 'Los montos son estimados preliminares. El costo final depende de la densidad vegetal, tamaño de árboles, acceso y materiales—confirmado gratis en sitio.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Walk-Through',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your property details directly to Trax Land Management LLC.',
        es: 'Envía los detalles de tu terreno directamente a Trax Land Management LLC.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Mon–Fri 8 AM – 6 PM',
        es: 'Agenda en Vivo · Lun–Vie 8 AM – 6 PM',
      },
      title: {
        en: 'Schedule a Free On-Site Evaluation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick an open weekday window so we can walk your property, review vegetation and access, and deliver a clear written estimate.',
        es: 'Elige un día hábil y horario disponible para recorrer tu propiedad, evaluar vegetación y accesos y entregarte un estimado escrito claro.',
      },
    },
    services: {
      kicker: {
        en: 'Eco-Friendly Land Care · Residential & Rural Acreage',
        es: 'Cuidado Ecológico de Terrenos · Residencial y Rural',
      },
      title: {
        en: 'Our Land Management Services',
        es: 'Nuestros Servicios de Manejo de Terrenos',
      },
      subtitle: {
        en: 'From reclaiming overgrown Florida scrub with nutrient-rich forestry mulch to refreshing shell, gravel, or recycled asphalt driveways—we bring your property to its full potential.',
        es: 'Desde recuperar terrenos cubiertos con mantillo forestal nutritivo hasta renovar entradas de concha, grava o asfalto reciclado: llevamos tu propiedad a su máximo potencial.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'The Proof is in the Mulch · Real Published Projects',
        es: 'La Prueba Está en el Mantillo · Proyectos Reales',
      },
      title: {
        en: 'Before & After Transformations in SW Florida',
        es: 'Transformaciones Reales: Antes y Después',
      },
      subtitle: {
        en: 'Published before-and-after results and service area coverage from Trax Land Management LLC across Manatee, Sarasota & Charlotte Counties—tap any card to enlarge.',
        es: 'Resultados publicados de antes y después y mapa de cobertura de Trax Land Management LLC en Manatee, Sarasota y Charlotte — toca cualquier tarjeta para ampliar.',
      },
    },
    reviews: {
      kicker: {
        en: 'Customer Feedback · SW Florida Property Owners',
        es: 'Opiniones de Clientes · Suroeste de Florida',
      },
      title: {
        en: 'Read & Share Reviews on Our Verified Profiles',
        es: 'Lee y Comparte Reseñas en Nuestros Perfiles',
      },
      subtitle: {
        en: 'Explore our latest project updates and customer feedback directly on Google Business, Facebook, and Instagram.',
        es: 'Explora nuestras actualizaciones de proyectos y opiniones directamente en Google Business, Facebook e Instagram.',
      },
      leaveReviewNote: {
        en: 'Connect with Trax Land Management LLC on Google, Facebook & Instagram',
        es: 'Conecta con Trax Land Management LLC en Google, Facebook e Instagram',
      },
    },
    faq: {
      kicker: {
        en: 'Straight Answers Before Work Begins',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Everything you need to know about forestry mulching, land clearing, storm preparation, driveway resurfacing, and counties served.',
        es: 'Todo lo que necesitas saber sobre desbroce forestal, limpieza de terrenos, preparación para tormentas, renovación de entradas y zonas de servicio.',
      },
    },
    footer: {
      tagline: {
        en: 'Clearing the Way for Tomorrow. The Proof is in the Mulch—professional forestry mulching, land clearing, storm preparation & cleanup, and driveway resurfacing across Manatee, Sarasota & Charlotte Counties.',
        es: 'Abriendo Camino Para el Mañana. La Prueba Está en el Mantillo: desbroce forestal, limpieza de terrenos, preparación ante tormentas y renovación de entradas en Manatee, Sarasota y Charlotte.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Isabelle with Trax Land Management LLC. Ask me about forestry mulching, land clearing, storm prep & cleanup, or driveway resurfacing—or book your free on-site quote!',
      welcomeEs:
        '¡Hola! Soy Isabelle de Trax Land Management LLC. Pregúntame sobre desbroce forestal, limpieza de terrenos, preparación para tormentas o renovación de entradas—¡o agenda tu cotización gratis!',
      extraInstructions:
        'Trax Land Management LLC is based in the Venice, FL area and serves Manatee, Sarasota, and Charlotte Counties (Venice, Sarasota, Bradenton, Lakewood Ranch, Palmetto, Parrish, North Port, Port Charlotte, Punta Gorda, Englewood, Osprey, Nokomis). Slogans: "Clearing the Way for Tomorrow." and "The Proof is in the Mulch." Mission: Committed to providing professional and personalized forestry mulching and land clearing services to help bring your property to its full potential. Core Services (4): (1) Forestry Mulching (eco-friendly grinding of dense vegetation, small trees, brush, and stumps into nutrient-rich mulch that preserves soil health and prevents erosion), (2) Land Clearing (small to mid-sized clearing, tree & vegetation removal, underbrush clearing, debris cleanup leaving a clean blank canvas), (3) Storm Preparation and Clean Up (pre-storm risk assessment & hazard clearing + rapid post-storm cleanup), (4) Driveway Resurfacing (shell, gravel, or recycled asphalt laid cleanly). Hours: Mon–Fri 8:00 AM – 6:00 PM. Phone: (941) 451-9113. Email: Traxlandmanagement@gmail.com. Verified Profiles: Google Business (https://share.google/ZCtQzhzCHGUGPxTzV), Instagram (https://www.instagram.com/traxlandmanagement/), Facebook (https://www.facebook.com/profile.php?id=61571227093376). NEVER link to or mention any old Google Sites URL.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Desbroce Forestal',
      summaryEn:
        'Efficient, eco-friendly clearing that grinds overgrown vegetation, small trees, brush, and stumps into fine, nutrient-rich mulch right where they stand—preserving soil health without burn piles or heavy soil disturbance.',
      summaryEs:
        'Limpieza eficiente y ecológica que tritura vegetación densa, árboles pequeños, maleza y tocones en mantillo fino y nutritivo en el mismo sitio, protegiendo el suelo sin quemas ni excavación agresiva.',
      highlightsEn: [
        'Selective clearing that keeps healthy oaks & palms',
        'Natural mulch blanket helps prevent soil erosion',
        'No hauling fees, burn piles, or scarred turf',
      ],
      highlightsEs: [
        'Despeje selectivo conservando robles y palmas sanos',
        'El mantillo natural ayuda a prevenir la erosión',
        'Sin pilas de quema ni costos extras de acarreo',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'layers',
      titleEn: 'Land Clearing',
      titleEs: 'Limpieza de Terrenos',
      summaryEn:
        'Small to mid-sized land clearing tailored for residential lots, future builds, pasture recovery, and fence lines—removing unwanted trees, thick underbrush, and debris to leave a clean blank canvas.',
      summaryEs:
        'Limpieza de terrenos pequeños y medianos para lotes residenciales, obra nueva, cercas y recuperación de áreas, eliminando maleza densa y escombros para dejar un lienzo limpio.',
      highlightsEn: [
        'Tailored for small to mid-sized Florida parcels',
        'Underbrush, palmetto & invasive species removal',
        'Clean, accessible surface ready for your next step',
      ],
      highlightsEs: [
        'Ideal para lotes pequeños y medianos de Florida',
        'Retiro de palmetos y especies invasoras',
        'Superficie limpia y accesible lista para usar',
      ],
    },
    {
      id: 'storm-prep-cleanup',
      number: '03',
      icon: 'cloud-lightning',
      titleEn: 'Storm Preparation and Clean Up',
      titleEs: 'Preparación y Limpieza de Tormentas',
      summaryEn:
        'Proactive pre-storm hazard assessment and clearing to reduce risk before hurricane season, plus responsive post-storm cleanup of downed brush, fallen limbs, and scattered debris.',
      summaryEs:
        'Evaluación y despeje preventivo antes de la temporada de huracanes para reducir riesgos, además de respuesta rápida tras tormentas para limpiar ramas caídas y escombro vegetal.',
      highlightsEn: [
        'Pre-storm brush & high-risk limb clearing',
        'Rapid post-storm debris processing & mulch finish',
        'Clear access lanes & perimeter safety restored',
      ],
      highlightsEs: [
        'Despeje preventivo de maleza y ramas de riesgo',
        'Procesamiento rápido de escombros tras tormentas',
        'Restauración de accesos y seguridad perimetral',
      ],
    },
    {
      id: 'driveway-resurfacing',
      number: '04',
      icon: 'truck',
      titleEn: 'Driveway Resurfacing',
      titleEs: 'Renovación de Entradas y Caminos',
      summaryEn:
        'Restore worn, rutted, or washed-out driveways and rural lanes with cleanly spread fresh shell, gravel, or recycled asphalt—built to look crisp and handle Florida weather.',
      summaryEs:
        'Renueva entradas desgastadas o con baches con material fresco de concha, grava o asfalto reciclado colocado de forma uniforme y duradera para el clima de Florida.',
      highlightsEn: [
        'Shell, gravel, or recycled asphalt surfacing',
        'Clean, even material spreading & smooth finish',
        'Refreshes curb appeal & everyday vehicle access',
      ],
      highlightsEs: [
        'Superficies en concha, grava o asfalto reciclado',
        'Distribución limpia y nivelada de material nuevo',
        'Mejora estética y acceso firme para vehículos',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'trax-after-mulcher',
      url: '/assets/trax/10.jpg',
      titleEn: 'After: Cleared Florida Acreage & Mulcher',
      titleEs: 'Después: Terreno Despejado y Equipo Forestal',
      locationEn: 'SW Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Wide-open cleared oak and palm lot finished with an even layer of organic mulch—our green forestry mulcher visible on the right.',
      captionEs:
        'Lote de robles y palmas completamente abierto con capa uniforme de mantillo orgánico y nuestra desbrozadora forestal a la derecha.',
    },
    {
      id: 'trax-before-palmetto',
      url: '/assets/trax/08.jpg',
      titleEn: 'Before: Overgrown Palmettos & Brush',
      titleEs: 'Antes: Palmetos y Maleza Densa',
      locationEn: 'SW Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Thick Florida palmettos, brush, and tangled undergrowth blocking access and hiding usable yard space prior to forestry mulching.',
      captionEs:
        'Palmetos espesos, maleza y matorrales densos bloqueando el paso antes de iniciar el desbroce forestal.',
    },
    {
      id: 'trax-after-hammock',
      url: '/assets/trax/12.jpg',
      titleEn: 'After: Mulched Oak Hammock Canopy',
      titleEs: 'Después: Bosque de Robles Recuperado',
      locationEn: 'SW Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Mature shade trees preserved while thick undergrowth is converted directly into clean, walk-ready ground cover.',
      captionEs:
        'Árboles maduros de sombra preservados mientras toda la maleza se convirtió en una superficie limpia y transitable.',
    },
    {
      id: 'trax-before-scrub',
      url: '/assets/trax/11.jpg',
      titleEn: 'Before: Dense Scrub & Inaccessible Lot',
      titleEs: 'Antes: Terreno Cubierto Sin Acceso',
      locationEn: 'SW Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Uncontrolled scrub and saplings overtaking mature oaks before selective clearing opened up the entire parcel.',
      captionEs:
        'Vegetación descontrolada cubriendo los robles maduros antes de realizar la limpieza selectiva de la parcela.',
    },
    {
      id: 'trax-mulch-proof',
      url: '/assets/trax/03.jpg',
      titleEn: 'The Proof is in the Mulch',
      titleEs: 'La Prueba Está en el Mantillo',
      locationEn: 'SW Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Close-up look at our fine, nutrient-rich forestry mulch carpet left beneath tall Florida palms to protect soil moisture and curb regrowth.',
      captionEs:
        'Detalle cercano del mantillo fino y nutritivo que dejamos bajo las palmas para conservar humedad y frenar maleza.',
    },
    {
      id: 'trax-service-map',
      url: '/assets/trax/13.png',
      titleEn: 'Service Area: Manatee, Sarasota & Charlotte',
      titleEs: 'Cobertura: Manatee, Sarasota y Charlotte',
      locationEn: 'Southwest Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Proudly serving homeowners, rural acreage, and landowners across Manatee, Sarasota, and Charlotte Counties.',
      captionEs:
        'Atendiendo propiedades residenciales y rurales en los condados de Manatee, Sarasota y Charlotte.',
    },
  ],
  reviews: [],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'What services does Trax Land Management LLC offer?',
      questionEs: '¿Qué servicios ofrece Trax Land Management LLC?',
      answerEn:
        'We specialize in four core services: Forestry Mulching, small to mid-sized Land Clearing, Storm Preparation and Clean Up, and Driveway Resurfacing (shell, gravel, or recycled asphalt).',
      answerEs:
        'Nos especializamos en cuatro servicios principales: Desbroce Forestal, Limpieza de Terrenos pequeños y medianos, Preparación y Limpieza de Tormentas, y Renovación de Entradas (concha, grava o asfalto reciclado).',
    },
    {
      id: 'faq-2',
      questionEn: 'Which Florida counties and cities do you serve?',
      questionEs: '¿Qué condados y ciudades de Florida atienden?',
      answerEn:
        'We proudly serve Manatee, Sarasota, and Charlotte Counties—including Venice, Sarasota, Bradenton, Lakewood Ranch, Palmetto, Parrish, North Port, Port Charlotte, Punta Gorda, Englewood, Osprey, and Nokomis.',
      answerEs:
        'Atendemos con orgullo los condados de Manatee, Sarasota y Charlotte—incluyendo Venice, Sarasota, Bradenton, Lakewood Ranch, Palmetto, Parrish, North Port, Port Charlotte, Punta Gorda, Englewood, Osprey y Nokomis.',
    },
    {
      id: 'faq-3',
      questionEn: 'What does “The Proof is in the Mulch” mean?',
      questionEs: '¿Qué significa “La Prueba Está en el Mantillo”?',
      answerEn:
        'Instead of leaving ugly debris piles, deep tire ruts, or burn scars, forestry mulching turns unwanted brush, palmettos, and small trees into an even, nutrient-rich organic mulch blanket that suppresses erosion and improves your soil.',
      answerEs:
        'En lugar de dejar pilas de basura, surcos profundos o restos quemados, el desbroce forestal convierte maleza y árboles pequeños en una capa uniforme de mantillo orgánico que frena la erosión y nutre el suelo.',
    },
    {
      id: 'faq-4',
      questionEn: 'Can you keep my healthy oaks and palms while clearing brush?',
      questionEs: '¿Pueden conservar mis robles y palmas sanos al limpiar el terreno?',
      answerEn:
        'Yes! Forestry mulching is ideal for selective clearing. We maneuver carefully around mature shade trees and marked palms while removing dense underbrush, palmettos, and invasive scrub right down to ground level.',
      answerEs:
        'Sí. El desbroce forestal es ideal para limpieza selectiva. Trabajamos con precisión alrededor de los árboles y palmas que deseas conservar mientras eliminamos la maleza densa al ras del suelo.',
    },
    {
      id: 'faq-5',
      questionEn: 'What materials do you use for driveway resurfacing?',
      questionEs: '¿Qué materiales utilizan para renovar entradas?',
      answerEn:
        'We resurface worn driveways and access lanes using fresh shell, gravel, or recycled asphalt laid cleanly and evenly to restore curb appeal and smooth access.',
      answerEs:
        'Renovamos entradas y caminos usando concha fresca, grava o asfalto reciclado aplicado de forma uniforme y limpia para mejorar el acceso y la estética.',
    },
    {
      id: 'faq-6',
      questionEn: 'How can I request a free quote or schedule a walk-through?',
      questionEs: '¿Cómo solicito una cotización gratis o agendo una visita?',
      answerEn:
        'Call us at (941) 451-9113, email Traxlandmanagement@gmail.com, ask Isabelle in our live chat, or pick an open weekday slot directly on our booking calendar above.',
      answerEs:
        'Llámanos al (941) 451-9113, escríbenos a Traxlandmanagement@gmail.com, consulta a Isabelle en el chat en vivo o elige un horario disponible en nuestro calendario de arriba.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land Management Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YLM';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Isabelle';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
