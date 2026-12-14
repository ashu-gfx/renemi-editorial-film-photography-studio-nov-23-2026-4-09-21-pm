export interface MediaItem {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  src: string;
  aspect: '3:4' | '4:3' | '16:9';
  exif: {
    camera: string;
    lens: string;
    iso: string;
    shutter: string;
    aperture: string;
  };
  fallbackGradient: string;
}

export const VIEWFINDER_HERO_SRC =
  '/src/assets/images/viewfinder_couple_editorial_1795430206127.jpg';

export const FOOTER_HORIZON_SRC =
  '/src/assets/images/footer_dusk_horizon_1795430208441.jpg';

export const MEDIA_CATALOG: MediaItem[] = [
  {
    id: 'track-sprinter',
    title: 'Zero Seconds From Set',
    client: 'Apex Athletics',
    category: 'Sports Motion',
    year: '2026',
    src: '/src/assets/images/track_sprinter_blocks_1795430205777.jpg',
    aspect: '3:4',
    exif: {
      camera: 'Leica SL3',
      lens: '50mm APO f/2',
      iso: '800',
      shutter: '1/2000',
      aperture: 'F2.0',
    },
    fallbackGradient: 'linear-gradient(145deg, #0b131d 0%, #050505 100%)',
  },
  {
    id: 'snowboard-ridge',
    title: 'Alpenglow Crest',
    client: 'Nordic Alpine Collective',
    category: 'Expedition Film',
    year: '2026',
    src: '/src/assets/images/snowboard_alpine_ridge_1795430206014.jpg',
    aspect: '4:3',
    exif: {
      camera: 'RED V-Raptor',
      lens: '35mm T1.5',
      iso: '400',
      shutter: '1/1600',
      aperture: 'F2.8',
    },
    fallbackGradient: 'linear-gradient(145deg, #1b2230 0%, #08080a 100%)',
  },
  {
    id: 'basketball-arena',
    title: 'Suspended Under Chalk',
    client: 'Metro League Finals',
    category: 'Editorial Sports',
    year: '2025',
    src: '/src/assets/images/basketball_dunk_arena_1795430205393.jpg',
    aspect: '3:4',
    exif: {
      camera: 'Sony A1 II',
      lens: '85mm GM f/1.4',
      iso: '1600',
      shutter: '1/1250',
      aperture: 'F1.8',
    },
    fallbackGradient: 'linear-gradient(145deg, #161820 0%, #040404 100%)',
  },
  {
    id: 'tunnel-light-trails',
    title: 'Velocity Through Concrete',
    client: 'Stuttgart Motorsport',
    category: 'Automotive',
    year: '2026',
    src: '/src/assets/images/tunnel_light_trails_1795430205815.jpg',
    aspect: '4:3',
    exif: {
      camera: 'Hasselblad X2D',
      lens: '28mm P f/4',
      iso: '100',
      shutter: '1.3s',
      aperture: 'F8.0',
    },
    fallbackGradient: 'linear-gradient(145deg, #210c0c 0%, #050505 100%)',
  },
  {
    id: 'surfer-barrel',
    title: 'Inside The Obsidian Wall',
    client: 'Pacific Reef Journal',
    category: 'Water Housing',
    year: '2025',
    src: '/src/assets/images/surfer_dark_barrel_1795430206147.jpg',
    aspect: '3:4',
    exif: {
      camera: 'Canon R1',
      lens: '15-35mm f/2.8',
      iso: '640',
      shutter: '1/2000',
      aperture: 'F4.0',
    },
    fallbackGradient: 'linear-gradient(145deg, #092026 0%, #040608 100%)',
  },
  {
    id: 'helicopter-coast',
    title: 'Basalt Swell Aerial',
    client: 'North Atlantic Doc',
    category: 'Aerial Cinema',
    year: '2026',
    src: '/src/assets/images/helicopter_aerial_coast_1795430204636.jpg',
    aspect: '4:3',
    exif: {
      camera: 'ARRI Alexa 35',
      lens: '24mm Master Anamorphic',
      iso: '800',
      shutter: '1/500',
      aperture: 'F2.8',
    },
    fallbackGradient: 'linear-gradient(145deg, #141c24 0%, #050507 100%)',
  },
  {
    id: 'fashion-motion',
    title: 'Monolith Silhouette',
    client: 'Atelier Vesper',
    category: 'Fashion Direction',
    year: '2026',
    src: '/src/assets/images/editorial_fashion_motion_1795430205777.jpg',
    aspect: '3:4',
    exif: {
      camera: 'Phase One XF',
      lens: '80mm LS f/2.8',
      iso: '200',
      shutter: '1/15',
      aperture: 'F4.0',
    },
    fallbackGradient: 'linear-gradient(145deg, #1b1b1d 0%, #050505 100%)',
  },
  {
    id: 'cyclist-velodrome',
    title: 'Banked Timber Cadence',
    client: 'Tour Track Series',
    category: 'Panning Study',
    year: '2025',
    src: '/src/assets/images/cyclist_velodrome_blur_1795430205705.jpg',
    aspect: '4:3',
    exif: {
      camera: 'Leica M11',
      lens: '35mm Summilux f/1.4',
      iso: '400',
      shutter: '1/40',
      aperture: 'F5.6',
    },
    fallbackGradient: 'linear-gradient(145deg, #241910 0%, #070605 100%)',
  },
  {
    id: 'viewfinder-arcade',
    title: 'Stillness Under Concrete',
    client: 'Renemi Monograph',
    category: 'Portrait & Film',
    year: '2026',
    src: VIEWFINDER_HERO_SRC,
    aspect: '16:9',
    exif: {
      camera: 'Leica M11-P',
      lens: '35mm Summicron',
      iso: '100',
      shutter: '1/100',
      aperture: 'F2.8',
    },
    fallbackGradient: 'linear-gradient(145deg, #241b12 0%, #070605 100%)',
  },
  {
    id: 'footer-horizon',
    title: 'Last Ember Over Crater',
    client: 'Volcanic Silence Series',
    category: 'Landscape Study',
    year: '2026',
    src: FOOTER_HORIZON_SRC,
    aspect: '16:9',
    exif: {
      camera: 'Hasselblad 907X',
      lens: '45mm XCD f/4',
      iso: '100',
      shutter: '1/8',
      aperture: 'F5.6',
    },
    fallbackGradient: 'linear-gradient(145deg, #182032 0%, #050507 100%)',
  },
];

// 12 curated items for the 3D spiral hero
export const SPIRAL_CARDS: MediaItem[] = [
  MEDIA_CATALOG[0],
  MEDIA_CATALOG[1],
  MEDIA_CATALOG[2],
  MEDIA_CATALOG[3],
  MEDIA_CATALOG[4],
  MEDIA_CATALOG[5],
  MEDIA_CATALOG[6],
  MEDIA_CATALOG[7],
  MEDIA_CATALOG[8],
  MEDIA_CATALOG[9],
  {
    ...MEDIA_CATALOG[0],
    id: 'spiral-sprint-reprise',
    title: 'Cadence Study II',
  },
  {
    ...MEDIA_CATALOG[4],
    id: 'spiral-wave-reprise',
    title: 'Tidal Crest II',
  },
];
