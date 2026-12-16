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

export interface IndustrySector {
  name: string;
  focus: string;
  icon: string;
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
      'We build search-optimized digital marketing, SEO, and social media strategies that increase organic visibility, attract qualified leads, and strengthen your brand authority across Jaipur and India.',
    image: IMAGES.digitalMarketing,
    imageAlt: 'Digital Marketing strategy, SEO, and social media management in Jaipur',
    fallbackIcon: 'campaign',
    items: [
      'Search Engine Optimization (SEO & Local SEO)',
      'Social Media Marketing & Management',
      'Google Business Profile Optimization',
      'Digital Marketing Strategy & Funnels',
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
      'Reach high-intent local and national customers through ROI-focused Facebook and Instagram advertising campaigns built with scroll-stopping creatives and conversion tracking.',
    image: IMAGES.paidAds,
    imageAlt: 'Meta Ads Facebook and Instagram campaign optimization',
    fallbackIcon: 'ads_click',
    items: [
      'Facebook & Instagram Ads',
      'Lead Generation Campaigns',
      'WhatsApp & Instant Form Funnels',
      'Retargeting Campaigns',
      'Creative A/B Testing & Optimization',
      'Transparent ROAS & CPL Reporting',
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
      'Capture buyers actively searching for your products and services on Google Search, Maps, Display, Shopping, and YouTube with tightly structured keyword and bidding strategies.',
    image: IMAGES.paidAds,
    imageAlt: 'Google Search, Display, and YouTube Advertising',
    fallbackIcon: 'search',
    items: [
      'Google Search & Call Ads',
      'Performance Max & Shopping Ads',
      'Display & Remarketing Ads',
      'YouTube Video Advertising',
      'Keyword Research & Negative Filtering',
      'Conversion Tracking & Campaign Management',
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
      'Craft an unmistakable, premium visual identity—from memorable logos and brand guidelines to retail packaging and high-converting social media creatives.',
    image: IMAGES.designBranding,
    imageAlt: 'Graphic Design, Brand Identity, and Packaging',
    fallbackIcon: 'palette',
    items: [
      'Logo Design & Brand Guidelines',
      'Social Media Carousel & Ad Creatives',
      'Brand Identity Systems',
      'Brochures, Pitch Decks & Marketing Materials',
      'Festival & Promotional Campaigns',
      'Retail & Luxury Packaging Design',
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
      'Turn brand stories into high-retention Instagram Reels, commercial product films, corporate shoots, and motion-edited video ads engineered to drive engagement and leads.',
    image: IMAGES.videoProduction,
    imageAlt: 'Video Production, Reels, and Commercial Editing',
    fallbackIcon: 'videocam',
    items: [
      'Commercial & Promotional Videos',
      'High-Retention Instagram Reels & Shorts',
      'Jewellery, Fashion & Product Shoots',
      'Corporate & Brand Story Films',
      'Motion Graphics & Color Grading',
      'Direct-Response Video Ad Creatives',
    ],
  },
  {
    key: 'website-development',
    code: '06 · WEB ENGINEERING',
    tag: '06 · WEBSITE DEVELOPMENT',
    title: 'Website Development',
    dropdownSubtitle: 'SEO-ready business & e-commerce sites',
    category: 'tech',
    megaGroup: 'tech',
    description:
      'Build a fast, mobile-first, SEO-structured digital presence—from corporate business websites and high-converting landing pages to scalable e-commerce storefronts.',
    image: IMAGES.webAppDev,
    imageAlt: 'Modern Responsive SEO Website Development',
    fallbackIcon: 'language',
    items: [
      'SEO-Ready Business Websites',
      'Shopify & Custom E-commerce Storefronts',
      'Conversion-Focused Landing Pages',
      'Technical SEO & Core Web Vitals Speed',
      'Website Redesign & Schema Markup',
      'Ongoing Security & Maintenance',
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
      'Connect your brand with vetted regional and national creators across Instagram and YouTube to amplify authentic word-of-mouth trust and reach targeted buyers.',
    image: IMAGES.videoProduction,
    imageAlt: 'Influencer Marketing and Creator Collaborations',
    fallbackIcon: 'groups',
    items: [
      'Creator Discovery & Audience Vetting',
      'Regional & PAN-India Collaborations',
      'Campaign Scripting & Creative Briefs',
      'Product Launches & Store Openings',
      'End-to-End Coordination & Tracking',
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
    description:
      'Transform operational workflows and customer experiences into reliable Android, iOS, and custom web applications designed for usability, speed, and long-term scale.',
    image: IMAGES.webAppDev,
    imageAlt: 'Android, iOS, and Custom Application Development',
    fallbackIcon: 'smartphone',
    items: [
      'Android App Development',
      'iOS App Development',
      'Customer Portals & Booking Apps',
      'Custom Business Workflow Solutions',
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
      'Scale online store revenue through marketplace SEO, optimized product catalogues, conversion-ready listings, and seamless marketplace operations across India.',
    image: IMAGES.influencerEcom,
    imageAlt: 'E-commerce Account and Marketplace Management',
    fallbackIcon: 'storefront',
    items: [
      'Amazon, Flipkart & Shopify Operations',
      'SEO-Optimized Product Listings & A+ Content',
      'Catalogue & Inventory Management',
      'Marketplace Advertising & Promotions',
      'Storefront Conversion Optimization',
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
    id: 'social-growth-campaigns',
    category: 'Social Media Marketing',
    tag: 'SOCIAL MEDIA & SEO',
    title: 'Full-Funnel Social Growth & Brand Authority',
    description:
      'Consistent Instagram, LinkedIn, and Google Business Profile growth engines built for healthcare, jewellery, and enterprise brands.',
    image: IMAGES.digitalMarketing,
    imageAlt: 'Social media marketing strategy and analytics dashboard',
    fallbackIcon: 'campaign',
    serviceKey: 'digital-marketing',
  },
  {
    id: 'brand-identity',
    category: 'Graphic Design',
    tag: 'GRAPHIC DESIGN',
    title: 'Brand Identity & Packaging Showcase',
    description:
      'Bespoke logos, luxury jewellery packaging, social creative systems, and visual identity guidelines crafted for high recall.',
    image: IMAGES.designBranding,
    imageAlt: 'Brand identity and packaging showcase',
    fallbackIcon: 'palette',
    serviceKey: 'graphic-design',
  },
  {
    id: 'brand-films',
    category: 'Video Production',
    tag: 'VIDEO PRODUCTION',
    title: 'Brand Films & Instagram Reels',
    description:
      'Scroll-stopping commercial reels, studio product shoots, and crisp video edits engineered for organic reach and paid ad conversion.',
    image: IMAGES.videoProduction,
    imageAlt: 'Video production and reels showcase',
    fallbackIcon: 'videocam',
    serviceKey: 'video-production',
  },
  {
    id: 'responsive-web',
    category: 'Website Development',
    tag: 'WEBSITE DEVELOPMENT',
    title: 'Responsive Web & E-Commerce Builds',
    description:
      'SEO-architected corporate websites, lightning-fast landing pages, and e-commerce storefronts engineered for Core Web Vitals.',
    image: IMAGES.webAppDev,
    imageAlt: 'Responsive business website showcase',
    fallbackIcon: 'language',
    serviceKey: 'website-development',
  },
  {
    id: 'performance-ads-roas',
    category: 'Meta & Google Ads',
    tag: 'META & GOOGLE ADS',
    title: 'High-Intent Lead Generation & Search Campaigns',
    description:
      'Data-backed Meta Lead Ads, Google Search campaigns, and WhatsApp conversion funnels built to lower cost per lead and scale ROI.',
    image: IMAGES.paidAds,
    imageAlt: 'Meta Ads and Google Ads lead generation campaign results',
    fallbackIcon: 'ads_click',
    serviceKey: 'meta-ads',
  },
  {
    id: 'creator-collaborations',
    category: 'Influencer Campaigns',
    tag: 'INFLUENCER CAMPAIGNS',
    title: 'Creator Outreach & Regional Brand Collaborations',
    description:
      'Curated Instagram and YouTube influencer partnerships connecting jewellery, lifestyle, and D2C brands with trusted local voices.',
    image: IMAGES.heroAgency,
    imageAlt: 'Influencer marketing collaboration campaign showcase',
    fallbackIcon: 'groups',
    serviceKey: 'influencer-marketing',
  },
];

export const INDUSTRIES_SERVED: IndustrySector[] = [
  {
    name: 'Fine Jewellery & Luxury',
    focus: 'High-trust brand storytelling, product films, and high-net-worth lead generation.',
    icon: 'diamond',
  },
  {
    name: 'Healthcare & Aesthetics',
    focus: 'Local SEO, Google Business growth, and patient consultation funnels.',
    icon: 'medical_services',
  },
  {
    name: 'Real Estate & Enterprise',
    focus: 'Qualified buyer Meta & Google Search campaigns and corporate digital presence.',
    icon: 'apartment',
  },
  {
    name: 'Automotive & EV Brands',
    focus: 'Launch visibility, test-drive lead campaigns, and regional creator outreach.',
    icon: 'directions_car',
  },
  {
    name: 'Finance, Advisory & Authors',
    focus: 'Authority content, LinkedIn positioning, and high-intent search acquisition.',
    icon: 'account_balance',
  },
  {
    name: 'D2C & E-Commerce Retail',
    focus: 'Shopify & marketplace scaling, catalogue SEO, and full-funnel ROAS optimization.',
    icon: 'storefront',
  },
];

export const SERVICE_LOCATIONS = [
  'Malviya Nagar & Jaipur',
  'Rajasthan (Udaipur, Jodhpur, Kota)',
  'Delhi NCR & Gurgaon',
  'Mumbai, Pune & Bengaluru',
  'PAN-India D2C Brands',
  'International Remote Clients',
] as const;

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
    a: 'AB GLOBAL offers digital marketing, SEO and local search optimization, social media management, Meta Ads, Google Ads, graphic design and branding, video production and Reels editing, website development, application development, influencer marketing, and e-commerce management.',
    defaultOpen: true,
  },
  {
    q: 'Q2. Do you work with startups and small businesses?',
    a: 'Yes. We partner with emerging startups, local Jaipur enterprises, and established national brands across jewellery, healthcare clinics, real estate, automotive, finance, publishing, and e-commerce.',
  },
  {
    q: 'Q3. Can I choose individual services or a complete package?',
    a: 'Yes. You can choose a single focused service (such as Meta Ads, SEO, or Website Development) or combine multiple capabilities into a customized monthly retainer or complete digital growth package.',
  },
  {
    q: 'Q4. Do you provide social media account management?',
    a: 'Yes. We handle end-to-end social media strategy, monthly content calendars, reel scripts, creative graphic design, copywriting, scheduling, and community management across Instagram, Facebook, LinkedIn, and YouTube.',
  },
  {
    q: 'Q5. Do you manage paid advertising campaigns?',
    a: 'Yes. We plan, launch, and optimize Meta (Facebook & Instagram) and Google Ads (Search, Display, Shopping, YouTube) with audience segmentation, conversion tracking, retargeting, and transparent ROI reporting.',
  },
  {
    q: 'Q6. Do you provide SEO-ready website development?',
    a: 'Yes. We build fast, mobile-responsive business websites, conversion-focused landing pages, and e-commerce stores engineered with clean semantic HTML, Schema.org structured data, and Core Web Vitals optimization.',
  },
  {
    q: 'Q7. Does AB GLOBAL help businesses rank higher on Google and Maps?',
    a: 'Yes. We implement technical on-page SEO, local keyword strategies, Google Business Profile optimization, search-friendly blog content, and structured schema markup to increase organic rankings and qualified inbound inquiries.',
  },
  {
    q: 'Q8. How much do your services cost?',
    a: 'Pricing depends on your selected services, campaign goals, and scope of work. Contact us via our enquiry form, WhatsApp (+91 87647 13393), or email for a tailored quotation.',
  },
  {
    q: 'Q9. Where is AB GLOBAL located and do you serve clients outside Jaipur?',
    a: 'Our office is located at 3rd Floor, D-16, Mahalaxmi Nagar, Behind WTP Mall, Malviya Nagar, Jaipur - 302015, Rajasthan, India. Alongside serving Jaipur businesses in person, we work seamlessly with brands across Rajasthan, Delhi NCR, Mumbai, India, and worldwide.',
  },
  {
    q: 'Q10. How can I get started with AB GLOBAL?',
    a: 'Simply submit the consultation form on this page, message us on WhatsApp, or email abglobal0303@gmail.com. Our strategy team will review your goals and propose a clear growth roadmap.',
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
    title: 'Building a Cohesive Digital Strategy for Growing Brands in Jaipur & Beyond',
    excerpt:
      'How aligning SEO, organic social media, paid ads, and conversion-focused landing pages builds sustainable inbound momentum.',
    readTime: '4 min read',
    relatedService: 'Digital Marketing',
    body: [
      'Sustainable digital growth rarely comes from isolated campaigns. When search engine optimization (SEO), social media storytelling, high-intent search ads, and conversion-focused landing pages operate from a unified blueprint, every rupee invested compounds across channels.',
      'Start by mapping the full buyer journey from initial discovery to final inquiry. High-retention Instagram Reels and educational carousels build brand recall and trust, while Google Search, Local SEO, and Meta Retargeting capture prospects right when they are ready to contact or purchase.',
      'For regional leaders in Jaipur as well as national D2C brands, pairing verified Google customer reviews with consistent service pages lifts both organic search visibility and inquiry conversion rates.',
      'At AB GLOBAL, our strategy phase connects brand positioning, monthly content calendars, paid acquisition funnels, and analytics reporting into one disciplined weekly optimization loop.',
    ],
  },
  {
    id: 'instagram-reels-social-media-growth',
    category: 'Social Media',
    tag: 'SOCIAL MEDIA',
    title: 'How High-Retention Instagram Reels & Creator Collabs Drive Real Business Leads',
    excerpt:
      'Moving beyond vanity likes: practical video hooks, storytelling frameworks, and creator partnerships that turn viewers into inquiries.',
    readTime: '4 min read',
    relatedService: 'Video Production & Editing',
    body: [
      'Short-form video dominates organic discovery on Instagram and YouTube Shorts, yet views alone do not pay the bills. The highest-performing business Reels open with a sharp three-second visual hook centered on a real customer desire or problem.',
      'Combine product-in-action visuals, clear on-screen captions, and authentic voiceovers—especially in categories like fine jewellery, clinics, real estate, and retail—so viewers immediately understand your craft and credibility.',
      'Pairing studio-grade Reels with vetted regional influencers multiplies trust quickly. When credible creators showcase your showroom, clinic, or product in real life, cold audiences convert into WhatsApp and website inquiries at far lower cost.',
      'Our creative and video production team scripts, shoots, edits, and distributes social video built directly around measurable inquiry outcomes.',
    ],
  },
  {
    id: 'local-seo-conversion-business-growth',
    category: 'Business Growth',
    tag: 'BUSINESS GROWTH',
    title: 'Local SEO & Verified Reviews: Turning Search Visibility Into Daily Customers',
    excerpt:
      'Why structured website data, local Jaipur search signals, and 4-to-5 star customer reviews form the backbone of organic lead flow.',
    readTime: '5 min read',
    relatedService: 'Digital Marketing',
    body: [
      'Whenever buyers search for a trusted clinic, jewellery house, enterprise partner, or digital agency near them, Google evaluates three pillars: relevance, prominence, and technical website trust.',
      'Optimizing your Google Business Profile with accurate categories, Malviya Nagar / city location citations, fresh visual updates, and authentic 4-to-5 star client reviews gives search engines strong real-world proof of quality.',
      'On your website, clear service headings, answered customer FAQs, Schema.org structured data, and one-tap WhatsApp or inquiry forms ensure visitors coming from search turn directly into conversations.',
      'By aligning organic SEO foundations with responsive customer service, growing businesses build a predictable, compounding pipeline of high-intent inquiries month after month.',
    ],
  },
  {
    id: 'visual-identity-consistency',
    category: 'Branding & Design',
    tag: 'BRANDING & DESIGN',
    title: 'Why Visual Identity Consistency Matters Across Packaging, Social & Web',
    excerpt:
      'From bespoke logos and retail packaging to digital ads, unified brand systems create instant trust and premium recall.',
    readTime: '3 min read',
    relatedService: 'Graphic Design & Branding',
    body: [
      'Customers encounter your brand across multiple touchpoints—your website, packaging, Instagram feed, WhatsApp catalog, and paid advertisements—often within the same afternoon. Visual inconsistency quietly erodes confidence and pricing power.',
      'A disciplined brand identity system establishes exact typography rules, colour hierarchy, photography direction, and layout structure so your business looks unmistakable everywhere a prospect meets it.',
      'Whether launching a fine jewellery line, an enterprise real estate project, or an emerging consumer product, cohesive packaging and digital design shorten the trust gap before a sales conversation even begins.',
      'Investing in complete brand guidelines early also makes ongoing social creatives, ads, and website expansions dramatically faster and sharper.',
    ],
  },
  {
    id: 'meta-ads-google-ads-roas',
    category: 'Advertising',
    tag: 'ADVERTISING',
    title: 'Meta Ads + Google Search Ads: Full-Funnel Framework for Lower Cost Per Lead',
    excerpt:
      'How to structure prospecting creatives, search intent keywords, and retargeting audiences without wasting ad spend.',
    readTime: '5 min read',
    relatedService: 'Meta Ads',
    body: [
      'Running isolated boosted posts rarely produces consistent lead quality. High-performing paid media pairs demand generation on Meta (Facebook & Instagram) with high-intent demand capture on Google Search.',
      'In Meta Ads, creative angle diversity is the biggest lever: test testimonial snippets, behind-the-scenes Reels, and clear offer cards while qualifying leads through tailored instant forms or fast landing pages.',
      'Simultaneously, well-structured Google Search campaigns with tight exact/phrase keywords and disciplined negative keyword lists capture buyers actively searching for your service right now.',
      'Weekly conversion tracking, WhatsApp follow-up speed, and cost-per-qualified-lead audits keep budgets focused strictly on campaigns generating real revenue.',
    ],
  },
  {
    id: 'website-speed-seo-scale',
    category: 'Technology',
    tag: 'TECHNOLOGY',
    title: 'Engineering Your Business Website for Google Rankings, Speed & Scale',
    excerpt:
      'Essential technical SEO, Core Web Vitals, mobile UX, and e-commerce architecture foundations that turn traffic into revenue.',
    readTime: '5 min read',
    relatedService: 'Website Development',
    body: [
      'Your website is the central conversion hub for every marketing campaign. Slow load times, weak mobile typography, missing meta structure, or broken navigation directly reduce both Google rankings and return on ad spend.',
      'Modern web engineering prioritizes clean semantic HTML headings, canonical tags, XML sitemaps, Schema.org JSON-LD rich snippets, compressed responsive images, and sub-second interactive rendering.',
      'Pair technical SEO excellence with clear trust signals—real client logos, verified testimonials, transparent FAQs, and fast mobile inquiry or e-commerce checkout flows—to maximize conversion rates from both organic and paid traffic.',
      'Whether launching a high-converting corporate site, custom app, or scalable online storefront, modular foundations ensure your digital presence grows cleanly alongside your brand.',
    ],
  },
];
