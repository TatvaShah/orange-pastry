import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Orange Pastry",
  shortName: "Orange Pastry",
  tagline: "Homemade Nigerian meat pies, puff puff, egg rolls and sausage rolls from an Oshawa home baker, with delivery across the GTA.",
  category: "Nigerian meat pies and snacks",
  schemaType: "Bakery",
  area: "Oshawa, ON",
  siteUrl: "https://orange-pastry-ca.vercel.app",

  theme: {
    preset: "warm-food",
    colors: { accent: "#e2701e" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Nigerian meat pies and snacks in Oshawa",
    headline: "Tasty Nigerian meat pies, baked at home",
    subhead: "Orange Pastry is an Oshawa home baker making tasty Nigerian meat pies for home, school, work and events, plus puff puff, egg rolls and beef sausage rolls. Delivery is available within the GTA. Order on WhatsApp or send a DM.",
    primaryCta: { label: "Order now", href: "https://wa.me/19054422153" },
    images: [
      { src: "/images/post-1.jpg", alt: "Pack of meat pies, sausage rolls and puff puff", width: 1215, height: 2160 },
      { src: "/images/post-3.jpg", alt: "Chicken pies cooling on a rack", width: 1206, height: 2144 },
      { src: "/images/post-2.jpg", alt: "Golden puff puff", width: 1215, height: 2160 },
    ],
    secondaryCta: { label: "See the bakes", href: "#gallery" },
  },

  highlights: [
    "Nigerian meat pies",
    "Puff puff and small chops",
    "Oshawa home baker",
    "Delivery within the GTA",
    "Order on WhatsApp or by DM",
  ],

  about: {
    title: "Baked with love in Oshawa",
    body: [
      "Orange Pastry is a home baker in Oshawa making tasty Nigerian meat pies for home, school, work and events.",
      "Alongside meat pies and chicken pies, we make puff puff, egg rolls and beef sausage rolls, packed up for snacks and gatherings. Delivery is available within the GTA.",
    ],
    image: { src: "/images/post-6.jpg", alt: "Beef sausage rolls on a baking tray", width: 1206, height: 2144 },
  },

  menu: {
    label: "Menu",
    title: "What we bake",
    variant: "list",
    showPrices: false,
    priceNote: "Order on WhatsApp or send a DM to ask about prices.",
    groups: [
      {
        title: "Pies and rolls",
        items: [
          { name: "Nigerian meat pies", description: "Tasty meat pies for home, school, work and events." },
          { name: "Chicken pies", description: "Golden crust with a chicken filling." },
          { name: "Beef sausage rolls", description: "Made with love and baked to perfection." },
          { name: "Egg rolls", description: "Available in packs of 3." },
        ],
      },
      {
        title: "Snacks and packs",
        items: [
          { name: "Puff puff", description: "Authentic, golden puff puff." },
          { name: "Premium packs", description: "Packs of meat pies, sausage rolls and puff puff." },
          { name: "Small chops", description: "Small chops for events." },
        ],
      },
    ],
    footnote: "Delivery available within the GTA.",
  },

  gallery: {
    title: "Fresh from the oven",
    items: [
      { src: "/images/post-1.jpg", width: 1215, height: 2160, alt: "Pack of meat pies, sausage rolls and puff puff", caption: "Premium pack", href: "https://www.instagram.com/p/Db4CAoPxSfV/" },
      { src: "/images/post-3.jpg", width: 1206, height: 2144, alt: "Chicken pies on a cooling rack", caption: "Chicken pies", href: "https://www.instagram.com/p/DbrP-gcRyg2/" },
      { src: "/images/post-2.jpg", width: 1215, height: 2160, alt: "Golden puff puff", caption: "Puff puff", href: "https://www.instagram.com/p/DbwQsD0xoYn/" },
      { src: "/images/post-5.jpg", width: 4096, height: 4096, alt: "Packs of egg rolls", caption: "Egg rolls", href: "https://www.instagram.com/p/DbgTZbKEZzG/" },
      { src: "/images/post-6.jpg", width: 1206, height: 2144, alt: "Beef sausage rolls", caption: "Sausage rolls", href: "https://www.instagram.com/p/Dbb_mXWxN1u/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "orange_pastry_",
    embeds: ["https://www.instagram.com/p/Db4CAoPxSfV/", "https://www.instagram.com/p/DbrP-gcRyg2/", "https://www.instagram.com/p/DbwQsD0xoYn/"],
  },

  order: {
    label: "Order",
    title: "Order your meat pies",
    intro: "Order on WhatsApp or send a DM. Delivery is available within the GTA.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Orange Pastry! I would like to place an order.\nItems:\nDate:\nDelivery or pickup:",
    links: [
      { label: "Order on WhatsApp", href: "https://wa.me/19054422153" },
      { label: "DM to order", href: "https://ig.me/m/orange_pastry_" },
    ],
    note: "Oshawa, ON. Delivery available within the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Order on WhatsApp at 905-442-2153 or send a DM." },
    { q: "Do you deliver?", a: "Yes, delivery is available within the GTA." },
    { q: "What do you make?", a: "Nigerian meat pies, chicken pies, puff puff, egg rolls, beef sausage rolls and small chops for events." },
  ],

  contact: {
    title: "Contact",
    area: "Oshawa, ON",
    phone: "905-442-2153",
    socials: [
    ],
  },

  seo: {
    title: "Orange Pastry | Nigerian meat pies in Oshawa",
    description: "Homemade Nigerian meat pies, chicken pies, puff puff, egg rolls and sausage rolls from an Oshawa home baker. Delivery within the GTA. Order on WhatsApp or DM.",
    keywords: ["Nigerian meat pie Oshawa", "meat pie Durham", "puff puff Oshawa", "Nigerian snacks GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
