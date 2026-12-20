// Edit anything in this file to customize the site copy, links, contact details, and images.

export const siteConfig = {
  name: "Fermentis Life Sciences",
  shortName: "FLS",
  tagline:
    "Fermentis Life Sciences is a leading manufacturer and one stop solution for all nutrition, health and sports products. We strictly adhere to quality standards, efficient research and development.",
  phone: "+918796403704",
  phoneDisplay: "+91 8796403704",
  email: "pm_executive@fermentislife.com",
  whatsappNumber: "918796403704",
  copyright: "© 2026, Fermentis Life Sciences, All Rights Reserved.",
  socials: {
    facebook: "https://www.facebook.com/fermentislifesciences",
    twitter: "https://x.com/fermentislife",
    linkedin: "https://www.linkedin.com/company/fermentis-lifesciences",
    instagram: "https://www.instagram.com/fermentis_lifesciences/",
  },
  units: [
    {
      label: "UNIT 1",
      shortAddress: "Plot No. 41 & 48 Sector-8, Gurugram, Haryana",
      fullAddress:
        "Plot No. 41 & 48 Sector-8, IMT Manesar, Gurugram, Haryana, 122051",
      mapUrl: "https://maps.app.goo.gl/D1JApHTHVwGwm9TWA",
    },
    {
      label: "UNIT 2",
      shortAddress: "Plot No. 59, Sector-5, IMT Manesar Gurugram",
      fullAddress: "Plot No. 59, Sector-5, IMT Manesar Gurugram 122052",
      mapUrl: "https://maps.app.goo.gl/D1JApHTHVwGwm9TWA",
    },
    {
      label: "UNIT 3",
      shortAddress: "Plot No. 22, Sector 8, IMT, Manesar, Gurugram",
      fullAddress:
        "Plot No. 22, Sector 8, IMT, Manesar, Gurugram, Haryana, 122051",
      mapUrl: "https://maps.app.goo.gl/D1JApHTHVwGwm9TWA",
    },
  ],
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  {
    label: "Custom Manufacturing",
    href: "#manufacturing",
    children: [
      { label: "Tablet Manufacturers", href: "#tablets" },
      { label: "Capsule Manufacturers", href: "#capsules" },
      { label: "Powder Manufacturers", href: "#powders" },
      { label: "Softgel Manufacturers", href: "#softgels" },
      { label: "Gummy Manufacturers", href: "#gummies" },
      { label: "Liquid Capsule Manufacturers", href: "#liquids" },
    ],
  },
  {
    label: "Specialty Manufacturing",
    href: "#private-label",
    children: [
      { label: "Ashwagandha Manufacturers", href: "#private-label" },
      { label: "Amino Acid Manufacturers", href: "#private-label" },
      { label: "Biotin Manufacturers", href: "#private-label" },
      { label: "CoQ10 Manufacturers", href: "#private-label" },
      { label: "Collagen Manufacturers", href: "#private-label" },
      { label: "Curcumin Manufacturers", href: "#private-label" },
      { label: "Health Supplement Manufacturers", href: "#private-label" },
      { label: "Glucosamine Manufacturers", href: "#private-label" },
      { label: "Herbal Manufacturers", href: "#private-label" },
      { label: "Keto Supplement Manufacturers", href: "#private-label" },
      { label: "Whey Protein Manufacturers", href: "#private-label" },
      { label: "Prenatal Vitamin Manufacturers", href: "#private-label" },
      { label: "Probiotic Manufacturers", href: "#private-label" },
      { label: "Protein Powder Manufacturers", href: "#private-label" },
      { label: "Skincare Supplement Manufacturers", href: "#private-label" },
      { label: "Vitamin Manufacturers", href: "#private-label" },
      { label: "Vegan Protein Manufacturers", href: "#private-label" },
      { label: "Weight Loss Supplement Manufacturers", href: "#private-label" },
    ],
  },
  { label: "Fulfilment", href: "#process" },
  { label: "Contact Us", href: "#quote" },
  { label: "GMP", href: "#about" },
  { label: "B2G", href: "#quote" },
];

export const heroContent = {
  eyebrow: "Nutraceutical Manufacturers in India",
  title: "Your Ideal Partner in Creating Highest Quality Nutraceutical Products",
  subtitle:
    "Fermentis Life Sciences is a leading manufacturer and one stop solution for all nutrition, health and sports products. We strictly adhere to quality standards, efficient research and development.",
  primaryCta: { label: "Request a Quote", href: "#quote" },
  secondaryCta: { label: "About Us", href: "#about" },
  backgroundImage: "/images/hero-bg.jpg",
  backgroundVideoSrc: "/videos/hero-bg.mp4",
};

export const serviceHighlights = [
  {
    title: "Contract manufacturing",
    description:
      "We assist you from R&D, technical expertise to the final production and packaging. We provide customized solutions.",
    cta: "Read More",
    href: "#quote",
    iconImage: "/images/service-contract.png",
    bgColor: "#f58634",
  },
  {
    title: "Advance formulations",
    description:
      "If you are looking for generic and trending products, we have a stock of customized private label formulations.",
    cta: "Read More",
    href: "#private-label",
    iconImage: "/images/service-formulations.png",
    bgColor: "#f4a166",
  },
  {
    title: "Eye-catching packaging solutions",
    description:
      "We provide clean and impressive packaging solutions for your products so that it can stand out on those shelves.",
    cta: "Read More",
    href: "#quote",
    iconImage: "/images/service-packaging.png",
    bgColor: "#f58634",
  },
];

export const aboutContent = {
  eyebrow: "Who We Are",
  title: "Your Ideal Partner",
  description:
    "FLS is a leading supplement manufacturer in India. Located in Gurgaon, we are the best partner in terms of geography. We have an amazing facility for creating any type of nutraceutical formulation. We follow all the necessary domestic and international standards. We understand this industry more than anyone. Join hands with us to create your own amazing brand.",
  cta: { label: "Read More", href: "#quote" },
  image: "/images/tablet-manufacturing.jpg",
  videoUrl: "https://youtu.be/nvvXBtgAD0c",
};

export const stats = [
  { value: 22, suffix: "+", label: "Scientists Working" },
  { value: 146, suffix: "+", label: "Everyday Raw Material" },
  { value: 388, suffix: "+", label: "Clients" },
  { value: 1280, suffix: "+", label: "Everyday Products Manufacturing" },
];

export const processContent = {
  eyebrow: "How It Works",
  title: "Our Process",
  subtitle:
    "So are you interested in creating a new product without the burden of the entire manufacturing process? Here’s how you can do it in a few easy steps.",
  steps: [
    {
      step: "01",
      badge: "Step 01",
      title: "Research",
      accent: "#ce792f",
      description:
        "You can do research on trending products and tell us about the kind of product you would like to create. You can also refer to our resources for the same.",
    },
    {
      step: "02",
      badge: "Step 02",
      title: "Reach out",
      accent: "#29b246",
      description:
        "After picking the product, you can reach out to us. You can select from our range of private label products or let us know if you have an entirely different idea. Our executive will take care of everything and give you all the necessary information.",
    },
    {
      step: "03",
      badge: "Step 03",
      title: "Formula approval",
      accent: "#29b246",
      description:
        "Once you have wished for what you desire, our team will work around the clock to create an ideal formulation for you. We keep working until you are satisfied with the outcome.",
    },
    {
      step: "04",
      badge: "Step 04",
      title: "All set",
      accent: "#ce792f",
      description:
        "Sit back and wait as we execute your dream idea into reality.",
    },
  ],
};

export interface DosageForm {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  listTitle: string;
  points: string[];
  image: string;
  video: string;
}

export const manufacturingSection = {
  eyebrow: "We Do",
  title: "Custom Manufacturing",
  description:
    "Fermentis Life Sciences has extensive experience producing nutraceuticals and health supplements in a number of dose formats. Depending on the type of dosage form, we employ different procedures to prepare it.",
  introImage: "/images/custom-mfg-bg.jpg",
  cta: { label: "Read More", href: "#quote" },
  items: [
    {
      id: "tablets",
      title: "Tablet Manufacturing",
      shortLabel: "Tablets",
      description:
        "Tablets are basically compressed powder that can be formed into any desired shape of choice. When compared to capsules, a tablet has the advantage of being able to pack more powder into a smaller pill.",
      listTitle: "These are the tablets we make:",
      points: [
        "Direct compressed tablets",
        "Wet granulation process",
        "Dry granulation process",
        "Coated tablets",
      ],
      image: "/images/tablets.jpg",
      video: "/videos/tablets.mp4",
    },
    {
      id: "capsules",
      title: "Capsule Manufacturing",
      shortLabel: "Capsules",
      description:
        "Capsules are easy to dissolve and can hold pellets and powdered blends very nicely. They are ideal for micronutrient requirements. The shell can be produced from a variety of materials, including gelatin or a vegetarian-friendly formulation.",
      listTitle: "We manufacture these types of capsules:",
      points: [
        "Capsules with natural extracts",
        "Wet & dry granulated capsules",
        "Vegetarian capsules",
        "Capsule filling",
      ],
      image: "/images/capsules.jpg",
      video: "/videos/capsules.mp4",
    },
    {
      id: "powders",
      title: "Powdered blends",
      shortLabel: "Powders",
      description:
        "These can be consumed in milk or water. There are various products that can be made into powdered blends like protein powders, shakes, and health drinks to name a few.",
      listTitle: "The process is as follows:",
      points: [
        "Raw material collection",
        "Blending them into a homogenous mixture",
        "Filling it into ideal packaging material",
        "Labelling and sealing",
      ],
      image: "/images/powder.jpg",
      video: "/videos/powder.mp4",
    },
    {
      id: "gummies",
      title: "Gummies",
      shortLabel: "Gummies",
      description:
        "These are the latest trends in the nutraceutical industry. It is easy and yummy.",
      listTitle: "Following is the process:",
      points: [
        "Ingredient mixing homogeneously",
        "Transferring to desirable shape",
        "Cooling",
        "Unmolding",
        "Packing into bottles",
      ],
      image: "/images/gummies.jpg",
      video: "/videos/gummies.mp4",
    },
    {
      id: "liquids",
      title: "Liquids",
      shortLabel: "Liquids",
      description:
        "These are perfect for on-the-go shots for products like proteins, amino acids or even energy water.",
      listTitle: "The process for liquids is:",
      points: [
        "Blending of all the ingredients into a homogenous mixture",
        "Heating or cooling according to the product requirement",
        "Bottling it into ideal packaging material",
        "Testing and bulk packaging",
      ],
      image: "/images/liquids.jpg",
      video: "/videos/liquids.mp4",
    },
    {
      id: "softgels",
      title: "Softgel Manufacturing",
      shortLabel: "Softgels",
      description:
        "Softgels can be adjusted in terms of shape, colour, and size to fit your needs. Softgels encapsulate liquids rather than powder, resulting in greater absorbability.",
      listTitle: "The process includes:",
      points: [
        "Gelatin Filling & Encapsulation",
        "Fill Material Preparation",
        "Drying Tunnel Cleaning",
        "Final Inspection",
        "Tumble Drying",
      ],
      image: "/images/softgel.jpg",
      video: "/videos/softgel.mp4",
    },
  ] satisfies DosageForm[],
};

export const privateLabelSection = {
  eyebrow: "Private Label",
  title: "See Our In Stock Private Label Supplements Here!",
  subtitle: "Find A Stock Formula — Choose from our most popular categories",
  categories: [
    {
      number: "01",
      title: "General Health & Wellness",
      summary: "Herbal extracts, multivitamins, CoQ10 & daily essentials.",
      image: "/images/cat-health-pro.jpg",
      href: "#quote",
    },
    {
      number: "02",
      title: "Sports Nutrition",
      summary: "Whey proteins, gainers, creatine & pre-workout blends.",
      image: "/images/cat-sports-pro.jpg",
      href: "#quote",
    },
    {
      number: "03",
      title: "Women - Nutrition & Wellness",
      summary: "Collagen, probiotics, prenatal & targeted daily blends.",
      image: "/images/cat-women-pro.jpg",
      href: "#quote",
    },
    {
      number: "04",
      title: "Superfoods",
      summary: "Organic greens, detox powders & nutrient-dense blends.",
      image: "/images/cat-superfoods-pro.jpg",
      href: "#quote",
    },
  ],
};

export const footerLinks = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "#about" },
    { label: "Blog", href: "#process" },
    { label: "Careers", href: "#quote" },
    { label: "Awards & Certifications", href: "#about" },
    { label: "FAQ", href: "#process" },
    { label: "Contact Us", href: "#quote" },
  ],
  manufacturing: [
    { label: "Tablet Manufacturers", href: "#tablets" },
    { label: "Capsule Manufacturers", href: "#capsules" },
    { label: "Powder Manufacturers", href: "#powders" },
    { label: "Softgel Manufacturers", href: "#softgels" },
    { label: "Gummy Manufacturers", href: "#gummies" },
    { label: "Liquid Capsule Manufacturers", href: "#liquids" },
  ],
};
