// Homepage "Case studies": three summaries, each linking to its page in
// caseStudiesData.js. Every line here comes from text already on the site.
// A field left out is simply not shown on the card.
import { facts } from './facts.js';

export const selectedWork = [
  {
    slug: 'retrieval-assistant-for-our-own-website',
    title: 'A retrieval assistant for our own website',
    summary: "Teeny Tech Trek's website chatbot and Neo Script.",
    // TODO(Anisha): add one line each for problem, approach and outcome once the
    // case study page is written. No numbers until you confirm them.
  },
  {
    slug: 'five-automations-on-a-factory-floor',
    title: 'Five automations on a factory floor',
    problem:
      'A precision spare-parts exporter handled domestic and international orders through fragmented, manual paper-and-spreadsheet workflows.',
    approach:
      'I specified five process automations across quotation, order tracking and production reporting, and managed the developer who built them.',
    outcome: 'Saved ' + facts.onlySaving + '.',
  },
  {
    slug: 'tech-trekkers-suite-product-strategy',
    title: 'Tech Trekkers Suite product strategy',
    problem:
      'Engineering bench capacity between client engagements, used to build proof-of-concept AI productivity products.',
    approach:
      'I defined the product lines and target personas, the shared agentic engine, the pricing models and the model selection per feature.',
    outcome: facts.products + '. Working demonstrations; no external commercial users yet.',
  },
];
