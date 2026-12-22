/**
 * CENTRAL SITE CONFIGURATION
 * Edit this file to update brand details, contact links, navigation,
 * footer links, and default SEO metadata across the entire website.
 */

export const site = {
  brand: {
    name: 'Cup2Eat',
    tagline: 'Sip It. Savour It. Eat the Cup.',
    shortDescription:
      'Crisp, leak-proof edible cups baked from wholesome plant-based grains — built for cafes, ice-cream shops, weddings, and zero-waste events.',
    foundedYear: 2023,
    logoAlt: 'Cup2Eat leaf and cup mark',
    siteUrl: 'https://cup2eat.com',
  },

  contact: {
    phoneDisplay: '+91 98765 43210',
    phoneHref: 'tel:+919876543210',
    // Digits only with country code (no +, spaces, or dashes)
    whatsappNumber: '919876543210',
    whatsappDefaultMessage:
      'Hi Cup2Eat! I would like to know more about ordering edible cups.',
    email: 'hello@cup2eat.com',
    salesEmail: 'bulk@cup2eat.com',
    addressLines: [
      'Cup2Eat Bakery & Studio',
      '42 Greenleaf Industrial Estate, Indiranagar',
      'Bengaluru, Karnataka 560038, India',
    ],
    hours: 'Mon – Sat: 9:00 AM – 6:30 PM IST',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=77.6285%2C12.9635%2C77.6545%2C12.9835&layer=mapnik&marker=12.9735%2C77.6415',
    mapLabel: 'Cup2Eat Bakery & Studio location map in Indiranagar, Bengaluru',
    mapLink: 'https://www.openstreetmap.org/?mlat=12.9735&mlon=77.6415#map=16/12.9735/77.6415',
  },

  social: [
    { label: 'Instagram', href: 'https://instagram.com/cup2eat', icon: 'Instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/cup2eat', icon: 'Linkedin' },
    { label: 'Facebook', href: 'https://facebook.com/cup2eat', icon: 'Facebook' },
    { label: 'YouTube', href: 'https://youtube.com/@cup2eat', icon: 'Youtube' },
  ],

  nav: {
    links: [
      { label: 'Home', to: '/' },
      { label: 'Products', to: '/products' },
      { label: 'About', to: '/about' },
      { label: 'Bulk Orders', to: '/contact' },
    ],
    ctaLabel: 'Get Bulk Quote',
    ctaTo: '/contact',
    mobileMenuOpenLabel: 'Open navigation menu',
    mobileMenuCloseLabel: 'Close navigation menu',
    skipToContentLabel: 'Skip to main content',
  },

  floatingWhatsApp: {
    label: 'Chat on WhatsApp',
    tooltip: 'Order on WhatsApp',
    ariaLabel: 'Order or enquire on WhatsApp',
  },

  footer: {
    columns: [
      {
        heading: 'Explore',
        links: [
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: 'About Our Story', to: '/about' },
          { label: 'Bulk Orders & Contact', to: '/contact' },
        ],
      },
      {
        heading: 'Popular Cups',
        links: [
          { label: 'Espresso Wafer (60 ml)', to: '/products/espresso-wafer' },
          { label: 'Classic Vanilla Oat (120 ml)', to: '/products/classic-vanilla-oat' },
          { label: 'Dark Cocoa Mocha (180 ml)', to: '/products/dark-cocoa-mocha' },
          { label: 'Sample Tasting Box', to: '/products/tasting-box' },
        ],
      },
    ],
    contactHeading: 'Get in Touch',
    sustainabilityNote: '100% plastic-free, vegan-friendly, zero-waste baking.',
    copyrightSuffix: 'All rights reserved.',
    madeWithLabel: 'Baked fresh for a cleaner planet.',
  },

  seo: {
    defaultTitle: 'Cup2Eat — Edible, Zero-Waste Cups for Cafes & Events',
    titleTemplate: '%s | Cup2Eat',
    defaultDescription:
      'Replace single-use plastic and paper cups with crisp, leak-proof edible cups. Loved by specialty cafes, gelato shops, weddings, and eco-conscious events.',
    defaultImage: '/images/hero-cup.jpg',
    twitterHandle: '@cup2eat',
    locale: 'en_IN',
    organization: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Cup2Eat',
      url: 'https://cup2eat.com',
      logo: 'https://cup2eat.com/favicon.svg',
      email: 'hello@cup2eat.com',
      telephone: '+91-98765-43210',
      description:
        'Eco-friendly edible cups crafted from natural grains for cafes, dessert parlors, and events.',
      sameAs: [
        'https://instagram.com/cup2eat',
        'https://linkedin.com/company/cup2eat',
        'https://facebook.com/cup2eat',
      ],
    },
  },
};
