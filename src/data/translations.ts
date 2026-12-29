export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Google Reviews',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(941) 555-0199',
      locationLabel: 'Property Address or City',
      locationPlaceholder: 'e.g. Venice, Sarasota, Bradenton or North Port',
      acreageLabel: 'Property / Project Size',
      acreageOptions: [
        'Driveway Resurfacing / Small Area',
        'Under 1/2 Acre (Residential Lot)',
        '1/2 – 1 Acre Forestry Mulching',
        '1 – 3 Acres Land Clearing / Storm Cleanup',
        '5+ Acres / Rural Tract',
      ],
      submitButton: 'Get Your Free Quote',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Quote Request Received',
      successMessage:
        'Thank you! Trax Land Management LLC will review your property details and call you back shortly — or reach us directly at (941) 451-9113.',
      successReset: 'Submit another property',
    },
    estimator: {
      step1Title: '1. Select Your Property or Acreage',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 1.50)',
      customAcreagePlaceholder: 'e.g. 1.50',
      customAcreageHint: 'Enter any size from 0.25 to 100+ acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Vegetation & Brush Density',
      step3Title: '3. Optional Land & Driveway Add-Ons',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Forestry Mulching & Clearing',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. A free on-site walk-through is required to inspect vegetation density, access width, and terrain conditions. You can book directly with Isabelle, our virtual assistant, or using the weekday calendar below.',
      estimateNoteAssistantCta: 'Book with Isabelle (Virtual Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(941) 555-0142',
      addressLabel: 'Property Address / City',
      addressPlaceholder: 'Venice / Sarasota / Bradenton / North Port',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Future project (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Quote Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'Trax Land Management LLC will review your property specs and follow up Monday–Friday to coordinate your free on-site evaluation.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Density',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: 'Trax Land Management LLC',
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Customer Review',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Service Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Jordan Miller',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(941) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / City',
      propertyAddressPlaceholder: 'Venice / Sarasota / Bradenton, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Summary',
      acreagePlaceholder: 'e.g. 1 Acre Forestry Mulching & Driveway Resurfacing',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Forestry Mulching',
          line: '• Eco-friendly forestry mulching of dense brush, palmettos, small trees, and stumps into nutrient-rich organic ground cover.',
        },
        {
          label: 'Land Clearing',
          line: '• Selective or full small-to-mid-sized land clearing leaving a clean, accessible blank canvas.',
        },
        {
          label: 'Storm Prep & Cleanup',
          line: '• Pre-storm risk clearing and post-storm processing of fallen limbs, brush, and debris.',
        },
        {
          label: 'Driveway Resurfacing',
          line: '• Fresh shell, gravel, or recycled asphalt driveway resurfacing laid cleanly and evenly.',
        },
        {
          label: 'Tree Preservation',
          line: '• Selective clearing around marked mature oaks and palms to preserve healthy shade canopy.',
        },
      ],
      scopePlaceholder:
        'Describe forestry mulching, land clearing, storm preparation & cleanup, or driveway resurfacing...',
      scopeFallback:
        'Forestry mulching, selective land clearing, and clean organic mulch finish per on-site evaluation.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard SW Florida forestry mulching & land clearing terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Management Terms',
      standardTerms: [
        {
          title: 'Utilities & Underground Hazards:',
          body: 'Client will mark or disclose private irrigation lines, septic tanks, drainfields, wells, low-voltage wiring, hidden concrete, or fencing prior to mobilization.',
        },
        {
          title: 'Mulch Finish & Materials:',
          body: 'Forestry mulching grinds vegetation into organic ground cover on site. Driveway resurfacing materials (shell, gravel, or recycled asphalt) follow the exact scope above.',
        },
        {
          title: 'Permits & Property Access:',
          body: 'Client confirms property boundaries, clear equipment gate access, and any applicable municipal, county, or HOA approvals.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling may adjust for heavy rain or high wind to protect site integrity. Final balance is due upon completion and walkthrough.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'Trax Land Management LLC · Manatee, Sarasota & Charlotte Counties · (941) 451-9113',
      authorizedContractorLabel: 'Owner / Operator',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas en Google',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(941) 555-0199',
      locationLabel: 'Dirección o Ciudad de la Propiedad',
      locationPlaceholder: 'Ej. Venice, Sarasota, Bradenton o North Port',
      acreageLabel: 'Tamaño del Terreno / Proyecto',
      acreageOptions: [
        'Renovación de Entrada / Área Pequeña',
        'Menos de 1/2 Acre (Lote Residencial)',
        '1/2 – 1 Acre Desbroce Forestal',
        '1 – 3 Acres Limpieza o Tormentas',
        '5+ Acres / Terreno Rural',
      ],
      submitButton: 'Solicitar Cotización Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación de la propiedad.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! Trax Land Management LLC revisará los detalles de tu terreno y te contactará pronto — o llámanos directo al (941) 451-9113.',
      successReset: 'Enviar otra propiedad',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Terreno',
      customAcreageLabel: 'Tamaño en acres (admite decimales, ej. 1.50)',
      customAcreagePlaceholder: 'Ej. 1.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.25 hasta 100+ acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Densidad de Vegetación y Maleza',
      step3Title: '3. Servicios Adicionales Opcionales',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Desbroce y Limpieza',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el costo exacto hace falta una visita gratuita para revisar densidad vegetal, accesos y condiciones del terreno. Puedes agendarla ahora con Isabelle, nuestra asistente virtual, o en el calendario de abajo.',
      estimateNoteAssistantCta: 'Reservar con Isabelle (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(941) 555-0142',
      addressLabel: 'Dirección o Ciudad',
      addressPlaceholder: 'Venice / Sarasota / Bradenton / North Port',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Proyecto futuro (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección de la propiedad.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'Trax Land Management LLC revisará los detalles de tu propiedad y te contactará de lunes a viernes para coordinar tu visita gratuita.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Densidad',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: 'Trax Land Management LLC',
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña de Cliente',
    },
    footer: {
      contactTitle: 'Contacto y Zona',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Alejandro Torres',
      clientNameFallback: 'Propietario',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(941) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Ciudad',
      propertyAddressPlaceholder: 'Venice / Sarasota / Bradenton, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Área / Alcance',
      acreagePlaceholder: 'Ej. 1 Acre Desbroce Forestal y Entrada',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Desbroce Forestal',
          line: '• Desbroce forestal ecológico de maleza densa, palmetos, árboles pequeños y tocones en mantillo orgánico.',
        },
        {
          label: 'Limpieza de Terreno',
          line: '• Limpieza selectiva o total de parcelas pequeñas y medianas dejando un espacio limpio y accesible.',
        },
        {
          label: 'Tormentas',
          line: '• Preparación preventiva antes de tormentas y limpieza posterior de ramas caídas y escombros.',
        },
        {
          label: 'Renovar Entrada',
          line: '• Colocación uniforme de concha, grava o asfalto reciclado en entradas desgastadas.',
        },
        {
          label: 'Preservar Árboles',
          line: '• Despeje cuidadoso alrededor de robles y palmas marcados para conservar sombra saludable.',
        },
      ],
      scopePlaceholder:
        'Describe desbroce forestal, limpieza de terrenos, preparación ante tormentas o renovación de entradas...',
      scopeFallback:
        'Desbroce forestal, limpieza selectiva de terrenos y acabado en mantillo orgánico según evaluación en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de desbroce forestal y manejo de terrenos en el suroeste de Florida.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios y Obstáculos Subterráneos:',
          body: 'El cliente señalará líneas de riego, tanques sépticos, pozos, cables ocultos, concreto o cercas antes de iniciar maniobras.',
        },
        {
          title: 'Mantillo y Materiales:',
          body: 'El desbroce forestal transforma la vegetación en mantillo orgánico en el sitio. Los materiales para entradas siguen el alcance anterior.',
        },
        {
          title: 'Permisos y Acceso:',
          body: 'El cliente confirma linderos, acceso para maquinaria y permisos municipales, del condado o HOA cuando apliquen.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación puede ajustarse ante lluvia intensa o viento fuerte. El saldo vence al concluir y revisar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'Trax Land Management LLC · Manatee, Sarasota y Charlotte · (941) 451-9113',
      authorizedContractorLabel: 'Propietario / Operador',
    },
  },
};
