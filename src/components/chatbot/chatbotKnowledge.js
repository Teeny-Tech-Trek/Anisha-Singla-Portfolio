// Everything the portfolio assistant is allowed to say, generated from
// src/data/facts.js so it can never drift from the site.
//
// TODO(Anisha): the assistant's answers come from the NetTwin service
// (see api/chatbotApi.js), which keeps its own instructions and knowledge.
// This site cannot see or change them. Paste the output of
// buildChatbotInstructions() into the twin's instructions in NetTwin, and
// replace its stored knowledge with buildChatbotFacts().
import { facts } from '../../data/facts.js';

export const CHATBOT_NO_ANSWER = `I don't have that, please email Anisha at ${facts.email}.`;

export const CHATBOT_RULE =
  `Answer only from the facts provided. If the answer is not there, say: ${CHATBOT_NO_ANSWER} ` +
  'Never state a number that is not in the facts. Never discuss revenue, client names or anything under NDA.';

export function buildChatbotFacts() {
  const stats = facts.stats.map((s) => `${s.value} ${s.label}`).join(', ');
  const roles = facts.roles
    .map((r) => `- ${r.title}, ${r.org}, ${r.dates}${r.place ? `, ${r.place}` : ''}.${r.note ? ` ${r.note}` : ''}`)
    .join('\n');

  return [
    `Name: ${facts.name}`,
    `Headline: ${facts.headline}`,
    `Focus: ${facts.subHeadline}`,
    `What she does: ${facts.valueLine} ${facts.heroParagraph}`,
    `Experience: ${facts.experience}`,
    `In numbers: ${stats}`,
    `Team: she works with ${facts.team}; she specifies, reviews and accepts, and the engineers build.`,
    `Roles:\n${roles}`,
    `Products: ${facts.products}`,
    `Measured saving: ${facts.onlySaving}`,
    `Education: ${facts.georgeBrown}; ${facts.rotman}`,
    `Work authorization: ${facts.workAuth}`,
    `Availability: ${facts.availability}`,
    `Contact: ${facts.email}, ${facts.linkedin}, ${facts.github}`,
    `Resume: ${facts.resumeFile}`,
  ].join('\n');
}

export function buildChatbotInstructions() {
  return `${CHATBOT_RULE}\n\nFacts:\n${buildChatbotFacts()}`;
}
