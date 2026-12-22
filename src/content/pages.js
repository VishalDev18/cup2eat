/**
 * SECONDARY PAGES CONTENT
 * About page, Bulk Orders / Contact page, and 404 page copy.
 */

export const aboutPage = {
  seo: {
    title: 'About Us — Our Story & Sustainability Promise',
    description:
      'Learn how Cup2Eat turns simple whole grains into crisp, zero-waste edible cups for cafes, ice-cream shops, and events.',
  },
  hero: {
    eyebrow: 'Our Story',
    title: 'We believe the best cup is the one that never hits the bin.',
    subtitle:
      'Cup2Eat started after counting 600 discarded "compostable" paper cups overflowing from a single weekend coffee festival. We asked a simpler question: what if the cup was part of the treat?',
    image: '/images/about-story.jpg',
    imageAlt: 'Artisan baker hands holding a wooden tray of freshly baked golden Cup2Eat edible oat cups',
  },
  mission: {
    eyebrow: 'Mission & Values',
    title: 'Baking better habits into everyday rituals.',
    cards: [
      {
        icon: 'Sprout',
        title: 'Waste-Free By Design',
        description:
          'Millions of plastic-lined cups are trashed every hour. We engineer edible vessels that remove the waste problem before a drink is even poured.',
      },
      {
        icon: 'Heart',
        title: 'Honest Pantry Craft',
        description:
          'We bake like artisan cookie makers, not packaging factories — selecting recognizable grains, natural spices, and zero synthetic sealants.',
      },
      {
        icon: 'Users',
        title: 'Built For Hospitality',
        description:
          'Sustainability only scales when it works in real service. Every cup is tested for stackability, heat resistance, crispness, and delight.',
      },
    ],
  },
  sustainability: {
    eyebrow: 'Sustainability Promise',
    title: 'No hidden plastic. No greenwashing.',
    body: [
      'Most disposable paper cups contain a thin polyethylene plastic liner that makes them nearly impossible to recycle. Even bio-lined cups often require industrial composting facilities that rarely exist locally.',
      'Cup2Eat solves that cleanly: our leak-resistance comes purely from slow-baked low-moisture grain dough (and optional food-grade dark chocolate glaze). Every carton we ship uses unbleached recyclable kraft paper with minimal protective liners.',
    ],
    commitments: [
      'Zero plastic liners, paraffin wax, or synthetic coatings',
      '100% vegetarian & predominantly plant-based recipes',
      'Recyclable kraft shipping boxes and bulk sleeves',
      'Low-waste bakery production where broken trims become sample crumbs',
    ],
  },
  ingredients: {
    eyebrow: 'Simple Ingredients',
    title: 'Nothing you cannot pronounce.',
    subtitle: 'Just wholesome staples thoughtfully baked for strength, aroma, and crunch.',
    items: [
      {
        name: 'Whole Oats & Wheat',
        role: 'Structure & nutty crunch',
        detail: 'Provides rigid leak-proof walls and a comforting toasted aroma.',
      },
      {
        name: 'Unrefined Cane Sugar',
        role: 'Light balanced sweetness',
        detail: 'Subtle caramelization seals pores naturally without overpowering coffee.',
      },
      {
        name: 'Plant-Based Oils',
        role: 'Crisp oven finish',
        detail: 'Locks in texture for up to 9 months without palm oil or preservatives.',
      },
      {
        name: 'Real Cocoa & Spices',
        role: 'Natural flavor depth',
        detail: 'Dutch cocoa, vanilla extract, and Ceylon cinnamon elevate every sip.',
      },
    ],
  },
  cta: {
    eyebrow: 'Taste The Difference',
    title: 'Ready to switch your counter to edible cups?',
    subtitle: 'Order a Tasting Box or speak directly with our bakery team about custom bulk volumes.',
    primaryLabel: 'Request Bulk Quote',
    primaryTo: '/contact',
    secondaryLabel: 'Explore Products',
    secondaryTo: '/products',
  },
};

export const contactPage = {
  seo: {
    title: 'Bulk Orders & Contact',
    description:
      'Get wholesale pricing for Cup2Eat edible cups. Fill out our quick bulk enquiry form or chat with our team directly on WhatsApp.',
  },
  eyebrow: 'Bulk Orders & Contact',
  title: 'Let’s plan your zero-waste pour.',
  subtitle:
    'Tell us about your cafe, gelato shop, or upcoming event. We reply to every enquiry within one business day with tailored wholesale pricing and sample options.',
  infoHeading: 'Direct Contact',
  infoCards: [
    { icon: 'Phone', label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: 'Mail', label: 'Bulk Sales Email', value: 'bulk@cup2eat.com', href: 'mailto:bulk@cup2eat.com' },
    { icon: 'Clock', label: 'Business Hours', value: 'Mon – Sat: 9:00 AM – 6:30 PM IST' },
  ],
  addressHeading: 'Bakery & Studio',
  mapLinkLabel: 'Open larger map',
  whatsappCard: {
    title: 'Need a fast answer?',
    body: 'Send your event date and approximate cup count straight to our WhatsApp desk for quick pricing.',
    buttonLabel: 'Chat on WhatsApp',
    message: 'Hi Cup2Eat! I would like a quick bulk quote for edible cups.',
  },
  form: {
    heading: 'Request a Bulk Quote',
    subheading: 'All fields marked * are required. No spam, ever.',
    fields: {
      name: { label: 'Full Name *', placeholder: 'e.g. Meera Krishnan' },
      phone: { label: 'Phone / WhatsApp *', placeholder: 'e.g. +91 98765 43210' },
      email: { label: 'Email Address *', placeholder: 'e.g. meera@yourcafe.com' },
      businessType: {
        label: 'Business / Event Type *',
        placeholder: 'Select your use case',
        options: [
          'Cafe / Coffee Roaster',
          'Ice-Cream / Gelato Shop',
          'Wedding / Private Event',
          'Corporate Event / Conference',
          'Restaurant / Hotel',
          'Retailer / Distributor',
          'Personal / Tasting Box',
        ],
      },
      quantity: {
        label: 'Estimated Quantity *',
        placeholder: 'Select volume tier',
        options: [
          'Tasting Box (24 cups)',
          '200 – 499 cups',
          '500 – 1,999 cups',
          '2,000 – 4,999 cups',
          '5,000+ cups (Enterprise)',
        ],
      },
      message: {
        label: 'Message & Target Date *',
        placeholder: 'Share preferred cup sizes, flavors, delivery city, and when you need them...',
      },
    },
    validation: {
      nameRequired: 'Please enter your full name.',
      phoneRequired: 'Please provide a phone or WhatsApp number.',
      phoneInvalid: 'Please enter a valid phone number (at least 7 digits).',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      businessTypeRequired: 'Please choose a business or event type.',
      quantityRequired: 'Please select an estimated quantity.',
      messageRequired: 'Please add a short message about your order.',
    },
    submitLabel: 'Send Bulk Enquiry',
    submittingLabel: 'Sending Enquiry...',
    whatsappFallbackLabel: 'Send via WhatsApp Instead',
    successTitle: 'Thank you! Your enquiry is in.',
    successBody:
      'Our team has received your request and will reply within one business day with pricing and sample options.',
    sendAnotherLabel: 'Send Another Enquiry',
    errorTitle: 'Could not submit via form right now.',
    errorBody:
      'Please try again in a moment, or tap the button below to send your exact enquiry directly on WhatsApp.',
    missingEndpointNotice:
      'Form endpoint is not configured yet (set VITE_FORM_ENDPOINT). You can send your enquiry instantly via WhatsApp below.',
  },
};

export const notFoundPage = {
  seo: {
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found on Cup2Eat.',
  },
  code: '404',
  title: 'Oops — looks like someone ate this page.',
  subtitle:
    'The link you followed may be broken or moved. Head back home or explore our crisp edible cups instead.',
  primaryLabel: 'Back to Home',
  primaryTo: '/',
  secondaryLabel: 'Browse Products',
  secondaryTo: '/products',
};
