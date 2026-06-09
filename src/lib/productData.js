// Centralized product data shared across pages
import heroImg from '../assets/HeroBg.png';

export const CATALOG_IMAGES = {
    // hero_trail: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/e97039f5a_generated_image.png',
    hero_trail: heroImg,
    hero_apparel: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/476f4760c_generated_image.png',
    hero_footwear: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/74962a4af_generated_image.png',
    hero_camping: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/bbae3390d_generated_image.png',
    jacket: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/858067040_generated_860876e5.png',
    boots: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/c85e57636_generated_2aade216.png',
    pack: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/ac04a6d8d_generated_cfc701fb.png',
    fabric: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/9de95e652_generated_31f3a49c.png',
    camp: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/5df11b627_generated_40cd77a3.png',
    lake: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/8a99ce5fc_generated_9dc915a7.png',
    forest: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/f8d72f205_generated_a40ec74b.png',
    gear: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/3383f0b67_generated_cb39fa75.png',
};

export const CATEGORIES = {
    alpine: {
        id: 'alpine',
        label: 'Alpine',
        subtitle: 'Summit-grade equipment for the highest peaks',
        coordinates: '19.1080° N, 99.7580° W', // Nevado de Toluca
        heroImage: CATALOG_IMAGES.hero_trail,
    },

    trail: {
        id: 'trail',
        label: 'Trail Running',
        subtitle: 'Ultralight gear engineered for speed on terrain',
        coordinates: '21.2390° N, 99.5550° W', // Cañón del Infiernillo, Sierra Gorda de Querétaro aprox.
        heroImage: CATALOG_IMAGES.hero_footwear,
    },

    camping: {
        id: 'camping',
        label: 'Base Camp',
        subtitle: 'Shelter, warmth and survival essentials',
        coordinates: '21.9243° N, 99.3937° W', // Tamasopo, Huasteca Potosina
        heroImage: CATALOG_IMAGES.hero_camping,
    },

    expedition: {
        id: 'expedition',
        label: 'Expedition',
        subtitle: 'Multi-day systems built for the unknown',
        coordinates: '18.6667° N, 99.5000° W', // Río Subterráneo Chontalcoatlán / El Chonta aprox.
        heroImage: CATALOG_IMAGES.lake,
    },

    apparel: {
        id: 'apparel',
        label: 'Apparel',
        subtitle: 'Technical clothing engineered for performance',
        coordinates: '25.3556° N, 100.6261° W', // Arteaga / Monterreal, Coahuila
        heroImage: CATALOG_IMAGES.hero_apparel,
    },

    accessories: {
        id: 'accessories',
        label: 'Accessories',
        subtitle: 'Precision tools for every elevation',
        coordinates: '22.1070° N, 100.9790° W', // Sierra de Álvarez, SLP
        heroImage: CATALOG_IMAGES.forest,
    },
};

export const ALL_PRODUCTS = [
    {
        id: 'p001',
        name: 'Summit Hardshell Pro',
        category: 'alpine',
        categoryLabel: 'ALPINE // OUTERWEAR',
        price: 489,
        material: 'GORE-TEX PRO 3L',
        weight: '380g',
        tempRating: '-25°C RATED',
        image: CATALOG_IMAGES.jacket,
        images: [CATALOG_IMAGES.jacket, CATALOG_IMAGES.fabric, CATALOG_IMAGES.hero_apparel],
        shortDesc: 'Built for the alpine environment where conditions change without warning. Full 3-layer GORE-TEX Pro construction with helmet-compatible hood.',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }, { name: 'Glacial White', hex: '#E0E7E9' }, { name: 'Copper', hex: '#4A5D50' }],
        specs: [
            { label: 'Shell Material', value: 'GORE-TEX Pro 3-Layer' },
            { label: 'Weight', value: '380g (Size M)' },
            { label: 'Waterproofing', value: '28,000mm H₂O' },
            { label: 'Breathability', value: 'RET < 6' },
            { label: 'Seam Tape', value: 'Fully taped' },
            { label: 'Fit', value: 'Alpine Trim' },
        ],
        tags: ['bestseller'],
        rating: 4.9,
        reviewCount: 142,
    },
    {
        id: 'p002',
        name: 'Ridgeline Trail Boot GTX',
        category: 'trail',
        categoryLabel: 'TRAIL // FOOTWEAR',
        price: 329,
        material: 'VIBRAM MEGAGRIP',
        weight: '680g',
        tempRating: '-15°C RATED',
        image: CATALOG_IMAGES.boots,
        images: [CATALOG_IMAGES.boots, CATALOG_IMAGES.hero_footwear, CATALOG_IMAGES.fabric],
        shortDesc: 'Precision-crafted for aggressive terrain. Vibram Megagrip outsole with Gore-Tex lining for all-weather confidence across scree, mud, and technical rock.',
        sizes: ['39', '40', '41', '42', '43', '44', '45', '46'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }, { name: 'Ochre', hex: '#8B7355' }],
        specs: [
            { label: 'Outsole', value: 'Vibram Megagrip' },
            { label: 'Weight', value: '680g per pair (Size 42)' },
            { label: 'Waterproofing', value: 'Gore-Tex Extended Comfort' },
            { label: 'Upper', value: 'Full-grain leather + mesh' },
            { label: 'Midsole', value: 'EVA Dual-Density' },
            { label: 'Ankle Support', value: 'Mid-cut stabilizer' },
        ],
        tags: ['new'],
        rating: 4.8,
        reviewCount: 89,
    },
    {
        id: 'p003',
        name: 'Expedition Pack 65L',
        category: 'alpine',
        categoryLabel: 'ALPINE // CARRY',
        price: 399,
        material: 'DYNEEMA COMPOSITE',
        weight: '1,240g',
        tempRating: 'ALL-SEASON',
        image: CATALOG_IMAGES.pack,
        images: [CATALOG_IMAGES.pack, CATALOG_IMAGES.camp, CATALOG_IMAGES.lake],
        shortDesc: 'The pack built for the long haul. Dyneema composite fabric at 150D with a fully adjustable torso and load-lifter system engineered across 18 months of field research.',
        sizes: ['S/M', 'M/L'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }, { name: 'Oxidized Copper', hex: '#4A5D50' }],
        specs: [
            { label: 'Volume', value: '65 Liters' },
            { label: 'Weight', value: '1,240g' },
            { label: 'Fabric', value: 'Dyneema Composite 150D' },
            { label: 'Frame', value: 'Dual-density foam + carbon stay' },
            { label: 'Hip Belt', value: 'Contoured anatomic' },
            { label: 'Access', value: 'Top, front panel, side' },
        ],
        tags: [],
        rating: 4.7,
        reviewCount: 203,
    },
    {
        id: 'p004',
        name: 'Merino Base Layer 200',
        category: 'apparel',
        categoryLabel: 'BASE // LAYERING',
        price: 149,
        material: '200GSM MERINO',
        weight: '180g',
        tempRating: '-30°C RATED',
        image: CATALOG_IMAGES.fabric,
        images: [CATALOG_IMAGES.fabric, CATALOG_IMAGES.hero_apparel, CATALOG_IMAGES.jacket],
        shortDesc: '100% Mulesing-free Merino at 200gsm. Naturally thermoregulating, odor-resistant and breathable — the foundational layer for every expedition.',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }, { name: 'Glacial White', hex: '#E0E7E9' }, { name: 'Slate Grey', hex: '#6B7A8D' }],
        specs: [
            { label: 'Material', value: '100% Merino Wool 200gsm' },
            { label: 'Weight', value: '180g (Size M)' },
            { label: 'Origin', value: 'Mulesing-free, New Zealand' },
            { label: 'Odor Resistance', value: 'Natural antibacterial' },
            { label: 'Fit', value: 'Next-to-skin performance' },
            { label: 'Care', value: 'Machine washable' },
        ],
        tags: ['bestseller'],
        rating: 4.9,
        reviewCount: 318,
    },
    {
        id: 'p005',
        name: 'Alpine Shelter 2P',
        category: 'camping',
        categoryLabel: 'CAMP // SHELTER',
        price: 679,
        material: 'SILNYLON 20D',
        weight: '1,450g',
        tempRating: '-20°C RATED',
        image: CATALOG_IMAGES.camp,
        images: [CATALOG_IMAGES.camp, CATALOG_IMAGES.hero_camping, CATALOG_IMAGES.lake],
        shortDesc: 'A two-person, four-season alpine shelter built to withstand 120km/h winds. Geodesic pole architecture, 20D silnylon fly, and sub-1500g total weight.',
        sizes: ['2-Person'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }, { name: 'Flare Orange', hex: '#FF4D00' }],
        specs: [
            { label: 'Capacity', value: '2 Person' },
            { label: 'Weight', value: '1,450g (packed)' },
            { label: 'Fly', value: '20D Silnylon, 4,000mm' },
            { label: 'Floor', value: '40D Silpoly, 10,000mm' },
            { label: 'Poles', value: 'DAC Featherlite NSL' },
            { label: 'Wind Rating', value: '120km/h tested' },
        ],
        tags: ['new'],
        rating: 4.8,
        reviewCount: 67,
    },
    {
        id: 'p006',
        name: 'Traverse Softshell Jacket',
        category: 'apparel',
        categoryLabel: 'ALPINE // SOFTSHELL',
        price: 289,
        material: 'POLARTEC WINDPRO',
        weight: '440g',
        tempRating: '-10°C RATED',
        image: CATALOG_IMAGES.hero_apparel,
        images: [CATALOG_IMAGES.hero_apparel, CATALOG_IMAGES.jacket, CATALOG_IMAGES.fabric],
        shortDesc: 'The softshell for moving fast in variable conditions. Polartec Windpro face with fleece interior — unmatched breathability with wind protection.',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }, { name: 'Oxidized Copper', hex: '#4A5D50' }],
        specs: [
            { label: 'Shell', value: 'Polartec Windpro 4-way stretch' },
            { label: 'Weight', value: '440g (Size M)' },
            { label: 'Wind Resistance', value: 'DWR + windblock membrane' },
            { label: 'Pockets', value: '4 zip (2 chest, 2 hip)' },
            { label: 'Hem', value: 'Adjustable drawcord' },
            { label: 'Fit', value: 'Active cut' },
        ],
        tags: [],
        rating: 4.6,
        reviewCount: 94,
    },
    {
        id: 'p007',
        name: 'Summit Belay Gloves',
        category: 'accessories',
        categoryLabel: 'ACCESSORIES // HANDS',
        price: 89,
        material: 'GOAT LEATHER + PRIMALOFT',
        weight: '120g',
        tempRating: '-20°C RATED',
        image: CATALOG_IMAGES.gear,
        images: [CATALOG_IMAGES.gear, CATALOG_IMAGES.fabric, CATALOG_IMAGES.jacket],
        shortDesc: 'Leather palm with PrimaLoft insulation. Touchscreen-compatible fingertips and a removable liner for variable conditions.',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }],
        specs: [
            { label: 'Palm', value: 'Goat leather reinforced' },
            { label: 'Weight', value: '120g per pair (Size M)' },
            { label: 'Insulation', value: 'PrimaLoft Gold 100g' },
            { label: 'Liner', value: 'Removable fleece' },
            { label: 'Touchscreen', value: 'Fingertip compatible' },
            { label: 'Wrist', value: 'Velcro closure' },
        ],
        tags: [],
        rating: 4.7,
        reviewCount: 51,
    },
    {
        id: 'p008',
        name: 'Ridgeline Trek Pole Set',
        category: 'accessories',
        categoryLabel: 'ACCESSORIES // POLES',
        price: 229,
        material: 'CARBON FIBER 3K',
        weight: '460g',
        tempRating: 'ALL-SEASON',
        image: CATALOG_IMAGES.forest,
        images: [CATALOG_IMAGES.forest, CATALOG_IMAGES.hero_trail, CATALOG_IMAGES.camp],
        shortDesc: 'Ultralight 3K carbon fiber with FlickLock Pro adjustment and angled cork grips. Compacts to 60cm for pack attachment.',
        sizes: ['One Size'],
        colors: [{ name: 'Basalt Black', hex: '#0F110C' }, { name: 'Copper', hex: '#4A5D50' }],
        specs: [
            { label: 'Material', value: '100% Carbon Fiber 3K' },
            { label: 'Weight', value: '460g per pair' },
            { label: 'Adjustment', value: 'FlickLock Pro 100–135cm' },
            { label: 'Collapsed', value: '60cm' },
            { label: 'Grip', value: 'Extended cork with foam ext.' },
            { label: 'Basket', value: 'Trail + snow baskets incl.' },
        ],
        tags: ['new'],
        rating: 4.8,
        reviewCount: 73,
    },
];

export function getProductsByCategory(categoryId) {
    if (!categoryId || categoryId === 'all') return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter(p => p.category === categoryId);
}

export function getProductById(id) {
    return ALL_PRODUCTS.find(p => p.id === id) || null;
}

export function getRelatedProducts(product, count = 3) {
    return ALL_PRODUCTS
        .filter(p => p.id !== product.id && p.category === product.category)
        .slice(0, count)
        .concat(
            ALL_PRODUCTS
                .filter(p => p.id !== product.id && p.category !== product.category)
                .slice(0, Math.max(0, count - ALL_PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).length))
        )
        .slice(0, count);
}