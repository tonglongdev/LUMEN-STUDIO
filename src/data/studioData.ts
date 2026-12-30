export type ProjectCategory =
  | 'All'
  | 'Fashion Editorial'
  | 'Portrait Photography'
  | 'Commercial Campaign'
  | 'Art Direction'
  | 'Personal Project'
  | 'Documentary';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  location: string;
  medium: string;
  shortTag: string;
  note: string;
  extendedNote: string;
  client: string;
  image: string;
  alt: string;
  aspectClass: string;
  gridClass: string;
  cropBleed?: boolean;
  camera: string;
  lens: string;
  stock: string;
  exposure: string;
  edition: string;
  credits: { role: string; name: string }[];
  fallbackTone: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  shortDescription: string;
  timeline: string;
  format: string;
  deliverables: string[];
  approach: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_fashion_portrait_1798640740489.jpg',
  alt: 'Editorial fashion portrait in dramatic afternoon gallery light in Paris',
};

export const PHILOSOPHY_IMAGE = {
  src: '/src/assets/images/philosophy_studio_still_1798640741966.jpg',
  alt: 'Vintage medium-format Hasselblad camera and contact sheets on a limestone studio table',
  caption: 'Fig. 07 — Darkroom proofing, studio archive',
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Fashion Editorial',
  'Portrait Photography',
  'Commercial Campaign',
  'Art Direction',
  'Personal Project',
  'Documentary',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'after-the-light',
    index: '01',
    title: 'After The Light',
    category: 'Fashion Editorial',
    year: '2026',
    location: 'Marseille',
    medium: '120mm Film',
    shortTag: 'Marseille / 120mm Film',
    note: 'Commissioned for Autumn Issue, shot on medium-format Portra 400 in Marseille.',
    extendedNote:
      'Photographed over four quiet late afternoons along limestone courtyards overlooking the Mediterranean. Working exclusively with reflected dusk light and unpressed linen silhouettes, the series studies the brief interval when shadow softens architectural volume into atmosphere.',
    client: 'System Magazine',
    image: '/src/assets/images/work_after_the_light_1798640739476.jpg',
    alt: 'After The Light — Fashion Editorial photographed in Marseille at dusk',
    aspectClass: 'aspect-[3/4]',
    gridClass: 'md:col-span-7',
    camera: 'Hasselblad 500C/M',
    lens: 'Carl Zeiss 80mm f/2.8',
    stock: 'Kodak Portra 400',
    exposure: 'f/4 · 1/125s · ISO 400',
    edition: 'Archival pigment print · Edition of 7',
    credits: [
      { role: 'Styling', name: 'Claire Beaumont' },
      { role: 'Hair & Makeup', name: 'Nadia Laurent' },
      { role: 'Lab Processing', name: 'Carmencita Film Lab' },
    ],
    fallbackTone: 'from-[#3B2E28] via-[#5A4236] to-[#1E1A18]',
  },
  {
    id: 'silent-movement',
    index: '02',
    title: 'Silent Movement',
    category: 'Portrait Photography',
    year: '2025',
    location: 'Brussels',
    medium: 'Silver Gelatin',
    shortTag: 'Brussels / Silver Gelatin',
    note: 'Silver-gelatin movement studies with contemporary choreographers in Brussels.',
    extendedNote:
      'An extended study inside a former industrial rehearsal hall illuminated solely by north-facing clerestory windows. Slow shutter exposures register the breath and momentum of silk fabric while anchoring the dancer’s posture inside raw poured concrete.',
    client: 'Théâtre National Wallonie-Bruxelles',
    image: '/src/assets/images/work_silent_movement_1798640740199.jpg',
    alt: 'Silent Movement — Black and white portrait photography of contemporary dancer',
    aspectClass: 'aspect-[4/3]',
    gridClass: 'md:col-span-4 md:col-start-9 md:pt-section',
    camera: 'Leica M6 TTL',
    lens: 'Summilux 35mm f/1.4',
    stock: 'Ilford HP5 Plus 400',
    exposure: 'f/2.8 · 1/60s · ISO 800',
    edition: 'Hand-printed fiber silver gelatin · Edition of 5',
    credits: [
      { role: 'Choreography', name: 'Bram Vermeer' },
      { role: 'Darkroom Printing', name: 'Atelier Lumière Paris' },
      { role: 'Curation', name: 'Hélène Marchand' },
    ],
    fallbackTone: 'from-[#2A2A28] via-[#1B1B19] to-[#0D0D0C]',
  },
  {
    id: 'raw-material',
    index: '03',
    title: 'Raw Material',
    category: 'Commercial Campaign',
    year: '2025',
    location: 'Milan',
    medium: 'Maison Verre',
    shortTag: 'Milan / Maison Verre',
    note: 'Global outerwear and architectural stone still-life campaign for Maison Verre.',
    extendedNote:
      'Conceived as a tactile dialogue between mineral weight and woven fiber. Heavyweight oatmeal wool garments were draped across raw honed travertine plinths beside cleft basalt columns, allowing directional Milanese daylight to reveal weave, grain, and porosity.',
    client: 'Maison Verre',
    image: '/src/assets/images/work_raw_material_1798640739638.jpg',
    alt: 'Raw Material — Minimalist outerwear still life on travertine blocks in Milan',
    aspectClass: 'aspect-[3/4]',
    gridClass: 'md:col-span-5 md:col-start-2',
    camera: 'Mamiya RZ67 Pro II',
    lens: 'Sekor Z 110mm f/2.8',
    stock: 'Kodak Portra 160',
    exposure: 'f/8 · 1/125s · ISO 160',
    edition: 'Campaign key visual · Print monograph',
    credits: [
      { role: 'Set Architecture', name: 'Studio Bellini' },
      { role: 'Art Direction', name: 'Lumen Studio' },
      { role: 'Production', name: 'Solare Milano' },
    ],
    fallbackTone: 'from-[#524C44] via-[#3A352F] to-[#1D1B18]',
  },
  {
    id: 'between-worlds',
    index: '04',
    title: 'Between Worlds',
    category: 'Art Direction',
    year: '2025',
    location: 'Camargue',
    medium: '65mm Panorama',
    shortTag: 'Camargue / 65mm Panorama',
    note: 'Full visual direction and coastal location scouting across southern Camargue.',
    extendedNote:
      'Directed across the shallow lagoons and salt flats of the Rhône delta at first frost. The wide panoramic frame suspends a solitary figure between mirror-still water and overcast sky, reducing narrative to horizon, scale, and pale reflection.',
    client: 'Fondation Luma Monograph',
    image: '/src/assets/images/work_between_worlds_1798640740548.jpg',
    alt: 'Between Worlds — Wide coastal salt flat panorama in southern Camargue',
    aspectClass: 'aspect-[16/9]',
    gridClass: 'md:col-span-6 md:col-start-7 md:pt-section-sm',
    cropBleed: true,
    camera: 'Hasselblad XPan II',
    lens: '45mm f/4',
    stock: 'Kodak Portra 800',
    exposure: 'f/5.6 · 1/250s · ISO 800',
    edition: 'Panoramic archival print · Edition of 9',
    credits: [
      { role: 'Location Scouting', name: 'Théo Garnier' },
      { role: 'Color Grading', name: 'Sofía Morales' },
      { role: 'Editorial Design', name: 'Atelier Nord' },
    ],
    fallbackTone: 'from-[#4A4945] via-[#323331] to-[#1C1C1A]',
  },
  {
    id: 'nocturne',
    index: '05',
    title: 'Nocturne',
    category: 'Personal Project',
    year: '2024',
    location: 'Paris',
    medium: 'Monograph',
    shortTag: 'Paris / Monograph',
    note: 'After-hours architectural quietude across Paris, exhibited at Galerie du Jour.',
    extendedNote:
      'Exposed between midnight and four in the morning across quiet arrondissements during winter rain. Long tripod exposures transform sodium vapor reflections and shuttered storefronts into calm nocturnal studies of urban solitude.',
    client: 'Galerie du Jour',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDcZReWNDPnm9D08ai4443T8SqVZSmkGcZxCw9kPlG3OWzYyappzzKe8FDZA3olEYIM_NNHZvbCVpyg4d4TC00N-Rywerw-dAxAG5iwjLZtnoUf7cJBH84rthbEa7TkXMIYOA8KLRL1fm-1lyqFBnCT_eSowWByhCPnkGLXtXs_WwDcZI55IBwX1WbztOTzr_6Y-e6f5rPPe_l1rVIloZyvfqNVsylDTlS4Vhajb0UOmzINPhaheg',
    alt: 'Nocturne — After-hours architectural photography across Paris',
    aspectClass: 'aspect-[3/4]',
    gridClass: 'md:col-span-4 md:col-start-1',
    camera: 'Sinar F2 4×5',
    lens: 'Schneider 150mm f/5.6',
    stock: 'Cinestill 800T',
    exposure: 'f/11 · 4s · ISO 800',
    edition: 'Hardcover monograph (128 pp.) & Exhibition prints',
    credits: [
      { role: 'Essay', name: 'Marc Delacroix' },
      { role: 'Bookbinding', name: 'Imprimerie Escourbiac' },
      { role: 'Framing', name: 'Maison Lebrun' },
    ],
    fallbackTone: 'from-[#1F2329] via-[#17191E] to-[#0D0E10]',
  },
  {
    id: 'human-nature',
    index: '06',
    title: 'Human Nature',
    category: 'Documentary',
    year: '2024',
    location: 'Kyoto',
    medium: 'Archival Series',
    shortTag: 'Kyoto / Archival Series',
    note: 'Intimate portraits of rural ceramicists and weavers in northern Kyoto.',
    extendedNote:
      'Commissioned for an archival print issue documenting generational craft workshops north of Kyoto. Shot unhurriedly over three weeks beside wood-fired kilns and indigo vats, focusing on weathered hands, daylight dust, and quiet domestic routine.',
    client: 'Apartamento',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAiWGKBMAA_pBPMRBJerbYRed_5YgtQLxsCpEQAm-XnThaM-mYMpDBWOu-E5AyCHO9VozZ5U3xOjF8gBHXoAWiR7YyWb_Klx6XuJiFIq0IeF3Il-gMCbPhWB9Nva1Jx0wSssyLEByGQLBG8EBRkN3FbstIDtD_bcSaIo-3n1_C6ALizh4xlVqgi9JU41s1zzeWuJTZci4oh4a5SKsnmNGZ9ntZNxO7GrOXa68_TJRfYrP3uQ_nTqKPieMk',
    alt: 'Human Nature — Documentary portrait series of ceramicists in Kyoto',
    aspectClass: 'aspect-[4/3]',
    gridClass: 'md:col-span-7 md:col-start-6 md:pt-section-sm',
    camera: 'Pentax 67II',
    lens: 'SMC 105mm f/2.4',
    stock: 'Kodak Tri-X 400',
    exposure: 'f/2.8 · 1/125s · ISO 400',
    edition: 'Archival baryta print · Edition of 10',
    credits: [
      { role: 'Field Producer', name: 'Haruki Sato' },
      { role: 'Translation', name: 'Aoi Takahashi' },
      { role: 'Publication', name: 'Apartamento Issue 34' },
    ],
    fallbackTone: 'from-[#3D3730] via-[#2C2722] to-[#171513]',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Fashion & Editorial Photography',
    shortDescription:
      'Cover stories, seasonal lookbooks, and long-form fashion essays for print and digital monographs.',
    timeline: '2–5 weeks',
    format: '120mm, 4×5 Large Format & Medium-Format Digital',
    deliverables: [
      'Creative treatment & lighting references',
      'Analog film capture & darkroom proofing',
      'Color-graded print-ready master scans',
      'Editorial sequence & layout consultation',
    ],
    approach:
      'We approach seasonal fashion stories with the cadence of print publishing—favoring natural daylight, unhurried casting, and restrained retouching so texture and silhouette endure beyond the newsstand cycle.',
  },
  {
    index: '02',
    title: 'Commercial Campaigns',
    shortDescription:
      'Global brand campaigns, architectural still-life, and tactile product narratives with enduring craft.',
    timeline: '4–8 weeks',
    format: 'Full-Service Production · Paris / Milan / On Location',
    deliverables: [
      'Campaign concept, casting & set architecture',
      'Stills capture across studio & location units',
      'Global usage licensing & archive handoff',
      'Pre-press proofing for out-of-home & print',
    ],
    approach:
      'Every commercial commission balances brand clarity with quiet authorship. From stone sourcing to final paper proof, we assemble compact senior crews to protect the integrity of every frame.',
  },
  {
    index: '03',
    title: 'Creative Direction',
    shortDescription:
      'End-to-end visual identity, set design, location scouting, and exhibition curation.',
    timeline: '6–12 weeks',
    format: 'Retainer or Project-Based Direction',
    deliverables: [
      'Visual world & art direction monograph',
      'Architectural set & prop design supervision',
      'International scouting & production scheduling',
      'Exhibition sequencing, framing & print supervision',
    ],
    approach:
      'Working directly with founders, editors, and cultural institutions, we shape cohesive visual languages across photography, printed matter, spatial installations, and digital showcases.',
  },
];

export const SELECTED_CLIENTS = [
  'Apartamento',
  'System Magazine',
  'Maison Verre',
  'Galerie du Jour',
  'M Le Monde',
  'Fondation Luma',
];
