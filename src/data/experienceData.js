// The Experience timeline. Plain data (no React), so the pre-render script can
// write the same text into the static HTML.
import { getRole } from './facts.js';

// Title, organisation and dates come from facts.js so they match everywhere.
const fromFacts = (org, title) => {
  const r = getRole(org, title);
  return { role: r.title, company: r.org, period: r.dates };
};

export const experiences = [
  {
    ...fromFacts('APT Growth Digital Inc.'),
    location: 'Toronto, ON',
    badge: 'Current',
    tags: ['AEO / GEO', 'Answer Engine Optimization', 'AI Strategy', 'Market Research'],
    bullets: [
      'Delivered an answer-engine and generative-engine optimization (AEO/GEO) visibility audit for a client account, testing brand mentions and citations across ChatGPT, Gemini, and Perplexity, and recommending page-level and content-gap changes.',
      'Produce AI-enabled research and strategy documents for internal teams and client accounts.',
      'Apply a Discover, Fix, Publish, Monitor, Benchmark methodology originally developed on an AEO/GEO visibility platform project in 2025.',
    ],
  },
  {
    ...fromFacts('Teeny Tech Trek'),
    location: 'Mohali, India (Remote)',
    badge: 'Founder',
    tags: ['Business Analysis', 'Requirements Analysis', 'Generative AI', 'Stakeholder Management', 'Agile Delivery'],
    bullets: [
      'Ran discovery, scoping, and proposals on 15 engagements for 10 clients across six industries: wrote proposals, pricing models, and statements of work (SOW), winning paid work with 5-star client reviews. Several engagements are under NDA and described only in conversation.',
      'Turned ambiguous requirements into specifications, user stories, and acceptance criteria, set sprint priorities and budgets, and signed off on releases built by a team of up to five engineers, employees, and contractors.',
      'Defined method and functional requirements for an AI search visibility (AEO/GEO) platform built with a partner studio on n8n, Python, and Gemini: Discover, Fix, Publish, Monitor, Benchmark.',
      'Set product strategy for three in-house products on a shared agentic engine (Neo Script, NexEstate, NetTwin): target users, pricing models, and model selection. Built by the engineering team; live as demos.',
      'Delivered solo generative image and video previsualisation for an ecotourism pitch (Orlina Ventures) using Google Flow and generative tools; paid and publicly credited.',
      'Facilitated "Unlock AI", a hands-on workshop for business owners; delivered product demonstrations at TiECon Chandigarh 2026.',
      'Since September 2026, the consultancy runs day to day under its team lead; I own client relationships, priorities, and budgets.',
    ],
  },
  {
    ...fromFacts('Appu International', 'Project Manager'),
    location: 'Ludhiana, India (Hybrid)',
    tags: ['Project Management', 'Process Improvement', 'Business Automation', 'Vendor Management', 'Export Operations'],
    bullets: [
      'Ran a small team (three staff) across customer handling, export operations, and process improvement within a precision spare-parts manufacturer serving domestic customers and buyers in North America and the Middle East.',
      'Designed five process automations across quotation, order tracking, and production reporting and managed the developer who built them; staff estimated a saving of about 10 hours a week.',
      'Set up the export documentation and logistics process (commercial invoices, packing lists, certificates of origin, and freight-forwarder coordination) with a checklist and tracking system that others could run.',
      'Prepared and negotiated commercial quotations on production costings for domestic and export RFQs.',
      'Managed the agency that built the company’s export brand and website (Solvoka) and ran outbound outreach to overseas buyers.',
      'Founded Teeny Tech Trek during this period with the company’s written agreement.',
    ],
  },
  {
    ...fromFacts('startGBC, George Brown College'),
    location: 'Toronto, ON',
    tags: ['Program Design', 'Advising', 'Governance', 'Community Building'],
    bullets: [
      'Paid student advisory position at George Brown College’s entrepreneurship hub.',
      'Authored the Entrepreneurship Club’s constitution, operating plan, and programming model (weekly book club, masterclasses, discussion panels, and case sessions); the club launched and continues student-led.',
      'Ran and co-ran founder workshops and events; advised student founders informally at events and drop-in sessions.',
    ],
  },
  {
    ...fromFacts('Appu International', 'IT Implementation and Coordination Specialist'),
    location: 'Ludhiana, India',
    tags: ['IT Implementation', 'Change Management', 'Master Data', 'SOP Authoring', 'Systems Rollout'],
    bullets: [
      'First professional role following B.Tech, assisting a precision-engineering manufacturer in moving from paper-based workflows to digital systems.',
      'Evaluated system options and recommended an inventory and production-tracking platform; coordinated vendor through setup, testing, and go-live in stores and production.',
      'Cleaned master data and reconciled physical stock counts, the most critical phase of rollout; authored standard operating procedures (SOPs) and trained three staff members in group sessions.',
      'Built owner’s Excel reporting models for sales, inventory, and production; configured company domain, email, website, and B2B portal presence.',
    ],
  },
];
