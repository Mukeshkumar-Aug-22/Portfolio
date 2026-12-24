export const PROJECTS = [
  {
    title: 'FlashDeal', art: 'deal', color: '#e4e4ff',
    summary: 'AI-powered price comparison across 10+ platforms.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    points: ['Results in under 300 ms.', 'Gemini API summaries and recommendations.', 'Caching makes repeat searches 95% faster and cuts API costs by 70%.'],
  },
  {
    title: 'Real-time chat app', art: 'chat', color: '#dcf3df',
    summary: 'Instant messaging with secure sign-in.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    points: ['Under 100 ms latency for 200+ users.', 'JWT-protected sessions.', 'Profile updates appear without reloading.'],
  },
  {
    title: 'E-commerce web app', art: 'shop', color: '#ffded0',
    summary: 'Shopping with recommendations and a live total.',
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    points: ['Related product recommendations.', 'Price updates instantly at checkout.'],
  },
];

// icon is the skill name whose logo appears on the card
export const CERTIFICATES = [
  { name: 'JavaScript', bg: '#ffdf1b', fg: '#111', icon: 'JavaScript', text: 'ES6+, asynchronous programming, DOM manipulation and event handling.' },
  { name: 'Graphics and animation', bg: '#f6c3d3', fg: '#7a1546', text: 'Visual communication, UI/UX principles, typography, color theory and design software.' },
  { name: 'HTML', bg: '#ee4d24', fg: '#fff', icon: 'HTML5', text: 'Semantic HTML5, accessibility, document structure and responsive pages.' },
];
