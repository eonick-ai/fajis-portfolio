import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MdArrowOutward,
  MdClose,
  MdPlayArrow,
  MdCheckCircle,
  MdChevronLeft,
  MdChevronRight,
  MdVideocam,
} from "react-icons/md";
import {
  handleCardParallaxLeave,
  handleCardParallaxMove,
  revealOnScroll,
} from "./utils/useAnimations";
import "./styles/Work.css";

interface AgentNode {
  id: string;
  name: string;
  role: string;
  inputs: string;
  tools: string;
  output: string;
}

interface PipelineStep {
  step: string;
  title: string;
  detail: string;
  sampleOutput: string;
}

interface MetricPill {
  label: string;
  value: string;
}

interface WorkProject {
  name: string;
  category: string;
  filterGroup: "Traditional Marketing" | "Paid Ads" | "SEO & Content" | "AI & Automation";
  status: string;
  image: string;
  imageAlt: string;
  description: string;
  metrics: MetricPill[];
  highlights: string[];
  tech: string;
  pipeline: PipelineStep[];
  agents?: AgentNode[];
}

interface InstagramMediaItem {
  id: string;
  kind: "video" | "photo";
  title: string;
  niche: string;
  ratioLabel: string;
  duration?: string;
  hookFormula: string;
  objective: string;
  placement: string;
  src: string;
  alt: string;
}

interface WebsiteDesignItem {
  id: string;
  brand: string;
  domain: string;
  builderTag: "Shopify" | "Lovable" | "Claude";
  niche: string;
  platform: string;
  heroHook: string;
  croStrategy: string;
  funnelElements: string;
  stack: string;
  image: string;
  alt: string;
}

const websiteDesigns: WebsiteDesignItem[] = [
  {
    id: "store-1",
    brand: "Aurelia Botanicals",
    domain: "aureliabotanicals.myshopify.com",
    builderTag: "Shopify",
    niche: "Luxury D2C Skincare Storefront",
    platform: "Shopify OS 2.0 • Bundle CRO",
    heroHook: "Visible Radiance in 14 Days — Without The Filter.",
    croStrategy:
      "Pairs a 4.9★ social-proof pill above the headline with a risk-reversal 30-day guarantee and a 30-second Skin Quiz secondary CTA to capture high-intent leads even before purchase.",
    funnelElements:
      "Free shipping threshold bar, AM/PM Duo 20% bundle upsell card, dermatologist trust strip, and quick-shop bestsellers grid.",
    stack: "Shopify OS 2.0, Meta Pixel + CAPI, GA4 Ecommerce, Quiz Funnel, Bundle Upsells",
    image: "/images/websites/store-1.png",
    alt: "Aurelia Botanicals D2C Skincare Shopify Storefront Design",
  },
  {
    id: "store-2",
    brand: "RoastCraft Coffee",
    domain: "roastcraftcoffee.myshopify.com",
    builderTag: "Shopify",
    niche: "Specialty Coffee Subscription Store",
    platform: "Shopify • Recurring Revenue",
    heroHook: "Stop Drinking Stale Supermarket Coffee.",
    croStrategy:
      "Uses a pattern-interrupt contrast headline against grocery-store coffee, backed by a 48-hour roast-to-ship promise and a visual Subscribe & Save 25% toggle above the fold.",
    funnelElements:
      "₹449 low-friction Trial Box CTA, Flavor Quiz lead capture, SCA cupping proof bar, and recurring delivery incentive.",
    stack: "Shopify Subscriptions, Klaviyo Retention Flows, UTM Tracking, CRO Copywriting",
    image: "/images/websites/store-2.png",
    alt: "RoastCraft Specialty Coffee Subscription Shopify Storefront Design",
  },
  {
    id: "store-3",
    brand: "Chrono Studio",
    domain: "chronostudio.lovable.app",
    builderTag: "Lovable",
    niche: "Minimalist Watches Product Page",
    platform: "Lovable • High-Converting PDP",
    heroHook: "Series 04 Obsidian — Precision Swiss Movement",
    croStrategy:
      "Structured as a frictionless Product Detail Page (PDP) with anchored price discounting (24% off), interactive strap swatches, 1-click express checkout, and a free extra strap incentive.",
    funnelElements:
      "Press credibility bar (GQ, Esquire), 5 ATM & 2-year warranty trust icons, verified review counter, and urgency discount badge.",
    stack: "Lovable, PDP Conversion UX, GTM Purchase Events, Meta Retargeting",
    image: "/images/websites/store-3.png",
    alt: "Chrono Studio Minimalist Watches Lovable Product Page Design",
  },
  {
    id: "store-4",
    brand: "PurePulse Nutrition",
    domain: "purepulsenutrition.lovable.app",
    builderTag: "Lovable",
    niche: "Clean Protein & Supplement Funnel",
    platform: "Lovable • Comparison Funnel",
    heroHook: "27g Pure Whey Isolate. Zero Added Sugar.",
    croStrategy:
      "Built for cold Google & Meta Ads traffic: leads with a clinical Labdoor A+ proof pill, checkmark benefit cards, a 2-Tub Starter Kit AOV booster, and a side-by-side comparison table vs ordinary whey.",
    funnelElements:
      "Free steel shaker offer, third-party lab report trust anchor, empty-tub guarantee, and high-AOV 2-tub bundle selector.",
    stack: "Lovable, Google Ads Search Funnel, GA4 Funnel Events, A/B Testing",
    image: "/images/websites/store-4.png",
    alt: "PurePulse Nutrition Clean Whey Isolate Lovable Landing Page Design",
  },
  {
    id: "store-5",
    brand: "SonicLab Audio",
    domain: "soniclab-audio.claude.app",
    builderTag: "Claude",
    niche: "Wireless ANC Tech Launch Store",
    platform: "Claude • High-Ticket Launch CRO",
    heroHook: "Silence The Chaos. Hear Every Detail.",
    croStrategy:
      "Translates technical audio specs into clear 3-stat benefit tiles (-48 dB ANC, 60 Hours Battery, 5 Min Fast Charge) paired with 0% No-Cost EMI and a 30-day home audition risk reducer.",
    funnelElements:
      "₹3,000 launch discount bar, finish selector pill, free travel case incentive, and fast-shipping stock badge.",
    stack: "Claude, Conversion Copywriting, Meta Dynamic Ads, Looker Studio ROAS",
    image: "/images/websites/store-5.png",
    alt: "SonicLab Audio Wireless ANC Headphones Claude Launch Page Design",
  },
  {
    id: "store-6",
    brand: "MetricFlow",
    domain: "metricflow-growth.claude.app",
    builderTag: "Claude",
    niche: "B2B Performance Marketing & Audit Funnel",
    platform: "Claude • B2B Lead-Gen Landing Page",
    heroHook: "Turn Ad Spend Into Predictable Pipeline — Not Guesswork.",
    croStrategy:
      "Designed to convert agency and B2B founders: pairs quantified KPI proof cards (3.8x ROAS, -34% CPL, <60s CRM response) with a low-friction Free Growth Audit form right above the fold.",
    funnelElements:
      "Urgency Q1 audit announcement bar, priority goal selector chips, 24-hour audit turnaround guarantee, and partner stack strip.",
    stack: "Claude, Lead-Gen CRO Copy, Google Ads & Meta Funnels, n8n CRM Automation",
    image: "/images/websites/store-6.png",
    alt: "MetricFlow B2B Performance Marketing Claude Landing Page Design",
  },
];

const instagramShowcase: InstagramMediaItem[] = [
  {
    id: "video-1",
    kind: "video",
    title: "Cafe Rivalry Dialogue Reel",
    niche: "UGC Conversational Hook",
    ratioLabel: "9:16 REEL • 23s",
    duration: "23s • 720×1280",
    hookFormula: "Relatable Two-Person Banter + Cultural Jersey Contrast (ARG #10 vs POR #7)",
    objective:
      "Drives high comment velocity, shares, and organic reach using natural café dialogue that feels native to Instagram Reels rather than a scripted ad.",
    placement: "Instagram Reels, Meta Ads Cold Engagement & Story Reposts",
    src: "/videos/1.mp4",
    alt: "UGC conversational Instagram Reel filmed in a café setting",
  },
  {
    id: "poster-1",
    kind: "photo",
    title: "Stop Burning Ad Budget",
    niche: "Performance Marketing Hook",
    ratioLabel: "4:5 POSTER",
    hookFormula: "Pattern-Interrupt Pain Point + 3-Second Rule",
    objective:
      "Educates business owners on ad-waste prevention while driving DMs and profile visits for performance marketing audits.",
    placement: "Instagram Feed (1080×1350) & Meta Retargeting Carousel",
    src: "/images/posters/poster-1.jpg",
    alt: "Stop Burning Ad Budget - 3-Second Hook Formula 4:5 Instagram Poster",
  },
  {
    id: "video-2",
    kind: "video",
    title: "Studio Commercial Production BTS",
    niche: "Behind-the-Scenes Brand Authority",
    ratioLabel: "9:16 REEL • 15s",
    duration: "15s • 1080×1920",
    hookFormula: "High-Production Set Visual + Cinema Rig Credibility Hook",
    objective:
      "Builds immediate agency trust and premium brand positioning by showcasing professional lighting, dolly camera rigs, and commercial crew execution.",
    placement: "Instagram Reels, Portfolio Authority Pin & MOFU Retargeting",
    src: "/videos/2.mp4",
    alt: "Commercial studio shoot behind-the-scenes Instagram Reel",
  },
  {
    id: "poster-2",
    kind: "photo",
    title: "Glow Without The Filter",
    niche: "Luxury D2C Skincare Ad",
    ratioLabel: "4:5 POSTER",
    hookFormula: "Aspirational Contrast + Clinical Proof",
    objective:
      "Scroll-stopping product hero poster designed for cold Meta Ads prospecting and high-CTR D2C storefront clicks.",
    placement: "Instagram Feed (1080×1350) & Meta Prospecting Ads",
    src: "/images/posters/poster-2.jpg",
    alt: "Glow Without The Filter - Luxury Skincare 4:5 Instagram Poster",
  },
  {
    id: "video-3",
    kind: "video",
    title: "Supercar Street Launch Reel",
    niche: "Cinematic Automotive Visual",
    ratioLabel: "9:16 REEL • 17s",
    duration: "17s • 1080×1920",
    hookFormula: "Dynamic Motion Framing + High-Contrast Urban Tracking Shot",
    objective:
      "Captures instant visual attention in the first 2 seconds with sleek automotive motion, tailored for luxury lifestyle and high-ticket brand campaigns.",
    placement: "Instagram Reels, YouTube Shorts & Paid Brand Awareness",
    src: "/videos/3.mp4",
    alt: "Cinematic white supercar driving down city street Instagram Reel",
  },
  {
    id: "poster-3",
    kind: "photo",
    title: "Your 8 AM Unfair Advantage",
    niche: "Specialty Coffee Brand",
    ratioLabel: "4:5 POSTER",
    hookFormula: "Identity Framing + Sensory Macro Visual",
    objective:
      "High-retention brand storytelling creative driving repeat morning orders and local café brand recall.",
    placement: "Instagram Feed (1080×1350) & Local Geo-Targeted Meta Ads",
    src: "/images/posters/poster-3.jpg",
    alt: "Your 8 AM Unfair Advantage - Specialty Coffee 4:5 Instagram Poster",
  },
  {
    id: "video-4",
    kind: "video",
    title: "POV Dragon Flight Reel",
    niche: "Cinematic VFX Visual Hook",
    ratioLabel: "9:16 REEL • 30s",
    duration: "30s • 576×1024",
    hookFormula: "First-Person Fantasy POV + Immediate Pattern Interrupt",
    objective:
      "Stops scrollers within the first second using immersive first-person CGI realism, maximizing watch-time, replays, and viral share rate.",
    placement: "Instagram Reels, Viral Retention Hooks & Creative Showcase",
    src: "/videos/4.mp4",
    alt: "First-person POV dragon flight over misty cliffs Instagram Reel",
  },
  {
    id: "poster-5",
    kind: "photo",
    title: "Why 92% of Ads Fail in 3s",
    niche: "Viral Carousel Cover",
    ratioLabel: "4:5 POSTER",
    hookFormula: "Curiosity Stat + Clear Swipe CTA",
    objective:
      "Saves-focused educational carousel cover turning feed scrollers into high-intent followers.",
    placement: "Instagram Carousel Lead Slide (1080×1350) & Organic Growth",
    src: "/images/posters/poster-5.jpg",
    alt: "Why 92% of Ads Fail in 3 Seconds - Carousel Cover 4:5 Instagram Poster",
  },
];

const projects: WorkProject[] = [
  {
    name: "Meta Ads Funnel & Social Media Lead Generation",
    category: "Paid Social • Full-Funnel Creative & Retargeting",
    filterGroup: "Paid Ads",
    status: "Traditional Digital Marketing • Case Study",
    image: "/images/projects/meta-ads-funnel.png",
    imageAlt: "Meta Ads full-funnel social media lead generation visual",
    description:
      "Full-funnel Meta Ads and organic social strategy designed to turn cold scroll-traffic into qualified leads using thumb-stopping Reels/Carousel creatives, Pixel + CAPI tracking, and layered retargeting sequences.",
    metrics: [
      { label: "Funnel Structure", value: "TOFU • MOFU • BOFU" },
      { label: "Creative Matrix", value: "Reels, Carousels & UGC Hooks" },
      { label: "Lead Capture", value: "Instant Forms + WhatsApp Ads" },
    ],
    highlights: [
      "3-tier Meta campaign setup: Cold Interest/Broad Prospecting, Video/Page Engagement Retargeting, and High-Intent Offer Conversion",
      "High-converting creative testing across Problem-Solution Reels, Social Proof Carousels, and Direct Offer Statics",
      "Higher-intent Meta Instant Forms with qualifying questions + Click-to-WhatsApp lead routing",
      "Monthly organic content calendar reinforcing paid ads with consistent brand authority and engagement",
    ],
    tech: "Meta Ads Manager, Meta Pixel & CAPI, Canva, Reels & Carousel Strategy, Content Calendars, Audience Segmentation",
    pipeline: [
      {
        step: "01",
        title: "Audience & Pixel Foundation",
        detail: "Configures Meta Pixel events, custom retargeting pools (30d/60d), and Lookalikes.",
        sampleOutput: "Custom Audiences live: Video Viewers 50%+, IG Engagers, Website Visitors.",
      },
      {
        step: "02",
        title: "Creative Hook & Format Matrix",
        detail: "Produces 3 distinct visual angles in Canva/Reels to prevent ad fatigue.",
        sampleOutput: "6 ad creatives launched: 2 UGC Reels, 2 Benefit Carousels, 2 Offer Cards.",
      },
      {
        step: "03",
        title: "Lead Form & WhatsApp Funnel",
        detail: "Adds friction-smart qualifying questions on Instant Forms to filter low-intent clicks.",
        sampleOutput: "Higher lead quality score with instant WhatsApp follow-up handoff.",
      },
      {
        step: "04",
        title: "Frequency & CPL Optimization",
        detail: "Pauses fatigued creatives early and scales winning ad sets based on Cost Per Qualified Lead.",
        sampleOutput: "Sustained CTR above benchmark while keeping retargeting frequency controlled.",
      },
    ],
  },
  {
    name: "Google Ads Search & Conversion Campaign",
    category: "Performance PPC • Search & Lead Acquisition",
    filterGroup: "Paid Ads",
    status: "Traditional Digital Marketing • Case Study",
    image: "/images/projects/google-ads.png",
    imageAlt: "Google Ads Search and Conversion PPC campaign dashboard visual",
    description:
      "End-to-end Google Search campaign architecture engineered to capture high-intent commercial buyers, eliminate wasted ad spend through strict negative keyword hygiene, and scale conversions using verified GTM and GA4 telemetry.",
    metrics: [
      { label: "Quality Score Focus", value: "8–9 / 10 Ad Relevance" },
      { label: "Spend Efficiency", value: "Exact + Phrase Match Control" },
      { label: "Tracking Stack", value: "GTM + GA4 Enhanced Events" },
    ],
    highlights: [
      "Intent-segmented ad groups (High-Intent Service, Brand Defense, Competitor Comparison) paired with tailored landing pages",
      "High-Ad-Strength Responsive Search Ads (RSAs) with sitelink, callout, call, and structured snippet extensions",
      "Weekly Search Terms Report audits to block irrelevant queries via layered negative keyword lists",
      "Conversion tracking via Google Tag Manager (Lead Forms, WhatsApp & Call clicks) enabling Target CPA bidding",
    ],
    tech: "Google Ads, Keyword Planner, Google Tag Manager, Google Analytics 4, Landing Page CRO, Looker Studio",
    pipeline: [
      {
        step: "01",
        title: "Search Intent & Keyword Architecture",
        detail: "Separates bottom-of-funnel commercial keywords from broad informational queries.",
        sampleOutput: "3 tight Ad Groups • 45 Exact/Phrase keywords • 120+ starter negative keywords.",
      },
      {
        step: "02",
        title: "Ad Copy & Extension Build",
        detail: "Crafts RSA headline/description variations aligned to searcher pain points and offers.",
        sampleOutput: "Ad Strength: Excellent • Sitelinks, Callouts & Call Extensions live.",
      },
      {
        step: "03",
        title: "GTM & GA4 Conversion Setup",
        detail: "Instruments form submissions, phone taps, and UTM parameters for clean attribution.",
        sampleOutput: "Verified primary conversion actions firing cleanly in Google Ads & GA4.",
      },
      {
        step: "04",
        title: "Bid & Query Optimization Loop",
        detail: "Prunes non-converting search terms and shifts budget to highest-converting hours & devices.",
        sampleOutput: "Lowered CPA by cutting wasted clicks and boosting landing page message match.",
      },
    ],
  },
  {
    name: "SEO Audit, On-Page Optimization & Organic Growth",
    category: "Technical SEO • Search Intent & Content Strategy",
    filterGroup: "SEO & Content",
    status: "Traditional Digital Marketing • Case Study",
    image: "/images/projects/seo-growth.png",
    imageAlt: "SEO audit, Google Search Console growth and topic cluster visual",
    description:
      "Comprehensive organic growth strategy combining technical crawl diagnostics, Google Search Console opportunity mining, on-page semantic optimization, and local SEO authority building to drive compounding non-paid traffic.",
    metrics: [
      { label: "Quick-Win Targeting", value: "GSC Pos. 8–20 Queries" },
      { label: "On-Page Precision", value: "H1–H3, Schema & Internal Links" },
      { label: "Local Visibility", value: "Google Business Profile SEO" },
    ],
    highlights: [
      "Technical SEO audit covering indexation, canonicals, XML sitemaps, mobile usability, and Core Web Vitals",
      "Google Search Console mining to identify high-impression, low-CTR keywords for rapid title & meta upgrades",
      "Pillar-and-cluster internal linking blueprint with FAQ and LocalBusiness JSON-LD schema markup",
      "Competitor SERP gap analysis and conversion-focused service page copywriting",
    ],
    tech: "Google Search Console, Google Analytics 4, On-Page SEO, Technical Auditing, Schema Markup, Google Business Profile",
    pipeline: [
      {
        step: "01",
        title: "Technical Crawl & Indexation Audit",
        detail: "Resolves duplicate URLs, broken redirects, slow assets, and missing canonicals.",
        sampleOutput: "Clean sitemap submitted • Core Web Vitals & mobile indexing issues resolved.",
      },
      {
        step: "02",
        title: "Keyword & Search Intent Mapping",
        detail: "Maps transactional keywords to service pages and informational terms to blog guides.",
        sampleOutput: "Zero keyword cannibalization • 15 commercial pages mapped to primary queries.",
      },
      {
        step: "03",
        title: "On-Page & Schema Execution",
        detail: "Optimizes meta titles, H1-H3 structure, image alt text, internal anchors, and FAQ schema.",
        sampleOutput: "CTR-optimized meta tags + structured rich-snippet eligibility added.",
      },
      {
        step: "04",
        title: "GSC Tracking & Local Authority",
        detail: "Monitors impressions, clicks, and average position while optimizing Google Business Profile.",
        sampleOutput: "Consistent month-over-month lift in non-branded organic clicks & map calls.",
      },
    ],
  },
  {
    name: "AI-Powered Marketing Operating System",
    category: "Multi-Agent Marketing Ecosystem",
    filterGroup: "AI & Automation",
    status: "Featured AI Project • In Development",
    image: "/images/projects/marketing-os.png",
    imageAlt: "AI-Powered Marketing Operating System 6-agent architecture visual",
    description:
      "An integrated AI-powered marketing ecosystem designed to help digital marketing agencies manage end-to-end client operations through six specialized AI agents connected by automated workflows and human-in-the-loop review gates.",
    metrics: [
      { label: "Agent Network", value: "6 Specialized AI Agents" },
      { label: "Orchestration", value: "n8n, Zapier & Make.com" },
      { label: "Control Model", value: "Human-in-the-Loop QA" },
    ],
    highlights: [
      "Marketing Strategy Agent — Market research, competitor analysis & campaign positioning",
      "SEO & Content Agents — Keyword research, search intent briefs & SEO copywriting",
      "Social Media & Performance Agents — Content calendars, ad copy angles & optimization ideas",
      "Lead Generation & Analytics Agents — Lead qualification, CRM follow-ups & KPI insights",
    ],
    tech: "n8n, Zapier, Make.com, ChatGPT, Claude, Google Gemini, API Integrations, Multi-Agent Orchestration",
    agents: [
      {
        id: "strategy",
        name: "Marketing Strategy Agent",
        role: "Market Research & Positioning",
        inputs: "Client brief, ICP profile, competitor URLs",
        tools: "Perplexity, Claude, Competitor Matrix",
        output: "90-day GTM positioning brief, funnel stages, and messaging angles.",
      },
      {
        id: "seo",
        name: "SEO & Content Agents",
        role: "Search Intent & Copywriting",
        inputs: "Seed keywords, GSC export, brand tone guide",
        tools: "Google Gemini, Search Console, On-Page Checklist",
        output: "Intent-clustered keyword map + SEO-optimized long-form drafts.",
      },
      {
        id: "social",
        name: "Social Media Agent",
        role: "Calendars & Publishing",
        inputs: "Monthly campaign theme, visual templates",
        tools: "ChatGPT, Canva, Make.com Scheduler",
        output: "30-day multi-platform content calendar with platform-native hooks.",
      },
      {
        id: "performance",
        name: "Performance Marketing Agent",
        role: "Paid Ads & ROAS Optimization",
        inputs: "Google Ads & Meta Ads metrics, CPA targets",
        tools: "Claude, Meta Ads, Google Ads, GTM",
        output: "A/B ad copy variations, audience segments, and bid/budget alerts.",
      },
      {
        id: "leadgen",
        name: "Lead Generation Agent",
        role: "Qualification & Follow-Up",
        inputs: "Webhook form leads, WhatsApp/email inquiries",
        tools: "n8n, Zapier, LLM Scoring, CRM API",
        output: "Scored lead dossier + instant personalized multi-touch follow-up.",
      },
      {
        id: "analytics",
        name: "Analytics Agent",
        role: "KPI Reporting & Insights",
        inputs: "GA4, Search Console, Looker Studio feeds",
        tools: "GA4, Looker Studio, Gemini Summarizer",
        output: "Weekly executive KPI summary with anomaly flags & next actions.",
      },
    ],
    pipeline: [
      {
        step: "01",
        title: "Campaign Brief Trigger",
        detail: "Client onboarding form triggers the central orchestrator in n8n.",
        sampleOutput: "Brief parsed: B2C Brand • Target: +35% qualified leads in 60 days.",
      },
      {
        step: "02",
        title: "Parallel Agent Delegation",
        detail: "Strategy, SEO, Social, and Performance agents execute domain tasks concurrently.",
        sampleOutput: "Generated 4 ICP angles, 18 high-intent keywords, and 6 Meta ad hooks.",
      },
      {
        step: "03",
        title: "Human-in-the-Loop QA",
        detail: "Strategist reviews brand tone, compliance, and ad budgets before launch.",
        sampleOutput: "Approved winning angles; scheduled 12 posts via Make.com.",
      },
      {
        step: "04",
        title: "Closed-Loop KPI Feedback",
        detail: "Analytics & Lead Gen agents feed conversion data back to refine future prompts.",
        sampleOutput: "Weekly digest: CPL down 22% • Top converting funnel identified.",
      },
    ],
  },
  {
    name: "AI-Powered Content Marketing Workflow",
    category: "Content & Social Automation",
    filterGroup: "AI & Automation",
    status: "AI Automation • Concept",
    image: "/images/projects/content-workflow.png",
    imageAlt: "AI-Powered Content Marketing Workflow pipeline visual",
    description:
      "An AI-assisted editorial pipeline connecting audience research, content ideation, brand-voice copywriting, platform-specific social captions, and automated content calendar management.",
    metrics: [
      { label: "Content Pipeline", value: "Research → Calendar Sync" },
      { label: "Channel Fit", value: "Reels, Carousels & LinkedIn" },
      { label: "Design Link", value: "Canva Brief Automation" },
    ],
    highlights: [
      "Connects AI-assisted research and copywriting with structured agency content workflows",
      "Produces platform-specific hooks, carousel copy, and CTA variations automatically",
      "Maintains editorial consistency with scheduled publishing calendars and UTM tags",
    ],
    tech: "Perplexity, ChatGPT, Claude, n8n, Make.com, Canva, Content Calendars",
    pipeline: [
      {
        step: "01",
        title: "Trend & Niche Signal Capture",
        detail: "Surfaces timely audience questions and competitor content themes.",
        sampleOutput: "3 high-interest content pillars queued for weekly editorial sprint.",
      },
      {
        step: "02",
        title: "Multi-Format Copy Generation",
        detail: "LLM prompts produce hook variations, carousel slides, and captions.",
        sampleOutput: "Drafted 5 carousel scripts + 3 Reel voiceover hooks in brand voice.",
      },
      {
        step: "03",
        title: "Visual Brief & Approval",
        detail: "Pairs copy blocks with Canva templates for quick human sign-off.",
        sampleOutput: "Design brief synced to calendar; approved for weekly slots.",
      },
      {
        step: "04",
        title: "Scheduled Publishing",
        detail: "Automated queue pushes finalized posts at peak engagement windows.",
        sampleOutput: "100% week scheduled • UTM tracking links attached automatically.",
      },
    ],
  },
  {
    name: "AI Lead Generation & Follow-Up Automation",
    category: "CRM & Funnel Orchestration",
    filterGroup: "AI & Automation",
    status: "AI Automation • Concept",
    image: "/images/projects/lead-automation.png",
    imageAlt: "AI Lead Generation and CRM Follow-Up Automation visual",
    description:
      "An automated lead-handling system designed to organize incoming leads from paid ads and landing pages, run AI-assisted lead qualification, and trigger instant alerts and CRM follow-up sequences.",
    metrics: [
      { label: "Response Speed", value: "Instant Webhook Routing" },
      { label: "Lead Scoring", value: "AI Intent Qualification" },
      { label: "Retention", value: "Automated CRM Follow-Ups" },
    ],
    highlights: [
      "Captures inbound leads from Meta Lead Ads, Google Ads forms, and website webhooks",
      "Scores lead intent and urgency automatically before assigning to sales reps",
      "Automates CRM stage updates, team alerts, and personalized follow-up touches",
    ],
    tech: "Zapier, Make.com, n8n, LLMs, API Integrations, CRM Workflows",
    pipeline: [
      {
        step: "01",
        title: "Lead Capture Webhook",
        detail: "Incoming lead from Meta Ads or website form triggers automation immediately.",
        sampleOutput: "New Lead captured • Source: Google Search Campaign • High intent.",
      },
      {
        step: "02",
        title: "AI Qualification & Enrichment",
        detail: "LLM evaluates inquiry details, assigns priority tier, and drafts context notes.",
        sampleOutput: "Lead Score: 88/100 • Recommended Offer: Growth Marketing Audit.",
      },
      {
        step: "03",
        title: "CRM Sync & Instant Alert",
        detail: "Creates enriched CRM deal and alerts the sales team with key context.",
        sampleOutput: "CRM Deal #412 created • Instant notification delivered.",
      },
      {
        step: "04",
        title: "Automated Follow-Up Sequence",
        detail: "Sends tailored welcome message + booking link and tracks reply status.",
        sampleOutput: "Follow-up #1 sent in <60s • Follow-up #2 armed for +48h.",
      },
    ],
  },
];

const filters = [
  "All",
  "Traditional Marketing",
  "Paid Ads",
  "SEO & Content",
  "AI & Automation",
  "Instagram Posters & Videos",
  "Website Creation",
] as const;

type FilterType = (typeof filters)[number];

const Work = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<number | null>(null);
  const [selectedWebsiteIndex, setSelectedWebsiteIndex] = useState<number | null>(null);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("strategy");
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const workRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = workRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const boxes = gsap.utils.toArray<HTMLElement>(".work-box", root);
      boxes.forEach((box) => {
        revealOnScroll(box, box, { y: 46, duration: 0.85, start: "top 88%" });
      });

      const posters = gsap.utils.toArray<HTMLElement>(".poster-card", root);
      if (posters.length) {
        revealOnScroll(posters, ".posters-grid", {
          y: 36,
          duration: 0.75,
          stagger: 0.08,
          start: "top 86%",
        });
      }

      const sites = gsap.utils.toArray<HTMLElement>(".website-card", root);
      if (sites.length) {
        revealOnScroll(sites, ".websites-grid", {
          y: 36,
          duration: 0.75,
          stagger: 0.09,
          start: "top 86%",
        });
      }
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activeFilter]);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : activeFilter === "Traditional Marketing"
        ? projects.filter((p) => p.status.startsWith("Traditional"))
        : activeFilter === "Instagram Posters & Videos" ||
            activeFilter === "Website Creation"
          ? []
          : projects.filter((p) => p.filterGroup === activeFilter);

  const showShowcaseSection =
    activeFilter === "All" ||
    activeFilter === "Traditional Marketing" ||
    activeFilter === "Instagram Posters & Videos";

  const showWebsiteSection =
    activeFilter === "All" ||
    activeFilter === "Traditional Marketing" ||
    activeFilter === "Website Creation";

  const showcaseNumber =
    activeFilter === "All" ? 7 : visibleProjects.length + 1;
  const websiteNumber =
    activeFilter === "All"
      ? 8
      : showShowcaseSection
        ? visibleProjects.length + 2
        : visibleProjects.length + 1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setSelectedMediaIndex(null);
        setSelectedWebsiteIndex(null);
      } else if (selectedMediaIndex !== null) {
        if (e.key === "ArrowRight") {
          setSelectedMediaIndex((prev) =>
            prev === null ? null : (prev + 1) % instagramShowcase.length
          );
        } else if (e.key === "ArrowLeft") {
          setSelectedMediaIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + instagramShowcase.length) % instagramShowcase.length
          );
        }
      } else if (selectedWebsiteIndex !== null) {
        if (e.key === "ArrowRight") {
          setSelectedWebsiteIndex((prev) =>
            prev === null ? null : (prev + 1) % websiteDesigns.length
          );
        } else if (e.key === "ArrowLeft") {
          setSelectedWebsiteIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + websiteDesigns.length) % websiteDesigns.length
          );
        }
      }
    };
    if (selectedProject || selectedMediaIndex !== null || selectedWebsiteIndex !== null) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, selectedMediaIndex, selectedWebsiteIndex]);

  useEffect(() => {
    if (!isSimulating || !selectedProject) return;
    if (simStep >= selectedProject.pipeline.length - 1) {
      setIsSimulating(false);
      return;
    }
    const timer = setTimeout(() => {
      setSimStep((prev) => prev + 1);
    }, 850);
    return () => clearTimeout(timer);
  }, [isSimulating, simStep, selectedProject]);

  const openBlueprint = (project: WorkProject) => {
    setSelectedProject(project);
    setSelectedAgentId(project.agents?.[0]?.id ?? "strategy");
    setSimStep(0);
    setIsSimulating(false);
  };

  const runSimulation = () => {
    setSimStep(0);
    setIsSimulating(true);
  };

  const activeAgent = selectedProject?.agents?.find((a) => a.id === selectedAgentId);
  const activeMedia =
    selectedMediaIndex !== null ? instagramShowcase[selectedMediaIndex] : null;
  const activeWebsite =
    selectedWebsiteIndex !== null ? websiteDesigns[selectedWebsiteIndex] : null;

  return (
    <section className="work-section" id="work" ref={workRef}>
      <div className="work-heading">
        <h2>
          My <span>Work</span>
        </h2>
        <p className="work-subtitle">
          A balanced portfolio of proven traditional digital marketing systems
          (Google Ads, SEO, Meta Ads funnels), AI-powered marketing automation
          workflows, and scroll-stopping Instagram creative posters &amp; Reels.
        </p>

        <div className="work-filters" role="tablist" aria-label="Project categories">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              data-cursor="disable"
              className={`work-filter-btn ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="work-flex">
        {visibleProjects.map((project, index) => (
          <article className="work-box" key={project.name}>
            <div className="work-card-grid">
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>
                  <div className="work-name">
                    <div className="work-badges">
                      <span
                        className={`work-status-badge ${
                          project.status.startsWith("Traditional") ? "traditional" : ""
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="work-category-badge">{project.category}</span>
                    </div>
                    <h4>{project.name}</h4>
                  </div>
                </div>

                <p className="work-description">{project.description}</p>

                <div className="work-metrics-row">
                  {project.metrics.map((metric) => (
                    <div className="work-metric-pill" key={metric.label}>
                      <span>{metric.label}</span>
                      <strong>{metric.value}</strong>
                    </div>
                  ))}
                </div>

                <ul className="work-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h4 className="work-tools-title">Tools &amp; Execution Stack</h4>
                <p className="work-tech">{project.tech}</p>

                <div className="work-links">
                  <button
                    type="button"
                    data-cursor="disable"
                    className="work-blueprint-btn"
                    onClick={() => openBlueprint(project)}
                  >
                    {project.agents
                      ? "Launch 6-Agent Blueprint"
                      : "Inspect Strategy & Workflow"}
                    <MdArrowOutward />
                  </button>
                </div>
              </div>

              <div
                className="work-visual-card"
                data-cursor="disable"
                onClick={() => openBlueprint(project)}
                onMouseMove={(e) => handleCardParallaxMove(e, ".work-visual-img")}
                onMouseLeave={(e) => handleCardParallaxLeave(e, ".work-visual-img")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openBlueprint(project);
                  }
                }}
                aria-label={`Open blueprint for ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="work-visual-img"
                />
                <div className="work-visual-overlay">
                  <span>Click to inspect interactive breakdown</span>
                  <MdArrowOutward />
                </div>
              </div>
            </div>
          </article>
        ))}

        {showShowcaseSection && (
          <article className="work-box posters-section-box" id="instagram-posters">
            <div className="work-title">
              <h3>{String(showcaseNumber).padStart(2, "0")}</h3>
              <div className="work-name">
                <div className="work-badges">
                  <span className="work-status-badge traditional">
                    Creative Direction • Reels (9:16) &amp; Posters (4:5)
                  </span>
                  <span className="work-category-badge">
                    Scroll-Stopping Video &amp; Feed Creatives
                  </span>
                </div>
                <h4>Instagram Posters and Videos</h4>
              </div>
            </div>

            <p className="work-description">
              A 2-row showcase alternating live-playing Instagram Reels and 4:5
              editorial hook posters built for Meta Ads and organic Instagram feeds.
              Click any video or poster to view it full-screen along with its hook
              formula, objective, and placement details.
            </p>

            <div className="posters-grid">
              {instagramShowcase.map((item, idx) => (
                <button
                  type="button"
                  key={item.id}
                  data-cursor="disable"
                  className="poster-card"
                  onClick={() => setSelectedMediaIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                >
                  <div className="poster-frame">
                    {item.kind === "video" ? (
                      <video
                        src={item.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="poster-img"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="poster-img"
                      />
                    )}
                    <span
                      className={`poster-ratio-badge ${
                        item.kind === "video" ? "is-video" : ""
                      }`}
                    >
                      {item.kind === "video" && <MdVideocam className="poster-vid-icon" />}
                      {item.ratioLabel}
                    </span>
                  </div>
                  <div className="poster-meta">
                    <span className="poster-niche">{item.niche}</span>
                    <h5>{item.title}</h5>
                  </div>
                </button>
              ))}
            </div>
          </article>
        )}

        {showWebsiteSection && (
          <article className="work-box websites-section-box" id="website-creation">
            <div className="work-title">
              <h3>{String(websiteNumber).padStart(2, "0")}</h3>
              <div className="work-name">
                <div className="work-badges">
                  <span className="work-status-badge traditional">
                    Shopify • Lovable • Claude
                  </span>
                  <span className="work-category-badge">
                    D2C Storefront Architecture &amp; Conversion CRO
                  </span>
                </div>
                <h4>Website Creation</h4>
              </div>
            </div>

            <p className="work-description">
              Six conversion-engineered storefronts and B2B growth landing pages
              combining digital marketing CRO strategy with modern build platforms —
              two built on <strong>Shopify</strong>, two on <strong>Lovable</strong>,
              and two on <strong>Claude</strong>. Click any website to inspect its
              conversion architecture.
            </p>

            <div className="websites-grid">
              {websiteDesigns.map((site, idx) => (
                <button
                  type="button"
                  key={site.id}
                  data-cursor="disable"
                  className="website-card"
                  onClick={() => setSelectedWebsiteIndex(idx)}
                  onMouseMove={(e) => handleCardParallaxMove(e, ".website-img")}
                  onMouseLeave={(e) => handleCardParallaxLeave(e, ".website-img")}
                  aria-label={`Inspect ${site.brand} website design`}
                >
                  <div className="website-browser-bar">
                    <span className="wb-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="wb-url">{site.domain}</span>
                    <span
                      className={`wb-tag tag-${site.builderTag.toLowerCase()}`}
                    >
                      {site.builderTag}
                    </span>
                  </div>
                  <div className="website-frame">
                    <img
                      src={site.image}
                      alt={site.alt}
                      loading="lazy"
                      className="website-img"
                    />
                  </div>
                  <div className="website-meta">
                    <span className="website-niche">{site.niche}</span>
                    <h5>{site.brand}</h5>
                    <p className="website-hook">&ldquo;{site.heroHook}&rdquo;</p>
                    <span className="website-inspect">
                      Inspect CRO Breakdown <MdArrowOutward />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </article>
        )}
      </div>

      {selectedProject && (
        <div
          className="blueprint-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="blueprint-modal"
            data-cursor="disable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="blueprint-header">
              <div>
                <span className="blueprint-kicker">{selectedProject.status}</span>
                <h3>{selectedProject.name}</h3>
                <p>{selectedProject.category}</p>
              </div>
              <button
                type="button"
                className="blueprint-close"
                aria-label="Close blueprint"
                onClick={() => setSelectedProject(null)}
              >
                <MdClose />
              </button>
            </div>

            <div className="blueprint-banner">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="blueprint-banner-img"
              />
            </div>

            {selectedProject.agents && (
              <div className="blueprint-agents-block">
                <div className="blueprint-section-label">
                  Interactive Multi-Agent Architecture (Click an agent to inspect)
                </div>
                <div className="blueprint-agent-tabs">
                  {selectedProject.agents.map((agent) => (
                    <button
                      key={agent.id}
                      type="button"
                      className={`blueprint-agent-pill ${
                        selectedAgentId === agent.id ? "active" : ""
                      }`}
                      onClick={() => setSelectedAgentId(agent.id)}
                    >
                      {agent.name}
                    </button>
                  ))}
                </div>

                {activeAgent && (
                  <div className="blueprint-agent-card">
                    <div className="blueprint-agent-top">
                      <strong>{activeAgent.name}</strong>
                      <span>{activeAgent.role}</span>
                    </div>
                    <div className="blueprint-agent-grid">
                      <div>
                        <label>Inputs</label>
                        <p>{activeAgent.inputs}</p>
                      </div>
                      <div>
                        <label>Connected Tools</label>
                        <p>{activeAgent.tools}</p>
                      </div>
                      <div>
                        <label>Automated Output</label>
                        <p>{activeAgent.output}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="blueprint-pipeline-block">
              <div className="blueprint-pipeline-top">
                <span className="blueprint-section-label">
                  Execution Blueprint &amp; Deliverables
                </span>
                <button
                  type="button"
                  className="blueprint-sim-btn"
                  onClick={runSimulation}
                >
                  <MdPlayArrow />
                  {isSimulating ? "Simulating..." : "Simulate Execution"}
                </button>
              </div>

              <div className="blueprint-steps">
                {selectedProject.pipeline.map((node, idx) => {
                  const isActive = idx === simStep;
                  const isDone =
                    idx < simStep ||
                    (!isSimulating &&
                      simStep === selectedProject.pipeline.length - 1);
                  return (
                    <button
                      type="button"
                      key={node.step}
                      className={`blueprint-step-card ${
                        isActive ? "active" : ""
                      } ${isDone ? "done" : ""}`}
                      onClick={() => {
                        setIsSimulating(false);
                        setSimStep(idx);
                      }}
                    >
                      <div className="blueprint-step-head">
                        <span className="blueprint-step-num">{node.step}</span>
                        <span className="blueprint-step-title">{node.title}</span>
                        {(isActive || isDone) && (
                          <MdCheckCircle className="blueprint-step-check" />
                        )}
                      </div>
                      <p className="blueprint-step-detail">{node.detail}</p>
                      {(isActive || isDone) && (
                        <div className="blueprint-step-output">
                          <span>Deliverable:</span> {node.sampleOutput}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMedia && selectedMediaIndex !== null && (
        <div
          className="blueprint-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.title}
          onClick={() => setSelectedMediaIndex(null)}
        >
          <div
            className="poster-modal"
            data-cursor="disable"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="blueprint-close poster-modal-close"
              aria-label="Close media preview"
              onClick={() => setSelectedMediaIndex(null)}
            >
              <MdClose />
            </button>

            <div className="poster-modal-grid">
              <div
                className={`poster-modal-frame ${
                  activeMedia.kind === "video" ? "is-reel" : ""
                }`}
              >
                {activeMedia.kind === "video" ? (
                  <video
                    key={activeMedia.id}
                    src={activeMedia.src}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="poster-modal-img"
                  />
                ) : (
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    className="poster-modal-img"
                  />
                )}
              </div>
              <div className="poster-modal-info">
                <span className="blueprint-kicker">
                  {activeMedia.kind === "video" ? "Instagram Reel" : "Instagram Poster"}{" "}
                  {String(selectedMediaIndex + 1).padStart(2, "0")} of{" "}
                  {String(instagramShowcase.length).padStart(2, "0")} •{" "}
                  {activeMedia.duration ?? "4:5 (1080×1350)"}
                </span>
                <h3>{activeMedia.title}</h3>
                <p className="poster-modal-niche">{activeMedia.niche}</p>

                <div className="poster-detail-block">
                  <label>Hook Formula</label>
                  <p>{activeMedia.hookFormula}</p>
                </div>
                <div className="poster-detail-block">
                  <label>Campaign Objective</label>
                  <p>{activeMedia.objective}</p>
                </div>
                <div className="poster-detail-block">
                  <label>Placement &amp; Format</label>
                  <p>{activeMedia.placement}</p>
                </div>

                <div className="poster-modal-nav">
                  <button
                    type="button"
                    className="poster-nav-btn"
                    onClick={() =>
                      setSelectedMediaIndex(
                        (selectedMediaIndex - 1 + instagramShowcase.length) %
                          instagramShowcase.length
                      )
                    }
                  >
                    <MdChevronLeft /> Prev
                  </button>
                  <button
                    type="button"
                    className="poster-nav-btn"
                    onClick={() =>
                      setSelectedMediaIndex(
                        (selectedMediaIndex + 1) % instagramShowcase.length
                      )
                    }
                  >
                    Next <MdChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {activeWebsite && selectedWebsiteIndex !== null && (
        <div
          className="blueprint-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeWebsite.brand}
          onClick={() => setSelectedWebsiteIndex(null)}
        >
          <div
            className="blueprint-modal"
            data-cursor="disable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="blueprint-header">
              <div>
                <span className="blueprint-kicker">
                  Storefront {String(selectedWebsiteIndex + 1).padStart(2, "0")} of{" "}
                  {String(websiteDesigns.length).padStart(2, "0")} • {activeWebsite.platform}
                </span>
                <h3>{activeWebsite.brand}</h3>
                <p>{activeWebsite.niche}</p>
              </div>
              <button
                type="button"
                className="blueprint-close"
                aria-label="Close website preview"
                onClick={() => setSelectedWebsiteIndex(null)}
              >
                <MdClose />
              </button>
            </div>

            <div className="blueprint-banner website-modal-banner">
              <img
                src={activeWebsite.image}
                alt={activeWebsite.alt}
                className="blueprint-banner-img website-modal-img"
              />
            </div>

            <div className="website-cro-grid">
              <div className="poster-detail-block">
                <label>Above-the-Fold Hero Hook</label>
                <p>&ldquo;{activeWebsite.heroHook}&rdquo;</p>
              </div>
              <div className="poster-detail-block">
                <label>Conversion &amp; CRO Strategy</label>
                <p>{activeWebsite.croStrategy}</p>
              </div>
              <div className="poster-detail-block">
                <label>Funnel &amp; AOV Elements</label>
                <p>{activeWebsite.funnelElements}</p>
              </div>
              <div className="poster-detail-block">
                <label>Shopify &amp; Marketing Stack</label>
                <p>{activeWebsite.stack}</p>
              </div>
            </div>

            <div className="poster-modal-nav">
              <button
                type="button"
                className="poster-nav-btn"
                onClick={() =>
                  setSelectedWebsiteIndex(
                    (selectedWebsiteIndex - 1 + websiteDesigns.length) %
                      websiteDesigns.length
                  )
                }
              >
                <MdChevronLeft /> Prev Store
              </button>
              <button
                type="button"
                className="poster-nav-btn"
                onClick={() =>
                  setSelectedWebsiteIndex(
                    (selectedWebsiteIndex + 1) % websiteDesigns.length
                  )
                }
              >
                Next Store <MdChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
