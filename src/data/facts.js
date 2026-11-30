// Single source of truth for every fact shown on the site (hero, About, SEO,
// footer, chatbot, experience). Change a fact here, not in a component.
// Plain data only (no imports), so the Node build scripts can read it too.
export const facts = {
  name: "Anisha Singla",
  headline: "AI Solutions & Implementation Consultant",
  subHeadline: "Technical Business Analysis · GenAI, RAG & Workflow Automation · Toronto",
  valueLine: "I turn business requirements into AI solutions that teams adopt.",
  heroParagraph:
    "I find the use case, write the requirements and acceptance criteria, choose the model and retrieval approach, and review what engineers build until it is signed off.",
  experience: "3 years of professional experience, 2 of them in applied AI",
  stats: [
    { value: 10, label: "Clients" },
    { value: 15, label: "Engagements" },
    { value: 6, label: "Industries" },
    { value: 2, label: "Years in applied AI" },
  ],
  team: "a team of up to five engineers",
  roles: [
    { title: "AI-Powered Digital Marketing Consultant", org: "APT Growth Digital Inc.", dates: "Sep 2026 to Present", place: "Toronto" },
    { title: "Founder and AI Strategist", org: "Teeny Tech Trek", dates: "Sep 2024 to Present", note: "Day-to-day delivery is now led by the team lead." },
    { title: "Project Manager", org: "Appu International", dates: "Jun 2024 to Aug 2026" },
    { title: "Support Advisor", org: "startGBC, George Brown College", dates: "Sep 2023 to Dec 2023" },
    { title: "IT Implementation and Coordination Specialist", org: "Appu International", dates: "Sep 2021 to Jul 2022" },
  ],
  products: "Three products on one shared agentic engine: Neo Scripting, NexEstate and NetTwin",
  onlySaving: "about 10 hours a week (staff estimate) from five process automations at Appu International",
  rotman: "Generative and Agentic AI for Business: Driving Growth and Competitive Advantage, Rotman School of Management (in progress)",
  georgeBrown: "George Brown Polytechnic (formerly George Brown College)",
  // Short form for later mentions on a page, after `georgeBrown` has been used once.
  georgeBrownShort: "George Brown Polytechnic",
  workAuth: "Valid PGWP · no sponsorship required",
  availability: "Open to full-time roles in Toronto",
  email: "anishasingla23@gmail.com",
  linkedin: "https://www.linkedin.com/in/singlaanisha",
  github: "https://github.com/Anisha-Singla-22",
  resumeFile: "/Anisha_Singla_Resume.pdf",
};

// Look up a role by organisation and (optionally) title, so components never
// depend on the order of `facts.roles`.
export function getRole(org, title) {
  return facts.roles.find((r) => r.org === org && (!title || r.title === title));
}

export function getStat(label) {
  return facts.stats.find((s) => s.label === label);
}
