// Central per-route SEO metadata for the routes that don't need case-study
// content (home, about, projects index, case-studies index, 404). Consumed
// eagerly by the client (src/hooks/useSeo.js) on every page, so this file
// deliberately does NOT import src/data/caseStudiesData.js — that data is
// only needed by the case-study detail page, which is already React.lazy
// loaded (see src/seo/caseStudySeo.js). Pulling it in here would add it to
// every route's initial bundle, including the home page.
import { PERSON_NAME, HEADLINE, HOME_TITLE, HOME_DESCRIPTION, buildMeta, personJsonLd, breadcrumbJsonLd, organizationJsonLd, websiteJsonLd } from './seoBase.js';
import { facts, getStat } from '../data/facts.js';

const HOME = buildMeta({
  path: '/',
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  jsonLd: [personJsonLd(), organizationJsonLd(), websiteJsonLd()],
});

const ABOUT = buildMeta({
  path: '/about',
  title: `About ${PERSON_NAME} | ${HEADLINE}`,
  description: `${HEADLINE} based in Toronto. ${getStat('Engagements').value} engagements across six industries, ${facts.georgeBrownShort} Dean's Honour List, Rotman School of Management.`,
  jsonLd: [personJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
});


const PROJECTS = buildMeta({
  path: '/projects',
  title: `Selected Work & Projects | ${PERSON_NAME} | ${HEADLINE}`,
  description: 'Public-safe case studies in AI requirements, method definitions, process automations, and systems rollouts.',
  jsonLd: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }])],
});

const CASE_STUDIES = buildMeta({
  path: '/case-studies',
  title: `Case Studies | ${PERSON_NAME} | ${HEADLINE}`,
  description: 'Detailed case studies on AI business analysis, requirements definition, human-in-the-loop design, and workflow adoption.',
  jsonLd: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }])],
});

const NOT_FOUND = buildMeta({
  path: '/404',
  title: `404 - Page Not Found | ${PERSON_NAME}`,
  description: 'The page you are looking for does not exist or has been relocated.',
  jsonLd: [],
  // 404s shouldn't be indexed -- there's nothing here for Google to rank.
  robots: 'noindex, follow',
});

export const SEO = {
  home: HOME,
  about: ABOUT,
  projects: PROJECTS,
  caseStudies: CASE_STUDIES,
  notFound: NOT_FOUND,
};

export { HOME, ABOUT, PROJECTS, CASE_STUDIES, NOT_FOUND };
