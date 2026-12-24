import { SKILLS } from './skills';

export const AREAS = [
  { name: 'Web Development', cards: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Redux', 'Tailwind CSS', 'Bootstrap'] },
  { name: 'Backend Development', cards: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'] },
  { name: 'Real-time Apps', cards: ['Socket.io', 'Node.js', 'MongoDB', 'JWT'] },
  { name: 'AI Integration', cards: ['Gemini API', 'OpenAI API'] },
];

// Cards that are not in the skills list
const EXTRA = [
  ['REST APIs', '', '#d5f5f8', '#07798c'],
  ['JWT', '', '#18181b', '#ffffff'],
];

const ALL = [...SKILLS, ...EXTRA];
export const SLOT_COUNT = 24;

// Repeat one area's cards until all slots are filled
export const slotsFor = (index) => {
  const { cards } = AREAS[index];
  return Array.from({ length: SLOT_COUNT }, (_, i) =>
    ALL.find((skill) => skill[0] === cards[i % cards.length]));
};