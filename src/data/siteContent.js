export const NAV_ITEMS = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Practice areas' },
    { href: '#contact', label: 'Contact' }
];

export const NAV_SECTION_IDS = NAV_ITEMS.map((item) => item.href.slice(1));

export const CONTACT = {
    email: 'chebosic@mamatiadvocates.net',
    phoneDisplay: '+254 713 590 466',
    phoneDial: '+254713590466'
};

// Pre-generated responsive derivatives live in /public/images/optimized.
// `sizes` tells the browser how wide the image renders so it can pick the
// smallest file that still looks sharp on that device.
function responsiveImage(stem, widths, aspect) {
    const largest = widths[widths.length - 1];

    return {
        src: `/images/optimized/${stem}-${largest}.jpg`,
        webpSrcSet: widths.map((w) => `/images/optimized/${stem}-${w}.webp ${w}w`).join(', '),
        jpegSrcSet: widths.map((w) => `/images/optimized/${stem}-${w}.jpg ${w}w`).join(', '),
        width: largest,
        height: Math.round(largest / aspect)
    };
}

export const PARTNER_PORTRAIT = responsiveImage('mamati', [640, 850], 850 / 1280);

// The portrait sits in the right-hand hero column on desktop and full width below 900px.
export const PARTNER_PORTRAIT_SIZES = '(max-width: 900px) calc(100vw - 40px), 420px';

export const SERVICES = [
    {
        title: 'Litigation and dispute resolution',
        description:
            'Civil and commercial disputes, from demand letters and negotiated settlements to mediation and court proceedings.'
    },
    {
        title: 'Corporate and commercial',
        description:
            'Company registration, shareholder and partnership agreements, commercial contracts and company secretarial work.'
    },
    {
        title: 'Intellectual property',
        description:
            'Registration and protection of trade marks, copyright and other creative and business assets, and action against infringement.'
    },
    {
        title: 'Family and private client',
        description: 'Divorce, custody and maintenance, wills, and succession and probate.'
    },
    {
        title: 'Conveyancing',
        description:
            'Buying, selling and leasing land and property: searches, sale agreements, transfers, charges and registration.'
    }
];

export const LEGAL_SERVICE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Mamati and Company Advocates',
    description:
        'Law firm in Nairobi, Kenya, acting in litigation, corporate and commercial work, intellectual property, family law and conveyancing.',
    serviceType: [
        'Litigation and dispute resolution',
        'Corporate and commercial law',
        'Intellectual property law',
        'Family and private client law',
        'Conveyancing'
    ],
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Timau Plaza, 6th Floor, Wing B',
        addressLocality: 'Nairobi',
        postalCode: '00200',
        addressCountry: 'KE'
    },
    telephone: '+254713590466',
    email: 'chebosic@mamatiadvocates.net',
    url: 'https://mamatiadvocates.net',
    priceRange: '$$',
    areaServed: {
        '@type': 'Country',
        name: 'Kenya'
    }
};

export const WEBSITE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Mamati and Company Advocates',
    url: 'https://mamatiadvocates.net/',
    description:
    'Nairobi law firm serving businesses and individuals across Kenya with litigation, corporate, intellectual property, family, and conveyancing legal services.'
};

export const ORGANIZATION_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mamati and Company Advocates',
    url: 'https://mamatiadvocates.net/',
    logo: 'https://mamatiadvocates.net/images/logo40.jpg',
    contactPoint: [
        {
            '@type': 'ContactPoint',
            telephone: '+254713590466',
            contactType: 'customer service',
            areaServed: 'KE',
            availableLanguage: ['en']
        }
    ]
};

export const PERSON_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Chebosi Mamati',
    jobTitle: 'Senior Partner',
    worksFor: {
        '@type': 'Organization',
        name: 'Mamati and Company Advocates',
        url: 'https://mamatiadvocates.net/'
    },
    url: 'https://mamatiadvocates.net/',
    description:
        'Chebosi Mamati is the senior partner at Mamati and Company Advocates, a law firm in Nairobi, Kenya.',
    knowsAbout: [
        'Litigation and dispute resolution',
        'Corporate and commercial law',
        'Intellectual property law',
        'Family law',
        'Conveyancing'
    ]
};

export const OFFICE_MAP_URL =
    'https://www.google.com/maps/place/Timau+Plaza,+Nairobi/@-1.2923504,36.7872193,17z/data=!3m1!4b1!4m6!3m5!1s0x182f10a3834eafa1:0x1821034ff3107263!8m2!3d-1.2923504!4d36.7897942!16s%2Fg%2F12hl93d1z?entry=ttu&g_ep=EgoyMDI1MDMxMi4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D';
