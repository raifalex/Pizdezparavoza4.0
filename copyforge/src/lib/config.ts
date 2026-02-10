export const siteConfig = {
  name: "CopyForge",
  description:
    "AI-powered marketing copy that converts. Generate landing pages, emails, ads, and social posts in seconds.",
  url: "https://copyforge.ai",
  ogImage: "https://copyforge.ai/og.png",
  links: {
    twitter: "https://twitter.com/copyforgeai",
    github: "https://github.com/copyforgeai",
  },
};

export const plans = {
  free: {
    name: "Starter",
    price: 0,
    priceId: "",
    generations: 10,
    features: [
      "10 generations/month",
      "5 copy templates",
      "Basic tone settings",
      "Community support",
    ],
  },
  pro: {
    name: "Pro",
    price: 19,
    priceId: process.env.STRIPE_PRO_PRICE_ID || "",
    generations: 200,
    features: [
      "200 generations/month",
      "All 20+ templates",
      "Advanced tone & brand voice",
      "A/B variant generation",
      "SEO optimization",
      "Export to any format",
      "Priority support",
    ],
  },
  agency: {
    name: "Agency",
    price: 49,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || "",
    generations: -1, // unlimited
    features: [
      "Unlimited generations",
      "All 20+ templates",
      "Custom brand voices",
      "A/B variant generation",
      "SEO optimization",
      "Team collaboration (5 seats)",
      "API access",
      "Priority support",
      "White-label exports",
    ],
  },
} as const;

export type PlanKey = keyof typeof plans;

export const copyTemplates = [
  {
    id: "landing-hero",
    name: "Landing Page Hero",
    description: "High-converting hero section with headline, subheadline & CTA",
    category: "Landing Page",
    icon: "layout",
    fields: [
      { name: "product", label: "Product/Service name", type: "text" },
      { name: "audience", label: "Target audience", type: "text" },
      { name: "benefit", label: "Main benefit/value proposition", type: "text" },
      { name: "tone", label: "Tone", type: "select", options: ["Professional", "Casual", "Bold", "Friendly", "Luxury"] },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write a high-converting landing page hero section for "${inputs.product}". Target audience: ${inputs.audience}. Main benefit: ${inputs.benefit}. Tone: ${inputs.tone}. Include: 1) A powerful headline (under 10 words), 2) A compelling subheadline (1-2 sentences), 3) A CTA button text, 4) 3 supporting bullet points. Use proven copywriting frameworks (PAS/AIDA). Format with clear labels.`,
  },
  {
    id: "email-sales",
    name: "Sales Email",
    description: "Persuasive sales email that drives action",
    category: "Email",
    icon: "mail",
    fields: [
      { name: "product", label: "Product/Service", type: "text" },
      { name: "audience", label: "Recipient type", type: "text" },
      { name: "offer", label: "Offer/CTA", type: "text" },
      { name: "tone", label: "Tone", type: "select", options: ["Professional", "Casual", "Urgent", "Friendly"] },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write a persuasive sales email for "${inputs.product}" targeting ${inputs.audience}. The offer is: ${inputs.offer}. Tone: ${inputs.tone}. Include: 1) Subject line (and 2 alternatives), 2) Opening hook, 3) Body with benefits and social proof, 4) Clear CTA, 5) PS line. Keep under 200 words.`,
  },
  {
    id: "social-twitter",
    name: "Twitter/X Thread",
    description: "Viral Twitter thread that builds authority",
    category: "Social Media",
    icon: "twitter",
    fields: [
      { name: "topic", label: "Topic/Key message", type: "text" },
      { name: "audience", label: "Target audience", type: "text" },
      { name: "hook", label: "Desired hook angle", type: "text" },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write a viral Twitter/X thread about "${inputs.topic}" for ${inputs.audience}. Hook angle: ${inputs.hook}. Create a 7-tweet thread with: 1) An irresistible hook tweet, 2) 5 value-packed tweets with specific insights, 3) A closing tweet with CTA. Use short sentences, line breaks, and power words. No hashtags.`,
  },
  {
    id: "social-linkedin",
    name: "LinkedIn Post",
    description: "Professional LinkedIn post that drives engagement",
    category: "Social Media",
    icon: "linkedin",
    fields: [
      { name: "topic", label: "Topic/Insight", type: "text" },
      { name: "audience", label: "Target audience", type: "text" },
      { name: "cta", label: "Desired CTA", type: "text" },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write an engaging LinkedIn post about "${inputs.topic}" targeting ${inputs.audience}. CTA: ${inputs.cta}. Use the hook-story-offer format. Start with a bold opening line. Use short paragraphs (1-2 sentences each). Include a personal anecdote or data point. End with a question to drive comments. Under 1300 characters.`,
  },
  {
    id: "ad-google",
    name: "Google Ads Copy",
    description: "High-CTR Google Ads headlines and descriptions",
    category: "Ads",
    icon: "search",
    fields: [
      { name: "product", label: "Product/Service", type: "text" },
      { name: "keywords", label: "Target keywords", type: "text" },
      { name: "usp", label: "Unique selling proposition", type: "text" },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Create Google Ads copy for "${inputs.product}". Target keywords: ${inputs.keywords}. USP: ${inputs.usp}. Generate: 1) 5 headlines (max 30 chars each), 2) 3 long headlines (max 90 chars each), 3) 4 descriptions (max 90 chars each). Focus on benefits, urgency, and include keywords naturally. Include a callout extension suggestion.`,
  },
  {
    id: "ad-facebook",
    name: "Facebook/Meta Ad",
    description: "Scroll-stopping Facebook ad copy",
    category: "Ads",
    icon: "image",
    fields: [
      { name: "product", label: "Product/Service", type: "text" },
      { name: "audience", label: "Target audience", type: "text" },
      { name: "offer", label: "Offer", type: "text" },
      { name: "angle", label: "Ad angle", type: "select", options: ["Pain point", "Aspirational", "Social proof", "Curiosity", "Urgency"] },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write Facebook/Meta ad copy for "${inputs.product}" targeting ${inputs.audience}. Offer: ${inputs.offer}. Angle: ${inputs.angle}. Create 3 ad variants, each with: 1) Primary text (under 125 chars for above the fold), 2) Extended text (for "See more"), 3) Headline (max 40 chars), 4) Description (max 30 chars). Make the first line scroll-stopping.`,
  },
  {
    id: "product-description",
    name: "Product Description",
    description: "Compelling product descriptions that sell",
    category: "E-commerce",
    icon: "shopping-bag",
    fields: [
      { name: "product", label: "Product name", type: "text" },
      { name: "features", label: "Key features (comma separated)", type: "textarea" },
      { name: "audience", label: "Target buyer", type: "text" },
      { name: "tone", label: "Tone", type: "select", options: ["Professional", "Casual", "Luxury", "Playful", "Technical"] },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write a compelling product description for "${inputs.product}". Features: ${inputs.features}. Target buyer: ${inputs.audience}. Tone: ${inputs.tone}. Include: 1) Attention-grabbing opening line, 2) Benefits-focused body (not just features), 3) Technical specs section, 4) SEO-friendly meta description (155 chars). Use sensory language and power words.`,
  },
  {
    id: "blog-outline",
    name: "Blog Post Outline",
    description: "SEO-optimized blog post structure with talking points",
    category: "Content",
    icon: "file-text",
    fields: [
      { name: "topic", label: "Blog topic", type: "text" },
      { name: "keyword", label: "Target keyword", type: "text" },
      { name: "audience", label: "Target reader", type: "text" },
      { name: "length", label: "Target word count", type: "select", options: ["800 words", "1500 words", "2500 words", "3000+ words"] },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Create a detailed blog post outline about "${inputs.topic}". Target keyword: "${inputs.keyword}". Reader: ${inputs.audience}. Target length: ${inputs.length}. Include: 1) SEO-optimized title (with keyword), 2) Meta description, 3) H2/H3 structure with talking points for each section, 4) Intro hook, 5) Key statistics or data points to include, 6) CTA suggestion. Format as a clear outline.`,
  },
  {
    id: "email-newsletter",
    name: "Newsletter",
    description: "Engaging newsletter that builds loyalty and drives clicks",
    category: "Email",
    icon: "newspaper",
    fields: [
      { name: "brand", label: "Brand/Newsletter name", type: "text" },
      { name: "topic", label: "Main topic/news", type: "text" },
      { name: "audience", label: "Subscriber type", type: "text" },
      { name: "cta", label: "Primary CTA", type: "text" },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write an engaging newsletter for "${inputs.brand}" about "${inputs.topic}". Audience: ${inputs.audience}. Primary CTA: ${inputs.cta}. Include: 1) Subject line (and 2 alternatives), 2) Preview text, 3) Opening hook, 4) Main content with 2-3 sections, 5) CTA section, 6) Quick tips/links section. Keep a conversational tone. Under 500 words.`,
  },
  {
    id: "seo-meta",
    name: "SEO Meta Tags",
    description: "SEO-optimized title tags and meta descriptions",
    category: "SEO",
    icon: "globe",
    fields: [
      { name: "page", label: "Page/Content description", type: "text" },
      { name: "keyword", label: "Target keyword", type: "text" },
      { name: "brand", label: "Brand name", type: "text" },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Generate SEO meta tags for a page about "${inputs.page}". Target keyword: "${inputs.keyword}". Brand: ${inputs.brand}. Create: 1) 5 title tag options (max 60 chars, keyword near front), 2) 3 meta descriptions (max 155 chars, with CTA), 3) OG title and description, 4) 5 related long-tail keywords to target. Focus on click-through rate optimization.`,
  },
  {
    id: "cta-buttons",
    name: "CTA Buttons & Microcopy",
    description: "High-converting CTA text and supporting microcopy",
    category: "Landing Page",
    icon: "mouse-pointer",
    fields: [
      { name: "action", label: "Desired action", type: "text" },
      { name: "product", label: "Product/Service", type: "text" },
      { name: "objection", label: "Main user objection", type: "text" },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Generate high-converting CTA copy for "${inputs.product}". Desired action: ${inputs.action}. Main objection to overcome: ${inputs.objection}. Create: 1) 10 CTA button texts (varied approaches: benefit-focused, urgency, curiosity, action-oriented), 2) Supporting microcopy for below each CTA (trust signals, objection handlers), 3) A/B test recommendations for the top 3 CTAs.`,
  },
  {
    id: "testimonial-request",
    name: "Testimonial Request",
    description: "Email to request customer testimonials effectively",
    category: "Email",
    icon: "star",
    fields: [
      { name: "product", label: "Product/Service", type: "text" },
      { name: "customer_type", label: "Customer type", type: "text" },
      { name: "result", label: "Result they achieved", type: "text" },
    ],
    prompt: (inputs: Record<string, string>) =>
      `Write a testimonial request email for "${inputs.product}" to send to ${inputs.customer_type} customers who achieved: ${inputs.result}. Include: 1) Subject line, 2) Warm opening, 3) Specific questions to guide their testimonial (make it easy), 4) Option for video or text, 5) Incentive mention. Keep warm and appreciative, not pushy. Under 150 words.`,
  },
] as const;

export type CopyTemplate = (typeof copyTemplates)[number];
