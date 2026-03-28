// src/config/dataConfig.js
// Centralized data source for entire application
// Edit this file to update content across all pages

export const siteConfig = {
  name: "Derma Glow",
  tagline: "Where Science Meets Artistry",
  description: "Premium dermatology and aesthetic treatments for the discerning individual.",
  url: "https://dermaglow.com",
  contact: {
    phone: "+1 (555) 123-4567",
    email: "hello@dermaglow.com",
    address: "450 Park Avenue, Suite 1200",
    city: "New York, NY 10022",
    hours: "Mon-Fri: 9AM - 7PM | Sat: 10AM - 4PM",
    mapUrl: "https://maps.google.com/?q=450+Park+Avenue+New+York",
    social: {
      instagram: "https://instagram.com/dermaglow",
      facebook: "https://facebook.com/dermaglow",
      twitter: "https://twitter.com/dermaglow",
      linkedin: "https://linkedin.com/company/dermaglow"
    }
  },
  navigation: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Doctors", href: "/doctors" },
    { name: "Contact", href: "/contact" }
  ]
};

export const homeContent = {
  hero: {
    headline: "Reveal Your",
    headlineAccent: "Radiance",
    subheadline: "Experience the intersection of medical excellence and aesthetic artistry. Where every treatment is a journey to your most luminous self.",
    ctaPrimary: "Begin Your Journey",
    ctaSecondary: "Explore Services",
    backgroundVideo: "/videos/hero-ambience.mp4", // Fallback to image
    backgroundImage: "/images/hero-skin-texture.jpg"
  },
  
  services: {
    sectionTitle: "Curated Treatments",
    sectionSubtitle: "Precision-crafted protocols for transformative results",
    items: [
      {
        id: 1,
        title: "Laser Resurfacing",
        description: "Advanced fractional laser technology to reveal fresh, youthful skin beneath.",
        image: "/images/service-laser.jpg",
        price: "From $850",
        duration: "45-60 min",
        link: "/services#laser",
        color: "#F4E8D0"
      },
      {
        id: 2,
        title: "Hair Restoration",
        description: "Cutting-edge PRP and transplant techniques for natural, lasting hair growth.",
        image: "/images/service-hair.jpeg",
        price: "From $1,200",
        duration: "90 min",
        link: "/services#hair",
        color: "#E8D5C4"
      },
      {
        id: 3,
        title: "Injectable Artistry",
        description: "Neurotoxins and fillers administered with anatomical precision and artistic vision.",
        image: "/images/service-injectables.jpeg",
        price: "From $650",
        duration: "30 min",
        link: "/services#injectables",
        color: "#D4E5D2"
      },
      {
        id: 4,
        title: "Body Contouring",
        description: "Non-invasive sculpting technologies for refined silhouette enhancement.",
        image: "/images/service-bodycontouring.jpg",
        price: "From $1,500",
        duration: "60 min",
        link: "/services#body",
        color: "#D2D4E5"
      }
    ],
    ctaText: "View All Services",
    ctaLink: "/services"
  },

  story: {
    sectionTitle: "Our Philosophy",
    headline: "Beauty is not created. It is revealed.",
    paragraphs: [
      "At Derma Glow, we believe that true aesthetic enhancement works in harmony with your natural anatomy. Our approach is not about changing who you are—it's about revealing the most radiant version of yourself.",
      "Founded by Dr. Elena Vasquez in 2015, our clinic represents the convergence of medical rigor and artistic sensibility. Every treatment protocol is scientifically grounded yet personally tailored."
    ],
    stats: [
      { value: 15000, suffix: "+", label: "Procedures Performed" },
      { value: 98, suffix: "%", label: "Patient Satisfaction" },
      { value: 12, suffix: "", label: "Expert Physicians" },
      { value: 8, suffix: "yrs", label: "Average Experience" }
    ],
    image: "/images/clinic-interior.jpg"
  },

  testimonials: {
    sectionTitle: "Client Stories",
    items: [
      {
        id: 1,
        quote: "The attention to detail is unlike anything I've experienced. They didn't just treat my skin—they understood my lifestyle, my concerns, my goals.",
        author: "Sarah Chen",
        role: "Business Executive",
        image: "/images/testimonial-1.jpg",
        rating: 5
      },
      {
        id: 2,
        quote: "After years of struggling with hair loss, the restoration program here gave me back my confidence. The results are remarkably natural.",
        author: "Michael Torres",
        role: "Architect",
        image: "/images/testimonial-2.jpg",
        rating: 5
      },
      {
        id: 3,
        quote: "Luxurious without being pretentious. Scientific without being clinical. They've found the perfect balance.",
        author: "Amara Johnson",
        role: "Creative Director",
        image: "/images/testimonial-3.jpg",
        rating: 5
      }
    ]
  },

  cta: {
    headline: "Your transformation awaits",
    subtext: "Schedule a complimentary consultation to discuss your aesthetic goals.",
    buttonText: "Book Consultation",
    backgroundImage: "/images/cta-background.jpg"
  }
};

export const servicesContent = {
  hero: {
    headline: "Comprehensive",
    headlineAccent: "Care",
    description: "From preventive dermatology to advanced aesthetic procedures, discover treatments designed around your unique biology and beauty goals."
  },
  
  categories: [
    {
      id: "skin-rejuvenation",
      title: "Skin Rejuvenation",
      icon: "Sparkles",
      description: "Restore luminosity and texture through scientifically advanced modalities.",
      treatments: [
        {
          name: "Fractional Laser Resurfacing",
          description: "CO2 and Erbium laser technologies stimulate collagen production, reducing fine lines, sun damage, and acne scarring.",
          duration: "45-60 minutes",
          recovery: "3-5 days",
          price: "$850 - $2,400",
          image: "/images/treatment-laser.jpeg"
        },
        {
          name: "Microneedling with RF",
          description: "Radiofrequency-assisted microneedling delivers thermal energy to deep dermal layers for skin tightening and texture improvement.",
          duration: "60 minutes",
          recovery: "24-48 hours",
          price: "$650 - $1,200",
          image: "/images/treatment-rf.jpeg"
        },
        {
          name: "Chemical Peels",
          description: "Medical-grade peels ranging from superficial to deep, customized for your skin type and concerns.",
          duration: "30-45 minutes",
          recovery: "2-7 days",
          price: "$300 - $900",
          image: "/images/treatment-peel.jpg"
        }
      ]
    },
    {
      id: "hair-solutions",
      title: "Hair Solutions",
      icon: "Scissors",
      description: "Comprehensive hair restoration and removal services using the latest technologies.",
      treatments: [
        {
          name: "PRP Hair Restoration",
          description: "Platelet-rich plasma therapy stimulates dormant follicles and promotes natural hair growth cycles.",
          duration: "60 minutes",
          recovery: "None",
          price: "$800 - $1,200",
          image: "/images/treatment-prp.jpg"
        },
        {
          name: "FUE Transplant",
          description: "Follicular Unit Extraction using robotic assistance for precise, natural-looking hairline restoration.",
          duration: "4-8 hours",
          recovery: "7-10 days",
          price: "$8,000 - $15,000",
          image: "/images/treatment-fue.jpg"
        },
        {
          name: "Laser Hair Removal",
          description: "Diode laser technology for permanent hair reduction on all skin types.",
          duration: "15-60 minutes",
          recovery: "None",
          price: "$200 - $600 per session",
          image: "/images/treatment-laser-hair-removal.jpg"
        }
      ]
    },
    {
      id: "injectables",
      title: "Injectables & Fillers",
      icon: "Syringe",
      description: "Neurotoxins and dermal fillers administered with artistic precision.",
      treatments: [
        {
          name: "Neurotoxin Treatment",
          description: "Botox, Dysport, and Xeomin for dynamic wrinkle reduction and preventive aging.",
          duration: "15-30 minutes",
          recovery: "None",
          price: "$12 - $18 per unit",
          image: "/images/treatment-neurotoxin.jpg"
        },
        {
          name: "Dermal Fillers",
          description: "Hyaluronic acid and biostimulatory fillers for volume restoration and facial contouring.",
          duration: "30-45 minutes",
          recovery: "24-48 hours",
          price: "$700 - $1,400 per syringe",
          image: "/images/treatment-filler.jpg"
        }
      ]
    },
    {
      id: "body-contouring",
      title: "Body Contouring",
      icon: "Body",
      description: "Non-invasive technologies for fat reduction and skin tightening.",
      treatments: [
        {
          name: "CoolSculpting Elite",
          description: "Cryolipolysis technology eliminates stubborn fat cells without surgery or downtime.",
          duration: "35-75 minutes",
          recovery: "None",
          price: "$600 - $1,200 per area",
          image: "/images/treatment-cool.jpeg"
        },
        {
          name: "EMSCULPT NEO",
          description: "Simultaneous fat reduction and muscle building using RF and HIFEM technology.",
          duration: "30 minutes",
          recovery: "None",
          price: "$750 - $1,000 per session",
          image: "/images/treatment-emsculpt.jpg"
        }
      ]
    }
  ],

  process: {
    title: "The Derma Glow Experience",
    steps: [
      {
        number: "01",
        title: "Consultation",
        description: "In-depth analysis of your skin, concerns, and goals using advanced imaging technology."
      },
      {
        number: "02",
        title: "Customization",
        description: "Personalized treatment plan developed by board-certified dermatologists."
      },
      {
        number: "03",
        title: "Treatment",
        description: "Procedure performed in our state-of-the-art facility with premium comfort amenities."
      },
      {
        number: "04",
        title: "Aftercare",
        description: "Comprehensive follow-up protocol and maintenance planning for lasting results."
      }
    ]
  }
};

export const doctorsContent = {
  hero: {
    headline: "Meet Your",
    headlineAccent: "Experts",
    description: "Board-certified dermatologists and aesthetic specialists with decades of combined experience in medical and cosmetic dermatology."
  },
  
  doctors: [
    {
      id: 1,
      name: "Dr. Elena Vasquez",
      title: "Founder & Medical Director",
      specialty: "Laser Dermatology & Anti-Aging",
      image: "/images/doctor-vasquez.jpg",
      bio: "Dr. Vasquez founded Derma Glow with a vision to merge medical excellence with luxury experience. A graduate of Harvard Medical School with fellowship training at the Laser & Skin Surgery Center of New York, she has performed over 8,000 laser procedures.",
      education: [
        "Harvard Medical School, MD",
        "Dermatology Residency, Mayo Clinic",
        "Fellowship, Laser & Skin Surgery Center of NY"
      ],
      certifications: ["Board Certified Dermatologist", "Fellow, American Academy of Dermatology"],
      quote: "Every face tells a story. My role is to help you tell yours with confidence."
    },
    {
      id: 2,
      name: "Dr. James Chen",
      title: "Lead Surgeon",
      specialty: "Hair Restoration & Facial Surgery",
      image: "/images/doctor-chen.jpg",
      bio: "Specializing in follicular unit extraction and facial aesthetic surgery, Dr. Chen brings surgical precision and artistic vision to every procedure. He has pioneered techniques in natural hairline design.",
      education: [
        "Johns Hopkins School of Medicine, MD",
        "Plastic Surgery Residency, UCLA",
        "Hair Restoration Fellowship, Bernstein Medical"
      ],
      certifications: ["American Board of Plastic Surgery", "International Society of Hair Restoration Surgery"],
      quote: "The best results are the ones nobody can quite put their finger on—they just know you look exceptional."
    },
    {
      id: 3,
      name: "Dr. Sarah Mitchell",
      title: "Aesthetic Director",
      specialty: "Injectables & Non-Surgical Rejuvenation",
      image: "/images/doctor-mitchell.jpg",
      bio: "Dr. Mitchell is renowned for her 'natural enhancement' philosophy. As a trainer for major aesthetic companies, she teaches advanced injection techniques worldwide while maintaining a dedicated patient practice.",
      education: [
        "Yale School of Medicine, MD",
        "Dermatology Residency, University of Pennsylvania",
        "Aesthetic Medicine Fellowship, London"
      ],
      certifications: ["Board Certified Dermatologist", "Expert Injector Certification"],
      quote: "Less is more, but less is harder. It requires understanding the poetry of facial anatomy."
    },
    {
      id: 4,
      name: "Dr. Marcus Johnson",
      title: "Clinical Research Director",
      specialty: "Clinical Dermatology & Research",
      image: "/images/doctor-johnson.jpg",
      bio: "Leading our clinical trials and research initiatives, Dr. Johnson ensures Derma Glow remains at the forefront of dermatological innovation. He specializes in treating complex skin conditions.",
      education: [
        "Stanford University School of Medicine, MD, PhD",
        "Dermatology Residency, Stanford",
        "Research Fellowship, NIH"
      ],
      certifications: ["Board Certified Dermatologist", "American Society for Dermatologic Surgery"],
      quote: "Science is the foundation, but empathy is the delivery system."
    }
  ]
};

export const contactContent = {
  hero: {
    headline: "Begin Your",
    headlineAccent: "Journey",
    description: "Schedule your consultation today. Our patient coordinators will guide you through every step."
  },
  
  form: {
    title: "Request a Consultation",
    subtitle: "Fill out the form below and our team will contact you within 24 hours.",
    fields: {
      firstName: { label: "First Name", placeholder: "Enter your first name", required: true },
      lastName: { label: "Last Name", placeholder: "Enter your last name", required: true },
      email: { label: "Email Address", placeholder: "your@email.com", required: true, type: "email" },
      phone: { label: "Phone Number", placeholder: "(555) 123-4567", required: true, type: "tel" },
      service: { 
        label: "Service of Interest", 
        placeholder: "Select a service",
        options: ["Skin Rejuvenation", "Hair Restoration", "Injectables", "Body Contouring", "General Dermatology", "Not Sure Yet"],
        required: true 
      },
      preferredDate: { label: "Preferred Date", placeholder: "Select preferred date", type: "date", required: false },
      message: { label: "Tell us about your goals", placeholder: "What are you hoping to achieve?", rows: 4, required: false }
    },
    submitButton: "Request Consultation",
    successMessage: "Thank you for your request. Our team will contact you shortly to confirm your appointment."
  },
  
  info: {
    title: "Visit Our Clinic",
    description: "Located in the heart of Manhattan, our facility offers discrete, valet parking and a private entrance for your comfort.",
    features: [
      { icon: "MapPin", title: "Convenient Location", text: "Steps from Grand Central Terminal" },
      { icon: "Clock", title: "Flexible Hours", text: "Evening and weekend appointments available" },
      { icon: "Shield", title: "Privacy Assured", text: "Discrete entrance and private suites" }
    ]
  }
};