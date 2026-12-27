import { ALL_SKILLS } from './extra';

export const AREAS = [
  { name: 'Web Development', cards: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Redux', 'Tailwind CSS', 'Bootstrap'] },
  { name: 'Backend Development', cards: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'] },
  { name: 'Real-time Apps', cards: ['Socket.io', 'Node.js', 'MongoDB'] },
  { name: 'AI Integration', cards: ['Gemini API', 'OpenAI API'] },
    { name: 'UI & Styling', cards: ['Material UI', 'Tailwind CSS', 'Bootstrap', 'CSS3', 'HTML5'] },
  { name: 'Networking', cards: ['LAN', 'MAN', 'WAN', 'OSI Model', 'HTTP', 'HTTPS', 'DNS', 'TCP', 'UDP', 'FTP', 'SMTP', 'POP3'] },
];

export const SLOT_COUNT = 24;

// Repeat one area's cards until all slots are filled
export const slotsFor = (index) => {
  const { cards } = AREAS[index];
  return Array.from({ length: SLOT_COUNT }, (_, i) =>
    ALL_SKILLS.find((skill) => skill[0] === cards[i % cards.length]));
};