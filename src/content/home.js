/**
 * HOME PAGE CONTENT
 * Edit headlines, steps, benefits, audience cards, impact numbers,
 * testimonials, FAQs, and final CTA banner copy here.
 */

export const home = {
  seo: {
    title: 'Cup2Eat — Edible, Zero-Waste Cups for Cafes & Events',
    description:
      'Crisp, leak-proof edible cups baked from natural grains. Trusted by cafes, gelato shops, weddings, and eco-conscious events. Order on WhatsApp or request a bulk quote.',
  },

  hero: {
    badge: '100% Edible • Zero Plastic • Leak-Proof',
    headline: 'Serve drinks people remember — then eat the cup.',
    subtext:
      'Cup2Eat replaces wasteful paper and plastic cups with crisp, plant-based biscuit cups that stay firm for up to 45 minutes. Built for specialty cafes, gelato bars, weddings, and standout events.',
    primaryCta: {
      label: 'Order on WhatsApp',
      message: 'Hi Cup2Eat! I would like to order edible cups or try a Tasting Box.',
    },
    secondaryCta: {
      label: 'Get Bulk Quote',
      to: '/contact',
    },
    trustChips: [
      { icon: 'Leaf', text: 'Vegan & Plastic-Free' },
      { icon: 'Flame', text: 'Holds Hot & Cold 45+ Min' },
      { icon: 'PackageCheck', text: 'Fast Bulk Dispatch' },
    ],
    image: '/images/hero-cup.jpg',
    imageAlt: 'Golden toasted oat Cup2Eat edible coffee cup filled with cappuccino and latte art on a cream stone pedestal',
    floatingCardTop: {
      value: '45+ min',
      label: 'Leak-proof crunch',
      icon: 'ShieldCheck',
    },
    floatingCardBottom: {
      value: '0% plastic',
      label: 'Pure baked grains',
      icon: 'Sprout',
    },
  },

  howItWorks: {
    eyebrow: 'How It Works',
    title: 'Three delicious steps to zero waste.',
    subtitle:
      'No new equipment, no rinsing stations, and zero extra bin liners. Just pour, serve, and watch guests smile.',
    steps: [
      {
        number: '01',
        icon: 'Coffee',
        title: 'Pour Your Drink or Scoop',
        description:
          'Fill with hot espresso, frothy cappuccino, iced chai, or two scoops of gelato. Our baked grain wall handles temperatures from -5°C to 85°C.',
      },
      {
        number: '02',
        icon: 'Sparkles',
        title: 'Sip, Savour & Snap a Photo',
        description:
          'Cup2Eat stays crisp and completely leak-free for up to 45 minutes — giving every guest time to enjoy their drink and share the moment.',
      },
      {
        number: '03',
        icon: 'Cookie',
        title: 'Crunch the Cup — Zero Trash',
        description:
          'Finish the last sip by eating the lightly toasted wafer cup like a cookie. Even if discarded, it naturally biodegrades in weeks.',
      },
    ],
  },

  featuredProducts: {
    eyebrow: 'Featured Cups',
    title: 'Crowd favorites ready for your counter.',
    subtitle:
      'Crafted in small bakery batches using wholesome ingredients and zero artificial wax coatings.',
    viewAllLabel: 'View All 6 Products',
    viewAllTo: '/products',
  },

  whyCup2Eat: {
    eyebrow: 'Why Cup2Eat',
    title: 'Good for the planet. Even better for business.',
    subtitle:
      'Switching to edible cups cuts single-use waste while giving your venue an unforgettable signature experience.',
    benefits: [
      {
        icon: 'Leaf',
        title: 'Truly Zero-Waste',
        description:
          'Replaces plastic-lined paper cups that clog landfills and cannot be recycled in standard municipal streams.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Leak-Proof Guarantee',
        description:
          'Slow-baked low-moisture recipe holds hot lattes and chilled desserts cleanly without softening or dripping.',
      },
      {
        icon: 'Heart',
        title: 'Clean Plant Ingredients',
        description:
          'Made with whole grains, oats, and natural flavorings — zero preservatives, zero microplastics, 100% vegetarian.',
      },
      {
        icon: 'TrendingUp',
        title: 'Organic Word-of-Mouth',
        description:
          'Guests photograph and post their edible cup automatically, driving repeat footfall and free social reach.',
      },
      {
        icon: 'Clock',
        title: '9-Month Shelf Life',
        description:
          'Vacuum-sealed moisture-barrier cartons keep every cup bakery-fresh so cafes can order comfortably in bulk.',
      },
      {
        icon: 'Award',
        title: 'Consistent Cafe Sizing',
        description:
          'Precision-molded capacities (60 ml to 220 ml) work seamlessly with espresso spouts, scoops, and event trays.',
      },
    ],
  },

  useCases: {
    eyebrow: "Who It's For",
    title: 'Designed for hosts and makers who care.',
    subtitle:
      'From neighborhood espresso bars to thousand-guest celebrations, Cup2Eat turns every pour into a conversation starter.',
    items: [
      {
        icon: 'Coffee',
        title: 'Specialty Cafes & Roasters',
        description: 'Stand out on crowded high streets with an eco-signature serve that justifies premium drinks.',
        highlight: 'Most Popular',
      },
      {
        icon: 'IceCreamCone',
        title: 'Ice-Cream & Gelato Shops',
        description: 'Wide waffle dessert cups eliminate plastic tubs and single-use spoons completely.',
        highlight: 'No Spoons Needed',
      },
      {
        icon: 'HeartHandshake',
        title: 'Weddings & Celebrations',
        description: 'Delight guests at welcome counters, espresso carts, and midnight dessert stations.',
        highlight: 'Guest Favorite',
      },
      {
        icon: 'CalendarDays',
        title: 'Corporate & Live Events',
        description: 'Hit sustainability targets effortlessly at conferences, trade shows, and brand pop-ups.',
        highlight: 'ESG Friendly',
      },
      {
        icon: 'Utensils',
        title: 'Restaurants & Hotels',
        description: 'Upgrade banquet buffets, tasting menus, and poolside beverage service with tactile charm.',
        highlight: 'Bulk Ready',
      },
    ],
  },

  impact: {
    eyebrow: 'Our Growing Impact',
    title: 'Every crunch replaces a cup in landfill.',
    subtitle:
      'Together with forward-thinking cafes and event planners, we are proving sustainability can taste remarkable.',
    stats: [
      {
        value: 250000,
        suffix: '+',
        label: 'Plastic & Paper Cups Replaced',
        icon: 'Recycle',
      },
      {
        value: 140,
        suffix: '+',
        label: 'Partner Cafes & Venues',
        icon: 'Store',
      },
      {
        value: 45,
        suffix: ' min',
        label: 'Average Leak-Proof Hold Time',
        icon: 'Timer',
      },
      {
        value: 100,
        suffix: '%',
        label: 'Edible & Compostable Ingredients',
        icon: 'Sprout',
      },
    ],
  },

  testimonials: {
    eyebrow: 'Loved By Partners',
    title: 'Real stories from counters just like yours.',
    subtitle: 'See how cafes, gelaterias, and planners use Cup2Eat to delight customers and shrink waste.',
    prevAria: 'Previous testimonial',
    nextAria: 'Next testimonial',
    dotAriaPrefix: 'Go to testimonial',
    items: [
      {
        quote:
          'We introduced the Classic Vanilla Oat Cup for weekend cortados and sold out in two days. Half our new regulars say they discovered us because a friend posted their edible cup online.',
        name: 'Meera Krishnan',
        role: 'Founder',
        company: 'Roast & Bloom Cafe, Bengaluru',
        rating: 5,
      },
      {
        quote:
          'Our gelato guests used to toss hundreds of paper bowls every Saturday night. Switching to Cup2Eat cut our bin volume dramatically — and kids absolutely race to eat the cup.',
        name: 'Daniel Brooks',
        role: 'Operations Manager',
        company: 'Scoop Studio Gelateria',
        rating: 5,
      },
      {
        quote:
          'For a 400-guest outdoor wedding espresso bar, zero trash was non-negotiable. The cups arrived crisp, held double shots cleanly in warm weather, and were the talk of the reception.',
        name: 'Ananya Deshmukh',
        role: 'Lead Planner',
        company: 'Petal & Pine Events',
        rating: 5,
      },
      {
        quote:
          'Our corporate sustainability team loved the zero-plastic story, and attendees loved the Dark Cocoa Mocha Cup. Reordering 2,000 units for our annual summit next quarter.',
        name: 'Rohan Patel',
        role: 'Workplace Experience Lead',
        company: 'Verdant Tech Labs',
        rating: 5,
      },
    ],
  },

  faqs: {
    eyebrow: 'FAQ',
    title: 'Questions, answered honestly.',
    subtitle: 'Everything cafes and event hosts usually ask before placing their first order.',
    items: [
      {
        question: 'How long does a Cup2Eat cup stay leak-proof?',
        answer:
          'Our cups stay crisp and completely leak-free for 40 to 50 minutes with hot drinks like espresso, cappuccino, and chai (up to 85°C), and up to 60 minutes with cold beverages or gelato.',
      },
      {
        question: 'Do the cups change the taste of my coffee or dessert?',
        answer:
          'No — they are lightly baked with subtle oat, vanilla, or cocoa notes that complement espresso and dairy without overpowering delicate single-origin roasts.',
      },
      {
        question: 'Are Cup2Eat cups vegan and safe for dietary needs?',
        answer:
          'Our Classic Vanilla Oat, Gelato Waffle, and Spiced Cinnamon Chai cups are 100% plant-based and dairy-free. Please note all cups contain wheat and oats (gluten) and are baked in a facility that handles cocoa.',
      },
      {
        question: 'What is the shelf life and how should we store them?',
        answer:
          'Sealed moisture-barrier cartons keep cups crisp for up to 9 months at cool room temperature away from direct humidity. Once opened, store in an airtight container.',
      },
      {
        question: 'What is the minimum order quantity for bulk pricing?',
        answer:
          'You can start with a 24-cup Mixed Tasting Box to test them at your venue. Wholesale bulk tiers begin at 200 cups per variety, with deeper discounts at 500, 1,000, and 5,000+ units.',
      },
      {
        question: 'Can I request a sample before committing to an event order?',
        answer:
          'Yes! Order our Tasting Box directly via WhatsApp or request a bulk quote on the Contact page. We credit the tasting box price toward your first wholesale order.',
      },
    ],
  },

  ctaBanner: {
    eyebrow: 'Ready to Ditch Disposables?',
    title: 'Bring zero-waste crunch to your next pour.',
    subtitle:
      'Start with a 24-cup Tasting Box or get a tailored wholesale quote for your cafe, gelato shop, or upcoming celebration within 24 hours.',
    primaryCta: {
      label: 'Get Bulk Quote',
      to: '/contact',
    },
    secondaryCta: {
      label: 'Order on WhatsApp',
      message: 'Hi Cup2Eat! I would like pricing and availability for edible cups.',
    },
  },
};
