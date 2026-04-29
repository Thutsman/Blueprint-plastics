/**
 * Centralized content for Blueprint Plastics & Packaging.
 * UI copy for products and marketing sections should be imported from here.
 */

export const company = {
  name: "Blueprint Plastics & Packaging",
  shortName: "Blueprint",
  tagline: "Precision Engineered. Built to Last.",
  footerBlurb:
    "Precision engineered plastic manufacturing and wholesale solutions for industry, retail, and agriculture.",
};

export const contactInfo = {
  email: "info@blueprintplastics.co.za",
  phone: "+27 64 086 6890",
  addressLine: "Johannesburg, Gauteng, South Africa",
  hours: "Monday–Friday, 08:00–17:00",
};

export const hero = {
  headline: "Precision Plastics, Engineered for Every Industry",
  subheadline:
    "Blueprint Plastics & Packaging manufactures and supplies high-quality plastic bags, sheeting, tubing, and specialty products — custom-built to your exact specifications.",
  ctaPrimary: "Explore Our Products",
  ctaSecondary: "Request a Quote",
};

export const trustStats = [
  {
    primary: "35+",
    secondary: "Years",
    caption: "In the Industry",
  },
  {
    primary: "5",
    secondary: "Product Categories",
    caption: "Available",
  },
  {
    primary: "Custom Sizes",
    secondary: "",
    caption: "To Your Specs",
  },
  {
    primary: "Wholesale & Retail",
    secondary: "",
    caption: "We Serve All",
  },
];

export const whyChooseUs = {
  title: "Why Industry Leaders Choose Blueprint",
  features: [
    {
      icon: "CheckCircle",
      text: "Custom manufactured to exact specifications",
    },
    {
      icon: "Truck",
      text: "Supply to individuals, businesses, wholesalers, retailers & government",
    },
    {
      icon: "Factory",
      text: "In-house manufacturing ensuring quality control",
    },
    {
      icon: "Ruler",
      text: "Wide dimension ranges across all product lines",
    },
    {
      icon: "ShieldCheck",
      text: "Agricultural products with UV protection up to 10 years",
    },
    {
      icon: "Phone",
      text: "Dedicated sales support team",
    },
  ],
};

export const bottomCta = {
  headline: "Ready to place an order?",
  subtext:
    "Tell us what you need — our team will respond with options, lead times, and pricing.",
  button: "Contact Us Today",
};

export const sectionTitles = {
  productRange: "Our Product Range",
  productsOverview: "Our Products",
};

export const productsPageIntro =
  "Explore our categories — each delivers custom manufacturing backed by disciplined quality controls and dependable lead times for industrial procurement teams.";

/** @typedef {{ id: string, slug: string, path: string, iconName: string, name: string, shortDescription: string, gridLines: string[], fullDescription: string, imageSrc?: string, imageAlt?: string }} ProductCategory */

/** @type {ProductCategory[]} */
export const productCategories = [
  {
    id: "bags",
    slug: "bags",
    path: "/products/bags",
    iconName: "Package",
    imageSrc: "/assets/products/bags.jpg",
    imageAlt: "Plastic bags",
    name: "Plastic Bags",
    shortDescription:
      "Virgin & recycled bags, mattress bags, carry bags, refuse bags, and custom printed bags.",
    gridLines: [
      "Virgin & recycled bags, mattress bags, carry bags, refuse bags,",
      "and custom printed bags.",
    ],
    fullDescription:
      "Plastic bags engineered for industrial, retail, and food-contact applications—from virgin clarity to heavy-duty recycled options and full-colour printing.",
  },
  {
    id: "sheeting",
    slug: "sheeting",
    path: "/products/sheeting",
    iconName: "Layers",
    imageSrc: "/assets/products/sheeting.jpg",
    imageAlt: "Plastic sheeting film",
    name: "Plastic Sheeting",
    shortDescription:
      "LDPE/HDPE/BOPP sheeting, shrink wrap, bubblewrap, pallet wrap, UV-stabilised options.",
    gridLines: [
      "LDPE/HDPE/BOPP sheeting, shrink wrap, bubblewrap, pallet wrap,",
      "UV-stabilised options.",
    ],
    fullDescription:
      "Wide-width sheeting and films for packaging, construction, bundling, and outdoor protection—including UV-stabilised grades for demanding environments.",
  },
  {
    id: "tubing",
    slug: "tubing",
    path: "/products/tubing",
    iconName: "Cylinder",
    imageSrc: "/assets/products/tubing.jpeg",
    imageAlt: "Plastic tubing",
    name: "Plastic Tubing",
    shortDescription:
      "Virgin & recycled tubing, furniture wrap, and ice lolly tubing in custom dimensions.",
    gridLines: [
      "Virgin & recycled tubing, furniture wrap, and ice lolly tubing",
      "in custom dimensions.",
    ],
    fullDescription:
      "Custom-extruded tubing for furniture protection, food applications, and general industrial use—available in virgin and recycled materials.",
  },
  {
    id: "specialty",
    slug: "specialty",
    path: "/products/specialty",
    iconName: "FlaskConical",
    imageSrc: "/assets/products/specialty.jpg",
    imageAlt: "Specialty plastic packaging",
    name: "Specialty Products",
    shortDescription:
      "Printed polony casings, micro perforated bags — precision-crafted specialty solutions.",
    gridLines: [
      "Printed polony casings, micro perforated bags —",
      "precision-crafted specialty solutions.",
    ],
    fullDescription:
      "Precision specialty solutions including multi-colour printed casings and micro-perforated films for performance-driven packaging.",
  },
  {
    id: "agricultural",
    slug: "agricultural",
    path: "/products/agricultural",
    iconName: "Sprout",
    imageSrc: "/assets/products/agricultural.jpg",
    imageAlt: "Agricultural mulch film",
    name: "Agricultural Products",
    shortDescription:
      "Mulch film, silage wrap, greenhouse sheeting, and silo grain bags for farming operations.",
    gridLines: [
      "Mulch film, silage wrap, greenhouse sheeting, and silo grain bags",
      "for farming operations.",
    ],
    fullDescription:
      "Agricultural films and bags designed for silage, greenhouse cover, grain storage, and field performance—with UV options where required.",
  },
];

/**
 * Product detail pages: specs tables and variant cards.
 * @type {Record<string, { title: string, specs: { spec: string, value: string }[], variants: { title: string, description: string }[], contactCta?: { text: string, link: string } }>}
 */
export const productDetails = {
  bags: {
    title: "Plastic Bags",
    specs: [
      { spec: "Width", value: "50 mm – 2,450 mm" },
      { spec: "Length", value: "80 mm – 30,000 mm" },
      { spec: "Micron", value: "8 µm – 500 µm" },
    ],
    variants: [
      {
        title: "Virgin Bags",
        description:
          "Clear, black, smokey and colour options. Food-safe and industrial grade.",
      },
      {
        title: "Recycled Bags",
        description:
          "Eco-conscious option. Black, smokey, and colour variants available.",
      },
      {
        title: "Mattress Bags",
        description:
          "Heavy-duty protection for mattresses during storage and transport.",
      },
      {
        title: "Shrouds",
        description:
          "Custom-sized pallet and product shrouds for full coverage protection.",
      },
      {
        title: "Carry Bags",
        description:
          "Retail and industrial carry bags in various sizes and thicknesses.",
      },
      {
        title: "Refuse Bags",
        description: "Heavy-duty refuse and waste management bags.",
      },
      {
        title: "Printed Bags",
        description:
          "Custom printed bags with your branding — up to full colour.",
      },
    ],
    contactCta: {
      text: "Need a custom bag spec? Contact our team.",
      link: "/contact",
    },
  },
  sheeting: {
    title: "Plastic Sheeting",
    specs: [
      { spec: "Width", value: "50 mm – 2,950 mm" },
      { spec: "Micron", value: "20 µm – 500 µm" },
    ],
    variants: [
      {
        title: "Clear LDPE/HDPE/BOPP Sheeting",
        description:
          "Virgin and recycled options for packaging and protection.",
      },
      {
        title: "Construction / Painting Sheeting",
        description:
          "Black and green sheeting with Agrement Certification.",
      },
      {
        title: "Drop Sheets",
        description:
          "Lightweight sheeting for painting and surface protection.",
      },
      {
        title: "Form Fill & Seal (FFS)",
        description:
          "Vertical and horizontal FFS film for automated packaging lines.",
      },
      {
        title: "Shrink Wrap",
        description:
          "Heat-activated shrink film for tight product bundling.",
      },
      {
        title: "Pallet Wrap / Stretch Wrap / Cling Wrap",
        description:
          "Load containment and pallet stabilisation.",
      },
      {
        title: "Bubblewrap",
        description:
          "Protective cushioning for fragile items in transit.",
      },
      {
        title: "UV Stabilised Sheeting",
        description:
          "Up to 10 years UV protection for outdoor applications.",
      },
      {
        title: "Barrier Tapes",
        description:
          "Red/White and Black/Yellow barrier tapes. Available in 100 M or 500 M rolls.",
      },
    ],
  },
  tubing: {
    title: "Plastic Tubing",
    specs: [
      { spec: "Width", value: "50 mm – 2,450 mm" },
      { spec: "Micron", value: "20 µm – 500 µm" },
    ],
    variants: [
      {
        title: "Virgin Tubing",
        description:
          "High-clarity, food-grade and industrial tubing in custom dimensions.",
      },
      {
        title: "Recycled Tubing",
        description:
          "Cost-effective recycled plastic tubing for general applications.",
      },
      {
        title: "Furniture Wrap (Smokey)",
        description:
          "Protective smokey tubing for furniture transport and storage.",
      },
      {
        title: "Ice Lolly Tubing",
        description:
          "Food-safe clear tubing purpose-built for ice lolly production.",
      },
    ],
  },
  specialty: {
    title: "Specialty Products",
    specs: [],
    variants: [
      {
        title: "Printed Polony Casing",
        description:
          "Up to 10-colour quality printing. Available as flat rolls or shirred. Width: 25 mm – 230 mm. Thickness: 30 – 70 micron.",
      },
      {
        title: "Micro Perforated Bags",
        description:
          "Precision micro-perforated bags for produce and food packaging, allowing optimal airflow.",
      },
    ],
  },
  agricultural: {
    title: "Agricultural Products",
    specs: [],
    variants: [
      {
        title: "Mulch Film",
        description:
          "Agricultural mulch film for weed suppression and soil temperature regulation.",
      },
      {
        title: "Silage Film / Fodder Wrap",
        description:
          "Specifications: 750 mm × 1,500 m × 23 or 25 micron. Available in green or white.",
      },
      {
        title: "Greenhouse Sheeting",
        description:
          "Up to 10 years UV protection. Designed for cucumber shrink and general greenhouse applications.",
      },
      {
        title: "Silo Grain Bags",
        description:
          "100% co-extruded virgin material. Black inside, white outside for temperature management. Standard: 12 ft diameter × 150 m × 240 micron. Custom sizes available.",
      },
    ],
  },
};

export const aboutContent = {
  storyTitle: "Our story",
  keyFactsTitle: "Key facts",
  milestonesTitle: "Milestones",
  milestonesSubtitle:
    "A snapshot of our growth trajectory (placeholder milestones — swap in your dated history).",
  valuesTitle: "Team values",
  story:
    "Blueprint Plastics & Packaging is a South African plastic manufacturing and wholesale company committed to quality, precision, and service. We supply to individuals, businesses, wholesalers, retailers, government departments, and manufacturers across Southern Africa. Every product is manufactured to your exact specifications and requirements.",
  facts: [
    { label: "Founded", value: "—" },
    { label: "Sectors Served", value: "Industrial, retail, agricultural & more" },
    { label: "Product Lines", value: "Bags, sheeting, tubing, specialty, agricultural" },
    { label: "Custom Manufacturing", value: "Yes" },
  ],
  values: [
    { title: "Quality", description: "Materials and processes built for consistency and repeatability." },
    { title: "Precision", description: "Manufacturing to tight tolerances and documented specifications." },
    { title: "Service", description: "Responsive support from enquiry through to delivery." },
  ],
};

export const milestones = [
  { year: "—", title: "Company established", description: "Placeholder milestone — update with your founding story." },
  { year: "—", title: "Expanded manufacturing", description: "Placeholder — key capability or facility milestone." },
  { year: "—", title: "National supply footprint", description: "Placeholder — distribution and customer segments." },
  { year: "Today", title: "Custom solutions at scale", description: "Serving manufacturers, retailers, and agricultural operations across Southern Africa." },
];

export const faqItems = [
  {
    q: "What is the minimum order quantity?",
    a: "MOQs vary by product line, material, and run size. Share your spec and volume and we will confirm the best option for your application.",
  },
  {
    q: "Can you manufacture custom sizes?",
    a: "Yes — we manufacture to your dimensions and performance requirements across multiple product categories. Provide width, length/gauge, material intent, and end-use and we will advise feasibility.",
  },
  {
    q: "Do you supply to individuals or only businesses?",
    a: "We supply individuals, businesses, wholesalers, retailers, and government — from single queries to ongoing supply programs.",
  },
  {
    q: "What plastic materials do you work with?",
    a: "We work with common polyethylenes and films used in bags, sheeting, and tubing (including LDPE/HDPE/BOPP where applicable), with food-grade and industrial grades available depending on the product.",
  },
  {
    q: "Do you offer printed bags or custom branding?",
    a: "Yes — we offer custom printed bags and branding options. Share artwork, colours, and placement requirements for a detailed quote.",
  },
  {
    q: "What is the lead time for custom orders?",
    a: "Lead times depend on material availability, complexity, and current production schedule. We will provide an estimated timeline with your quote.",
  },
  {
    q: "Do you deliver nationally?",
    a: "We can arrange delivery across South Africa subject to order size and destination. Ask our team for options and costs.",
  },
  {
    q: "What is the difference between LDPE, HDPE, and BOPP sheeting?",
    a: "LDPE is flexible and tough for general packaging; HDPE is stiffer and stronger for heavier-duty uses; BOPP offers clarity and stiffness for certain print and film applications. We can recommend the best fit for your process.",
  },
  {
    q: "Do your agricultural products come with UV protection?",
    a: "Select agricultural films are available with UV stabilisation options (including long-life greenhouse applications). Confirm your outdoor exposure requirements when requesting a quote.",
  },
  {
    q: "How do I request a quote?",
    a: "Use the contact form with your product category, dimensions, quantities, and delivery location. A member of our sales team will respond with next steps.",
  },
];

export const contactForm = {
  labels: {
    name: "Full name",
    company: "Company name",
    email: "Email",
    phone: "Phone number",
    category: "Product category",
    categoryPlaceholder: "Select product category",
    message: "Message / requirements",
    submit: "Send Enquiry",
    sending: "Sending…",
    categoryError: "Select a category",
    messageError:
      "Please provide at least 20 characters describing your requirements.",
    successTitle: "Enquiry sent",
    successBody:
      "Thank you — we have received your details. A member of our team will respond shortly.",
  },
  aside: {
    subtitle: "Direct contact channels",
    emailLabel: "Email",
    phoneLabel: "Phone",
    addressLabel: "Address",
    hoursLabel: "Hours",
  },
  categories: [
    { value: "bags", label: "Bags" },
    { value: "sheeting", label: "Sheeting" },
    { value: "tubing", label: "Tubing" },
    { value: "specialty", label: "Specialty Products" },
    { value: "agricultural", label: "Agricultural" },
    { value: "other", label: "Other" },
  ],
};

export const uiStrings = {
  skipToContent: "Skip to main content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  productsNav: "Products",
  requestQuote: "Request a Quote",
  exploreProducts: "Explore Our Products",
  viewProducts: "View Products →",
  breadcrumbHome: "Home",
  pageNotFound: "Page not found",
  pageNotFoundBody:
    "The page you are looking for does not exist or has been moved.",
  backHome: "Back to home",
  proudlySouthAfrican: "Proudly South African",
  copyright: (year) => `© ${year} ${company.name}. All rights reserved.`,
  quickLinks: "Quick Links",
  productCategoriesFooter: "Product Categories",
  contact: "Contact",
  followUs: "Connect",
  aboutFaq: "FAQ",
  aboutPageTitle: "About Us",
  faqPageTitle: "Frequently asked questions",
  contactPageTitle: "Contact Us",
  specificationsTitle: "Specifications",
  /** @param {string} productTitle */
  productVariantsAria: (productTitle) =>
    `Product variants for ${productTitle}`,
};
