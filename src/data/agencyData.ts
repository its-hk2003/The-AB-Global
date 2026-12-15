export type ServiceKey =
  | 'digital-marketing'
  | 'meta-ads'
  | 'google-ads'
  | 'graphic-design'
  | 'video-production'
  | 'website-development'
  | 'influencer-marketing'
  | 'app-development'
  | 'ecommerce-management';

export type ServiceFilterCategory = 'all' | 'marketing' | 'creative' | 'tech';

export interface ServiceItem {
  key: ServiceKey;
  code: string;
  tag: string;
  title: string;
  dropdownSubtitle: string;
  category: Exclude<ServiceFilterCategory, 'all'>;
  megaGroup: 'growth' | 'creative' | 'tech';
  description: string;
  image: string;
  imageAlt: string;
  fallbackIcon: string;
  items: string[];
}

export const IMAGES = {
  logo: './images/brand/ab-global-logo.jpeg',
  heroAgency: './src/assets/images/ab_hero_studio_1797164307226.jpg',
  aboutStudio: './src/assets/images/ab_about_team_1797164310773.jpg',
  digitalMarketing: './src/assets/images/ab_service_marketing_1797164308414.jpg',
  paidAds: './src/assets/images/ab_service_marketing_1797164308414.jpg',
  designBranding: './src/assets/images/ab_service_branding_1797164308607.jpg',
  videoProduction: './src/assets/images/ab_service_video_1797164310715.jpg',
  webAppDev: './src/assets/images/ab_service_web_ecom_1797164310256.jpg',
  influencerEcom: './src/assets/images/ab_service_web_ecom_1797164310256.jpg',
};

export const OFFICE_INFO = {
  title: 'Malviya Nagar Office Address',
  floor: '3rd Floor',
  street:
    'D-16, D-Block, Mahalaxmi Nagar, Behind WTP Mall, Malviya Nagar, Jaipur - 302015, Rajasthan, INDIA',
  landmark: 'In front of Chaupati',
  shortLabel: 'Malviya Nagar, Jaipur - 302015',
};

export const CONTACT_INFO = {
  businessEmail: 'abglobal0303@gmail.com',
  enquiryEmail: 'abglobal0303@gmail.com',
  phoneDisplay: '+91 87647 13393',
  whatsappDisplay: '+91 87647 13393',
  whatsappDigits: '918764713393',
};

export const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/abglobal01?avpt=ZGNveThtYXRuand0',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1J7RsobzCZ/',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ab-global-560a28454?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@theabglobal03?si=u8IVzJcfODGfEb1N',
  },
] as const;

export function buildWhatsAppUrl(
  message = 'Hello AB GLOBAL, I would like to discuss digital marketing and growth services for my business.'
): string | null {
  if (!CONTACT_INFO.whatsappDigits) return null;
  return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface ClientBrand {
  name: string;
  logo: string;
  sector: string;
}

export const CLIENT_BRANDS: ClientBrand[] = [
  {
    name: 'Fortmax Skin & Hair Clinic',
    logo: './images/clients/fortmax.jpeg',
    sector: 'Healthcare & Aesthetics',
  },
  {
    name: 'MKJ Jewellery',
    logo: './images/clients/mkj-jewellery.jpeg',
    sector: 'Fine Jewellery',
  },
  {
    name: 'VinFast',
    logo: './images/clients/vinfast.jpeg',
    sector: 'Automotive & EV',
  },
  {
    name: 'Vardhman Empire',
    logo: './images/clients/vardhman-empire.jpeg',
    sector: 'Enterprise & Real Estate',
  },
  {
    name: 'Jewellery Insides',
    logo: './images/clients/jewellery-insides.jpeg',
    sector: 'Jewellery Media & Craft',
  },
  {
    name: 'Silverblack Capital',
    logo: './images/clients/silverblack-capital.jpeg',
    sector: 'Finance & Investments',
  },
  {
    name: 'Book Author',
    logo: './images/clients/book-author.jpeg',
    sector: 'Publishing & Authors',
  },
  {
    name: 'Zarna Jewellery',
    logo: './images/clients/zarna-jewellery.jpeg',
    sector: 'Luxury Jewellery',
  },
  {
    name: 'Divine Ornaments',
    logo: './images/clients/divine-ornaments.jpeg',
    sector: 'Jewellery & Ornaments',
  },
  {
    name: 'Tiara Jewels',
    logo: './images/clients/tiara-jewels.jpeg',
    sector: 'Heritage Jewellery',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    key: 'digital-marketing',
    code: '01 · MARKETING',
    tag: '01 · DIGITAL MARKETING',
    title: 'Digital Marketing',
    dropdownSubtitle: 'Social media & brand strategy',
    category: 'marketing',
    megaGroup: 'growth',
    description:
      'We develop digital marketing strategies that help businesses increase visibility, attract potential customers, and strengthen their online presence.',
    image: IMAGES.digitalMarketing,
    imageAlt: 'Digital Marketing strategy and social media management',
    fallbackIcon: 'campaign',
    items: [
      'Social Media Marketing',
      'Social Media Management',
      'Digital Marketing Strategy',
      'Brand Awareness Campaigns',
      'Online Reputation Management',
    ],
  },
  {
    key: 'meta-ads',
    code: '02 · PAID SOCIAL',
    tag: '02 · META ADS',
    title: 'Meta Ads',
    dropdownSubtitle: 'Facebook & Instagram campaigns',
    category: 'marketing',
    megaGroup: 'growth',
    description:
      'Reach your ideal audience through targeted Facebook and Instagram advertising campaigns.',
    image: IMAGES.paidAds,
    imageAlt: 'Meta Ads Facebook and Instagram campaign optimization',
    fallbackIcon: 'ads_click',
    items: [
      'Facebook & Instagram Ads',
      'Lead Generation Campaigns',
      'Brand Awareness Ads',
      'Retargeting Campaigns',
      'Campaign Optimization',
      'Performance Reporting',
    ],
  },
  {
    key: 'google-ads',
    code: '03 · PAID SEARCH',
    tag: '03 · GOOGLE ADS',
    title: 'Google Ads',
    dropdownSubtitle: 'Search, Display & YouTube',
    category: 'marketing',
    megaGroup: 'growth',
    description:
      'Connect with customers actively searching for your products and services through strategic Google advertising.',
    image: IMAGES.paidAds,
    imageAlt: 'Google Search, Display, and YouTube Advertising',
    fallbackIcon: 'search',
    items: [
      'Google Search Ads',
      'Display Advertising',
      'YouTube Advertising',
      'Lead Generation Campaigns',
      'Campaign Management',
    ],
  },
  {
    key: 'graphic-design',
    code: '04 · BRANDING',
    tag: '04 · GRAPHIC DESIGN & BRANDING',
    title: 'Graphic Design & Branding',
    dropdownSubtitle: 'Logos, identity & packaging',
    category: 'creative',
    megaGroup: 'creative',
    description:
      'Create a unique and memorable visual identity that makes your brand stand out.',
    image: IMAGES.designBranding,
    imageAlt: 'Graphic Design, Brand Identity, and Packaging',
    fallbackIcon: 'palette',
    items: [
      'Logo Design',
      'Social Media Creatives',
      'Brand Identity Design',
      'Marketing Materials',
      'Promotional Designs',
      'Packaging Design',
    ],
  },
  {
    key: 'video-production',
    code: '05 · VIDEO STUDIO',
    tag: '05 · VIDEO PRODUCTION & EDITING',
    title: 'Video Production & Editing',
    dropdownSubtitle: 'Reels, promos & ad films',
    category: 'creative',
    megaGroup: 'creative',
    description:
      'Turn your ideas into engaging visual content that communicates your brand message.',
    image: IMAGES.videoProduction,
    imageAlt: 'Video Production, Reels, and Commercial Editing',
    fallbackIcon: 'videocam',
    items: [
      'Promotional Videos',
      'Instagram Reels',
      'Product Videos',
      'Corporate Videos',
      'Video Editing',
      'Advertisement Creatives',
    ],
  },
  {
    key: 'website-development',
    code: '06 · WEB ENGINEERING',
    tag: '06 · WEBSITE DEVELOPMENT',
    title: 'Website Development',
    dropdownSubtitle: 'Business, e-commerce & landing pages',
    category: 'tech',
    megaGroup: 'tech',
    description:
      'Build a professional digital presence with modern, responsive, and user-friendly websites.',
    image: IMAGES.webAppDev,
    imageAlt: 'Modern Responsive Website Development',
    fallbackIcon: 'language',
    items: [
      'Business Websites',
      'E-commerce Websites',
      'Landing Pages',
      'Website Redesign',
      'Website Maintenance',
    ],
  },
  {
    key: 'influencer-marketing',
    code: '07 · CREATORS',
    tag: '07 · INFLUENCER MARKETING',
    title: 'Influencer Marketing',
    dropdownSubtitle: 'Creator outreach & campaigns',
    category: 'creative',
    megaGroup: 'creative',
    description:
      'Connect your brand with relevant creators and influencers to build awareness and reach new audiences.',
    image: IMAGES.videoProduction,
    imageAlt: 'Influencer Marketing and Creator Collaborations',
    fallbackIcon: 'groups',
    items: [
      'Influencer Research',
      'Creator Collaboration',
      'Influencer Campaign Planning',
      'Brand Promotions',
      'Campaign Coordination',
    ],
  },
  {
    key: 'app-development',
    code: '08 · MOBILE APPS',
    tag: '08 · APPLICATION DEVELOPMENT',
    title: 'Application Development',
    dropdownSubtitle: 'Android, iOS & custom apps',
    category: 'tech',
    megaGroup: 'tech',
    description: 'Transform your business ideas into functional digital applications.',
    image: IMAGES.webAppDev,
    imageAlt: 'Android, iOS, and Custom Application Development',
    fallbackIcon: 'smartphone',
    items: [
      'Android App Development',
      'iOS App Development',
      'Custom Application Solutions',
    ],
  },
  {
    key: 'ecommerce-management',
    code: '09 · COMMERCE',
    tag: '09 · E-COMMERCE MANAGEMENT',
    title: 'E-commerce Management',
    dropdownSubtitle: 'Catalogues & marketplace ops',
    category: 'tech',
    megaGroup: 'tech',
    description:
      'Help your online store operate efficiently and build a stronger digital presence.',
    image: IMAGES.influencerEcom,
    imageAlt: 'E-commerce Account and Marketplace Management',
    fallbackIcon: 'storefront',
    items: [
      'E-commerce Account Management',
      'Product Listing Management',
      'Catalogue Management',
      'Marketplace Operations',
      'Store Optimization',
    ],
  },
];

export const CORE_VALUES = [
  { label: 'Creative Thinking', icon: 'lightbulb' },
  { label: 'Strategic Planning', icon: 'architecture' },
  { label: 'Client-Focused Approach', icon: 'handshake' },
  { label: 'Quality Execution', icon: 'workspace_premium' },
  { label: 'Continuous Improvement', icon: 'trending_up' },
];

export const PORTFOLIO_CATEGORIES = [
  'all',
  'Social Media Marketing',
  'Graphic Design',
  'Video Production',
  'Website Development',
  'Meta & Google Ads',
  'Influencer Campaigns',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  fallbackIcon: string;
  serviceKey: ServiceKey;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'brand-identity',
    category: 'Graphic Design',
    tag: 'GRAPHIC DESIGN',
    title: 'Brand Identity & Packaging Showcase',
    description:
      'Case study slot ready for approved project visuals and deliverables.',
    image: IMAGES.designBranding,
    imageAlt: 'Brand identity and packaging showcase',
    fallbackIcon: 'palette',
    serviceKey: 'graphic-design',
  },
  {
    id: 'responsive-web',
    category: 'Website Development',
    tag: 'WEBSITE DEVELOPMENT',
    title: 'Responsive Web & E-Commerce Builds',
    description:
      'Case study slot ready for live website screenshots and architecture overview.',
    image: IMAGES.webAppDev,
    imageAlt: 'Responsive business website showcase',
    fallbackIcon: 'language',
    serviceKey: 'website-development',
  },
  {
    id: 'brand-films',
    category: 'Video Production',
    tag: 'VIDEO PRODUCTION',
    title: 'Brand Films & Instagram Reels',
    description:
      'Video gallery slot ready for approved commercial reels and product shoots.',
    image: IMAGES.videoProduction,
    imageAlt: 'Video production and reels showcase',
    fallbackIcon: 'videocam',
    serviceKey: 'video-production',
  },
];

export const MARQUEE_ROW_ONE = [
  'DIGITAL MARKETING',
  'META ADS',
  'GOOGLE ADS',
  'BRAND IDENTITY',
  'VIDEO PRODUCTION',
  'WEBSITE DEVELOPMENT',
];

export const MARQUEE_ROW_TWO = [
  'INFLUENCER MARKETING',
  'APPLICATION DEVELOPMENT',
  'E-COMMERCE MANAGEMENT',
  'CREATIVE STRATEGY',
  'JAIPUR AGENCY',
];

export const PROCESS_STEPS = [
  {
    step: 'STEP 01',
    title: 'Understand',
    description:
      'We understand your business, target audience, goals, and challenges.',
  },
  {
    step: 'STEP 02',
    title: 'Strategize',
    description:
      'Our team develops a customized strategy based on your requirements.',
  },
  {
    step: 'STEP 03',
    title: 'Create',
    description:
      'We develop creative content, campaigns, and digital solutions.',
  },
  {
    step: 'STEP 04',
    title: 'Execute',
    description:
      'We implement the strategy across the selected platforms and channels.',
  },
  {
    step: 'STEP 05',
    title: 'Analyze & Optimize',
    description:
      'We monitor performance, analyze results, and improve our approach.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    icon: 'tune',
    title: '1. Customized Strategies',
    description:
      'Every business has different goals. We create solutions according to your requirements.',
  },
  {
    icon: 'palette',
    title: '2. Creative Excellence',
    description:
      'We focus on original ideas and impactful creative execution.',
  },
  {
    icon: 'layers',
    title: '3. Complete Digital Solutions',
    description: 'Multiple digital services under one roof.',
  },
  {
    icon: 'forum',
    title: '4. Transparent Communication',
    description: 'Clear project discussions, updates, and reporting.',
  },
  {
    icon: 'insights',
    title: '5. Business-Focused Approach',
    description:
      'Our focus is on meaningful business outcomes, not just online visibility.',
  },
  {
    icon: 'support_agent',
    title: '6. Dedicated Support',
    description:
      'We believe in building long-term professional relationships.',
  },
];

export interface TestimonialReview {
  id: string;
  clientName: string;
  sector: string;
  logo: string;
  source: string;
  rating: number;
  review: string;
}

export const TESTIMONIAL_SLOTS: TestimonialReview[] = [
  {
    id: '01',
    clientName: 'Fortmax',
    sector: 'Healthcare & Aesthetics',
    logo: './images/clients/fortmax.jpeg',
    source: 'Verified Google Review',
    rating: 5,
    review:
      "We had a great experience working with AB Global. Their team understands marketing strategies really well and helped us improve our online presence. Since working with them, we've started receiving good leads and seeing positive results. The team is professional, supportive, and always ready to help. Highly recommended for businesses looking to grow digitally!",
  },
  {
    id: '02',
    clientName: 'Vardhman Empire',
    sector: 'Enterprise & Real Estate',
    logo: './images/clients/vardhman-empire.jpeg',
    source: 'Verified Google Review',
    rating: 5,
    review:
      "AB Global has been a great marketing partner for our business. We were looking for better online visibility and quality leads, and their team has delivered a really good experience so far. Their approach, creativity, and dedication towards work are impressive. We're happy with the results and look forward to growing together. Highly recommended!",
  },
  {
    id: '03',
    clientName: 'VinFast',
    sector: 'Automotive & EV',
    logo: './images/clients/vinfast.jpeg',
    source: 'Verified Google Review',
    rating: 4,
    review:
      "Really impressed with the marketing services provided by AB Global. Their team is creative, professional, and understands how to connect with the right audience. We've seen a positive response through their marketing efforts and are getting good leads. Communication and support have also been excellent. Great team to work with!",
  },
  {
    id: '04',
    clientName: 'Silverblack Capital',
    sector: 'Finance & Investments',
    logo: './images/clients/silverblack-capital.jpeg',
    source: 'Verified Google Review',
    rating: 5,
    review:
      'Choosing AB Global for our digital marketing was a great decision. Their team has a clear understanding of digital marketing and lead generation. We have experienced positive growth in our online reach and are receiving promising leads through their efforts. They are dedicated, responsive, and focused on delivering results. Definitely recommended!',
  },
  {
    id: '05',
    clientName: 'Book Author',
    sector: 'Publishing & Authors',
    logo: './images/clients/book-author.jpeg',
    source: 'Verified Google Review',
    rating: 4,
    review:
      "Working with AB Global has been a wonderful experience. They understood our requirements and helped us build a better digital presence with creative marketing strategies. Their team is cooperative, innovative, and very professional in their work. We've received a good response from our marketing campaigns. Thank you AB Global for your support!",
  },
  {
    id: '06',
    clientName: 'Jewellery Insides',
    sector: 'Jewellery Media & Craft',
    logo: './images/clients/jewellery-insides.jpeg',
    source: 'Verified Google Review',
    rating: 5,
    review:
      "We are really happy with the services of AB Global. Their marketing strategies and creative approach have helped us improve our brand visibility and reach potential customers. The quality of work is impressive, and we've started getting good leads. The team is very supportive and understands business requirements. Would definitely recommend AB Global!",
  },
  {
    id: '07',
    clientName: 'MKJ Jewellery',
    sector: 'Fine Jewellery',
    logo: './images/clients/mkj-jewellery.jpeg',
    source: 'Verified Google Review',
    rating: 5,
    review:
      "Excellent experience with AB Global! Their team has done a great job managing our digital marketing and creating strategies to reach the right audience. We've noticed a positive difference in our online presence and lead generation. They are professional, creative, and committed to their work. Looking forward to a long-term association. Highly recommended!",
  },
];

export const TEAM_ROLES = [
  {
    role: 'Strategy & Growth Lead',
    slot: 'Team Member Photo & Name Slot',
    icon: 'badge',
  },
  {
    role: 'Creative & Brand Director',
    slot: 'Team Member Photo & Name Slot',
    icon: 'brush',
  },
  {
    role: 'Performance Marketing Lead',
    slot: 'Team Member Photo & Name Slot',
    icon: 'campaign',
  },
  {
    role: 'Web & App Engineering Lead',
    slot: 'Team Member Photo & Name Slot',
    icon: 'code',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Q1. What services does AB GLOBAL provide?',
    a: 'AB GLOBAL offers digital marketing, social media management, Meta Ads, Google Ads, graphic design, video production, website development, application development, influencer marketing, and e-commerce management.',
    defaultOpen: true,
  },
  {
    q: 'Q2. Do you work with startups and small businesses?',
    a: 'Yes. We work with businesses at different stages, from new startups to established brands.',
  },
  {
    q: 'Q3. Can I choose individual services or a complete package?',
    a: 'Yes. You can choose individual services or combine multiple services according to your business requirements.',
  },
  {
    q: 'Q4. Do you provide social media account management?',
    a: 'Yes. We provide social media strategy, content planning, creative development, posting, and account management according to the selected package.',
  },
  {
    q: 'Q5. Do you manage paid advertising campaigns?',
    a: 'Yes. We manage Meta and Google advertising campaigns, including planning, targeting, optimization, and performance reporting.',
  },
  {
    q: 'Q6. Do you provide website development?',
    a: 'Yes. We develop business websites, e-commerce websites, and customized digital solutions.',
  },
  {
    q: 'Q7. How much do your services cost?',
    a: 'Our pricing depends on the selected services, project requirements, and scope of work. Contact us for a customized quotation.',
  },
  {
    q: 'Q8. How can I get started?',
    a: 'Simply contact our team through the website, WhatsApp, or email. We will understand your requirements and suggest a suitable solution.',
  },
];

export const BLOG_CATEGORIES = [
  'Digital Marketing',
  'Social Media',
  'Business Growth',
  'Branding & Design',
  'Advertising',
  'Technology',
] as const;

export interface BlogArticle {
  id: string;
  category: (typeof BLOG_CATEGORIES)[number];
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  relatedService: string;
  body: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'cohesive-digital-strategy',
    category: 'Digital Marketing',
    tag: 'DIGITAL MARKETING',
    title: 'Building a Cohesive Digital Strategy for Growing Brands',
    excerpt:
      'How aligning organic content, paid ads, and conversion-focused landing pages builds sustainable momentum.',
    readTime: '4 min read',
    relatedService: 'Digital Marketing',
    body: [
      'Sustainable digital growth rarely comes from isolated campaigns. When social media storytelling, search intent capture, and landing page conversion work from the same strategic blueprint, every rupee invested compounds across channels.',
      'Start by mapping the customer journey from initial discovery to final inquiry. Organic reels and carousel posts build familiarity and trust, while Meta and Google Ads capture high-intent prospects ready to act.',
      'At AB GLOBAL, our strategy phase connects brand positioning, content calendars, paid acquisition funnels, and performance tracking into a single weekly feedback loop.',
    ],
  },
  {
    id: 'visual-identity-consistency',
    category: 'Branding & Design',
    tag: 'BRANDING & DESIGN',
    title: 'Why Visual Identity Consistency Matters Across Every Channel',
    excerpt:
      'From packaging and logos to Instagram Reels, unified brand systems build instant recognition.',
    readTime: '3 min read',
    relatedService: 'Graphic Design & Branding',
    body: [
      'Customers encounter your brand across multiple touchpoints—your website, packaging, social feed, and paid advertisements—often within the same afternoon. Visual inconsistency quietly erodes confidence.',
      'A cohesive visual system defines clear typography rules, colour discipline, imagery tone, and layout structure so your business looks unmistakable whether someone sees a story ad or opens a physical product box.',
      'Investing in brand guidelines early makes ongoing creative production faster, sharper, and significantly more memorable.',
    ],
  },
  {
    id: 'website-speed-seo-scale',
    category: 'Technology',
    tag: 'TECHNOLOGY',
    title: 'Preparing Your Business Website for Speed, SEO & Scale',
    excerpt:
      'Essential technical foundations for responsive performance, search visibility, and e-commerce readiness.',
    readTime: '5 min read',
    relatedService: 'Website Development',
    body: [
      'Your website is the central conversion hub for every marketing campaign. Slow load times, cluttered mobile navigation, or unclear calls to action directly reduce return on ad spend.',
      'Modern web architecture prioritizes clean semantic markup, fast mobile rendering, structured metadata for search engines, and frictionless inquiry or checkout flows.',
      'Whether launching a corporate showcase or an e-commerce storefront, building on modular, maintainable foundations ensures your digital presence scales smoothly alongside your business.',
    ],
  },
];
