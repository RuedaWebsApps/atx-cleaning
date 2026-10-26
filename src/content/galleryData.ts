export type GalleryCategory = 'kitchenBath' | 'rooms' | 'appliances';

export interface GalleryPhoto {
  id: string;
  index: number;
  src: string;
  webp: string;
  category: GalleryCategory;
  status: 'completed' | 'before';
  titleEn: string;
  titleEs: string;
  tagEn: string;
  tagEs: string;
}

export interface BeforeAfterPair {
  id: string;
  titleEn: string;
  titleEs: string;
  descEn: string;
  descEs: string;
  beforePhoto: GalleryPhoto;
  afterPhoto: GalleryPhoto;
}

const rawPhotos: Omit<GalleryPhoto, 'src' | 'webp'>[] = [
  {
    id: 'work-01',
    index: 1,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Spotless White Kitchen & Quartz Island',
    titleEs: 'Cocina Blanca Impecable e Isla de Cuarzo',
    tagEn: 'Residential Deep Clean',
    tagEs: 'Limpieza Profunda Residencial'
  },
  {
    id: 'work-02',
    index: 2,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'Kitchen Floor Before Deep Cleaning',
    titleEs: 'Piso de Cocina Antes de Limpieza Profunda',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-03',
    index: 3,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Gleaming Terracotta Tile Kitchen',
    titleEs: 'Piso de Terracota Reluciente en Cocina',
    tagEn: 'Floor Restoration',
    tagEs: 'Restauración de Pisos'
  },
  {
    id: 'work-04',
    index: 4,
    category: 'rooms',
    status: 'before',
    titleEn: 'Living Area Before Move-Out Clean',
    titleEs: 'Sala Antes de Limpieza de Mudanza',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-05',
    index: 5,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'Property Kitchen Prior to Turnover Service',
    titleEs: 'Cocina Antes del Servicio de Limpieza',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-06',
    index: 6,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'White Kitchen Prior to Full Detailing',
    titleEs: 'Cocina Blanca Antes del Detallado Completo',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-07',
    index: 7,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'Shower Base Prior to Stain Removal',
    titleEs: 'Base de Ducha Antes de Desmanchado',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-08',
    index: 8,
    category: 'appliances',
    status: 'completed',
    titleEn: 'Sanitized Dishwasher Racks & Interior',
    titleEs: 'Interior y Rejillas de Lavavajillas Desinfectados',
    tagEn: 'Appliance Detailing',
    tagEs: 'Detallado de Electrodomésticos'
  },
  {
    id: 'work-09',
    index: 9,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Polished Dark Hardwood Living Room',
    titleEs: 'Sala con Piso de Madera Oscura Pulido',
    tagEn: 'Move-In Ready',
    tagEs: 'Listo para Habitar'
  },
  {
    id: 'work-10',
    index: 10,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Airbnb Master Suite Presentation',
    titleEs: 'Presentación de Habitación Principal Airbnb',
    tagEn: 'Airbnb Turnover',
    tagEs: 'Limpieza Airbnb'
  },
  {
    id: 'work-11',
    index: 11,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Modern White Kitchen & Breakfast Counter',
    titleEs: 'Cocina Moderna Blanca y Barra Desayunadora',
    tagEn: 'Kitchen Care',
    tagEs: 'Cuidado de Cocina'
  },
  {
    id: 'work-12',
    index: 12,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'Tub Basin Before Heavy Scrubbing',
    titleEs: 'Tina Antes de Limpieza Intensiva',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-13',
    index: 13,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Restored Pure White Shower Pan',
    titleEs: 'Base de Ducha Blanca Totalmente Restaurada',
    tagEn: 'Bathroom Restoration',
    tagEs: 'Restauración de Baño'
  },
  {
    id: 'work-14',
    index: 14,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Spacious Open-Concept Kitchen Island',
    titleEs: 'Amplia Isla de Cocina de Concepto Abierto',
    tagEn: 'Residential Cleaning',
    tagEs: 'Limpieza Residencial'
  },
  {
    id: 'work-15',
    index: 15,
    category: 'appliances',
    status: 'before',
    titleEn: 'Oven Interior Prior to Degreasing',
    titleEs: 'Interior de Horno Antes de Desengrase',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-16',
    index: 16,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Natural Wood Cabinetry & Gleaming Hardwood',
    titleEs: 'Gabinetes de Madera Natural y Piso Reluciente',
    tagEn: 'Luxury Home Care',
    tagEs: 'Cuidado Residencial'
  },
  {
    id: 'work-17',
    index: 17,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Streak-Free Glass Shower Enclosure',
    titleEs: 'Cancel de Vidrio de Ducha sin Manchas',
    tagEn: 'Bathroom Detailing',
    tagEs: 'Detallado de Baño'
  },
  {
    id: 'work-18',
    index: 18,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Crystal-Clear Walk-In Shower Doors',
    titleEs: 'Puertas de Vidrio de Ducha Cristalina',
    tagEn: 'Glass Polishing',
    tagEs: 'Pulido de Cristales'
  },
  {
    id: 'work-19',
    index: 19,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'Tiled Walk-In Shower Prior to Descaling',
    titleEs: 'Ducha de Azulejo Antes de Desincrustación',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-20',
    index: 20,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'Vanity Sink Prior to Deep Sanitization',
    titleEs: 'Lavabo Antes de Desinfección Profunda',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-21',
    index: 21,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Sparkling Porcelain Sink & Brushed Faucet',
    titleEs: 'Lavabo de Porcelana y Grifería Reluciente',
    tagEn: 'Sanitized Finish',
    tagEs: 'Acabado Desinfectado'
  },
  {
    id: 'work-22',
    index: 22,
    category: 'appliances',
    status: 'before',
    titleEn: 'Refrigerator Shelving Before Deep Clean',
    titleEs: 'Repisas de Refrigerador Antes de Limpieza',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-23',
    index: 23,
    category: 'appliances',
    status: 'completed',
    titleEn: 'Crystal-Clear Refrigerator Interior & Drawers',
    titleEs: 'Interior y Cajones de Refrigerador Impecables',
    tagEn: 'Appliance Sanitization',
    tagEs: 'Desinfección de Electrodomésticos'
  },
  {
    id: 'work-24',
    index: 24,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Marble Wall & Mosaic Shower Pan',
    titleEs: 'Pared de Mármol y Piso Mosaico de Ducha',
    tagEn: 'Tile & Grout Care',
    tagEs: 'Cuidado de Azulejos'
  },
  {
    id: 'work-25',
    index: 25,
    category: 'appliances',
    status: 'completed',
    titleEn: 'Dust-Free AC Return Air Grille',
    titleEs: 'Rejilla de Aire Acondicionado Libre de Polvo',
    tagEn: 'Vent Detailing',
    tagEs: 'Limpieza de Ductos y Rejillas'
  },
  {
    id: 'work-26',
    index: 26,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Luxury Veined Marble Walk-In Shower',
    titleEs: 'Ducha de Mármol Veteado Impecable',
    tagEn: 'Bathroom Care',
    tagEs: 'Cuidado de Baños'
  },
  {
    id: 'work-27',
    index: 27,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Styled Guest Suite & Patterned Area Rug',
    titleEs: 'Habitación de Huéspedes Lista y Alfombra Impecable',
    tagEn: 'Airbnb Ready',
    tagEs: 'Listo para Huéspedes'
  },
  {
    id: 'work-28',
    index: 28,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Warm Hardwood Bedroom & Crisp Linens',
    titleEs: 'Recámara con Piso de Madera y Cama Tendida',
    tagEn: 'Residential Care',
    tagEs: 'Limpieza Residencial'
  },
  {
    id: 'work-29',
    index: 29,
    category: 'appliances',
    status: 'before',
    titleEn: 'Return Vent Prior to Detail Vacuuming',
    titleEs: 'Rejilla de Retorno Antes de Aspirado Detallado',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-30',
    index: 30,
    category: 'appliances',
    status: 'before',
    titleEn: 'Window Blinds Prior to Microfiber Dusting',
    titleEs: 'Persianas Antes de Limpieza con Microfibra',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-31',
    index: 31,
    category: 'appliances',
    status: 'before',
    titleEn: 'Ventilation Grille Prior to Deep Washing',
    titleEs: 'Rejilla de Ventilación Antes de Lavado Profundo',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-32',
    index: 32,
    category: 'kitchenBath',
    status: 'before',
    titleEn: 'Toilet Bowl Prior to Heavy Descaling',
    titleEs: 'Sanitario Antes de Desincrustación Profunda',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-33',
    index: 33,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Turnkey Move-Out Room & Wood Flooring',
    titleEs: 'Habitación Lista para Entrega de Mudanza',
    tagEn: 'Move In / Move Out',
    tagEs: 'Limpieza de Mudanza'
  },
  {
    id: 'work-34',
    index: 34,
    category: 'appliances',
    status: 'before',
    titleEn: 'Baked-On Grease Before Oven Restoration',
    titleEs: 'Grasa Adherida Antes de Restauración de Horno',
    tagEn: 'Before Cleaning',
    tagEs: 'Antes de Limpiar'
  },
  {
    id: 'work-35',
    index: 35,
    category: 'appliances',
    status: 'completed',
    titleEn: 'Precision Baseboard & Carpet Edge Detailing',
    titleEs: 'Detallado de Molduras y Bordes de Alfombra',
    tagEn: 'Deep Clean Detail',
    tagEs: 'Detalle Profundo'
  },
  {
    id: 'work-36',
    index: 36,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Master Bath Glass Enclosure & Garden Tub',
    titleEs: 'Baño Principal con Cancel de Vidrio y Tina',
    tagEn: 'Bathroom Polish',
    tagEs: 'Brillo en Baños'
  },
  {
    id: 'work-37',
    index: 37,
    category: 'appliances',
    status: 'completed',
    titleEn: 'Mirror-Finish Oven Door & Chrome Racks',
    titleEs: 'Puerta de Horno Espejo y Parrillas Cromadas',
    tagEn: 'Oven Restoration',
    tagEs: 'Restauración de Horno'
  },
  {
    id: 'work-38',
    index: 38,
    category: 'appliances',
    status: 'completed',
    titleEn: 'Deep-Degreased Oven Cavity & Racks',
    titleEs: 'Interior de Horno Libre de Grasa',
    tagEn: 'Appliance Deep Clean',
    tagEs: 'Limpieza de Electrodomésticos'
  },
  {
    id: 'work-39',
    index: 39,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Polished Ceramic Tile Living Room & Stone Fireplace',
    titleEs: 'Sala con Piso Cerámico Brillante y Chimenea',
    tagEn: 'Full Room Restoration',
    tagEs: 'Restauración Completa'
  },
  {
    id: 'work-40',
    index: 40,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Hospital-Grade Sanitized Porcelain Toilet',
    titleEs: 'Sanitario de Porcelana Desinfectado y Brillante',
    tagEn: 'Deep Sanitization',
    tagEs: 'Desinfección Profunda'
  },
  {
    id: 'work-41',
    index: 41,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Luminous Open-Plan Kitchen & Dining Space',
    titleEs: 'Cocina Abierta Iluminada y Comedor Impecable',
    tagEn: 'Residential Showcase',
    tagEs: 'Hogar Impecable'
  },
  {
    id: 'work-42',
    index: 42,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Blue Onyx Marble Bathtub & Shower Walls',
    titleEs: 'Tina y Paredes de Mármol Azul Relucientes',
    tagEn: 'Luxury Bathroom',
    tagEs: 'Baño de Lujo'
  },
  {
    id: 'work-43',
    index: 43,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Spotless Ceramic Tile Hallway & Stone Bar',
    titleEs: 'Pasillo Cerámico y Barra de Piedra Impecables',
    tagEn: 'Move-In Ready',
    tagEs: 'Listo para Mudanza'
  },
  {
    id: 'work-44',
    index: 44,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Expansive Commercial & Open-Concept Flooring',
    titleEs: 'Piso Amplio de Concepto Abierto Reluciente',
    tagEn: 'Commercial & Residential',
    tagEs: 'Comercial y Residencial'
  },
  {
    id: 'work-45',
    index: 45,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Artisan Butcher-Block & Hexagonal Tile Kitchen',
    titleEs: 'Cocina con Barra de Madera y Piso Hexagonal',
    tagEn: 'Kitchen Detailing',
    tagEs: 'Detallado de Cocina'
  },
  {
    id: 'work-46',
    index: 46,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Modern White Vanity & Marble Walk-In Shower',
    titleEs: 'Tocador Blanco Moderno y Ducha de Mármol',
    tagEn: 'Bathroom Perfection',
    tagEs: 'Perfección en Baños'
  },
  {
    id: 'work-47',
    index: 47,
    category: 'appliances',
    status: 'completed',
    titleEn: 'Hand-Dusted Wood Blade Ceiling Fan',
    titleEs: 'Ventilador de Techo Limpio y Libre de Polvo',
    tagEn: 'High-Reach Dusting',
    tagEs: 'Limpieza de Alturas'
  },
  {
    id: 'work-48',
    index: 48,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Contemporary Kitchen & Stainless Steel Suite',
    titleEs: 'Cocina Contemporánea y Acero Inoxidable Pulido',
    tagEn: 'Apartment Turnover',
    tagEs: 'Entrega de Departamento'
  },
  {
    id: 'work-49',
    index: 49,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Fresh Apartment Corridor & Hardwood Floors',
    titleEs: 'Pasillo y Piso Laminado de Departamento Impecable',
    tagEn: 'Move-Out Cleaning',
    tagEs: 'Limpieza por Mudanza'
  },
  {
    id: 'work-50',
    index: 50,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Deep-Scrubbed Oval Garden Soaking Tub',
    titleEs: 'Tina Ovalada Lavada y Desinfectada a Profundidad',
    tagEn: 'Tub Restoration',
    tagEs: 'Restauración de Tina'
  },
  {
    id: 'work-51',
    index: 51,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Pristine Guest Bathroom & Tub Surround',
    titleEs: 'Baño Completo Impecable y Listo para Uso',
    tagEn: 'Full Bath Clean',
    tagEs: 'Limpieza de Baño'
  },
  {
    id: 'work-52',
    index: 52,
    category: 'rooms',
    status: 'completed',
    titleEn: 'Freshly Vacuumed Plush Bedroom Carpet',
    titleEs: 'Alfombra de Recámara Recién Aspirada con Líneas',
    tagEn: 'Carpet Care',
    tagEs: 'Cuidado de Alfombras'
  },
  {
    id: 'work-53',
    index: 53,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Slate Tile Bathroom & Glass Walk-In Shower',
    titleEs: 'Baño con Piso Tipo Pizarra y Ducha de Cristal',
    tagEn: 'Residential Bath',
    tagEs: 'Baño Residencial'
  },
  {
    id: 'work-54',
    index: 54,
    category: 'kitchenBath',
    status: 'completed',
    titleEn: 'Sage Green Cabinetry & Polished Saltillo Tile',
    titleEs: 'Cocina Verde Salvia y Piso Saltillo Brillante',
    tagEn: 'Signature Clean',
    tagEs: 'Acabado Estrella'
  }
];

export const galleryPhotos: GalleryPhoto[] = rawPhotos.map((p) => {
  const num = String(p.index).padStart(2, '0');
  return {
    ...p,
    src: `/images/gallery/work-${num}.jpg`,
    webp: `/images/gallery/work-${num}.webp`
  };
});

const getByIndex = (idx: number): GalleryPhoto =>
  galleryPhotos.find((p) => p.index === idx) || galleryPhotos[0];

export const beforeAfterPairs: BeforeAfterPair[] = [
  {
    id: 'pair-kitchen-white',
    titleEn: 'Full Kitchen Transformation',
    titleEs: 'Transformación Total de Cocina',
    descEn: 'From post-move clutter and floor debris to a gleaming, move-in ready white kitchen.',
    descEs: 'De desorden y residuos en el piso a una cocina blanca impecable lista para habitar.',
    beforePhoto: getByIndex(6),
    afterPhoto: getByIndex(1)
  },
  {
    id: 'pair-oven-1',
    titleEn: 'Heavy-Duty Oven Restoration',
    titleEs: 'Restauración Profunda de Horno',
    descEn: 'Baked-on carbon and grease completely removed from the glass door and interior.',
    descEs: 'Grasa quemada y cochambre eliminados por completo del cristal y el interior.',
    beforePhoto: getByIndex(34),
    afterPhoto: getByIndex(37)
  },
  {
    id: 'pair-sink',
    titleEn: 'Porcelain Sink Descaling & Polish',
    titleEs: 'Desmanchado y Brillo de Lavabo',
    descEn: 'Stubborn rust and hard-water buildup restored to a bright, sanitized finish.',
    descEs: 'Manchas difíciles y sarro eliminados para devolver el blanco original a la porcelana.',
    beforePhoto: getByIndex(20),
    afterPhoto: getByIndex(21)
  },
  {
    id: 'pair-shower-pan',
    titleEn: 'Shower Base Deep Scrubbing',
    titleEs: 'Restauración de Base de Ducha',
    descEn: 'Deep-set soap scum and discoloration lifted to reveal a spotless white shower floor.',
    descEs: 'Eliminación profunda de residuos de jabón y manchas en el piso de la regadera.',
    beforePhoto: getByIndex(7),
    afterPhoto: getByIndex(13)
  },
  {
    id: 'pair-fridge',
    titleEn: 'Refrigerator Interior Sanitization',
    titleEs: 'Desinfección Interior de Refrigerador',
    descEn: 'Every shelf, drawer, and seal removed, washed, and sanitized to look brand new.',
    descEs: 'Cada repisa, cajón y sello lavado y desinfectado para lucir como nuevo.',
    beforePhoto: getByIndex(22),
    afterPhoto: getByIndex(23)
  },
  {
    id: 'pair-terracotta',
    titleEn: 'Terracotta Kitchen Floor Recovery',
    titleEs: 'Recuperación de Piso de Terracota',
    descEn: 'Cleared, swept, and deep-mopped terracotta tiles brought back to a warm shine.',
    descEs: 'Despeje, barrido y trapeado profundo para devolver el brillo cálido al piso.',
    beforePhoto: getByIndex(2),
    afterPhoto: getByIndex(3)
  },
  {
    id: 'pair-toilet',
    titleEn: 'Complete Restroom Sanitization',
    titleEs: 'Desinfección Total de Sanitario',
    descEn: 'Heavy mineral scale and stains completely eradicated with professional treatment.',
    descEs: 'Sarro acumulado y manchas eliminadas por completo con tratamiento profesional.',
    beforePhoto: getByIndex(32),
    afterPhoto: getByIndex(40)
  },
  {
    id: 'pair-vent',
    titleEn: 'HVAC Air Return Vent Detailing',
    titleEs: 'Detallado de Rejilla de Aire Acondicionado',
    descEn: 'Thick dust buildup removed for cleaner indoor air quality and crisp presentation.',
    descEs: 'Eliminación de polvo acumulado para mejorar la calidad del aire y la estética.',
    beforePhoto: getByIndex(29),
    afterPhoto: getByIndex(25)
  },
  {
    id: 'pair-living',
    titleEn: 'Living Space Move-Out Recovery',
    titleEs: 'Recuperación de Sala Principal',
    descEn: 'Cleared and polished floor-to-ceiling so the entire room shines.',
    descEs: 'Espacio despejado y pisos pulidos de extremo a extremo.',
    beforePhoto: getByIndex(4),
    afterPhoto: getByIndex(39)
  }
];
