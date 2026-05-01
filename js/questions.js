// ============ QUESTIONS.JS — 25 IQ TEST QUESTIONS ============

const QUESTIONS = [
  // ── GENERAL KNOWLEDGE (5) ──
  {
    id: 1,
    category: 'General Knowledge',
    type: 'GK',
    difficulty: 'Easy',
    timeLimit: 30,
    question: 'Which planet in our solar system has the most moons?',
    options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
    correct: 1,
    explanation: 'Saturn currently holds the record with 146 confirmed moons, surpassing Jupiter.'
  },
  {
    id: 2,
    category: 'General Knowledge',
    type: 'GK',
    difficulty: 'Medium',
    timeLimit: 30,
    question: 'The speed of light in a vacuum is approximately:',
    options: ['150,000 km/s', '300,000 km/s', '500,000 km/s', '1,000,000 km/s'],
    correct: 1,
    explanation: 'The speed of light in a vacuum is approximately 299,792 km/s, commonly rounded to 300,000 km/s.'
  },
  {
    id: 3,
    category: 'General Knowledge',
    type: 'GK',
    difficulty: 'Hard',
    timeLimit: 30,
    question: 'Which element has the highest melting point of all elements?',
    options: ['Osmium', 'Iridium', 'Tungsten', 'Carbon (Diamond)'],
    correct: 2,
    explanation: 'Tungsten (Wolfram) has the highest melting point at 3,422°C among all metallic elements.'
  },
  {
    id: 4,
    category: 'General Knowledge',
    type: 'GK',
    difficulty: 'Medium',
    timeLimit: 30,
    question: 'The Coriolis effect causes objects to deflect which direction in the Northern Hemisphere?',
    options: ['Left', 'Right', 'Straight', 'Depends on the object'],
    correct: 1,
    explanation: 'Due to Earth\'s rotation, moving objects in the Northern Hemisphere deflect to the right (clockwise).'
  },
  {
    id: 5,
    category: 'General Knowledge',
    type: 'GK',
    difficulty: 'Hard',
    timeLimit: 30,
    question: 'Which country has the most natural UNESCO World Heritage Sites?',
    options: ['China', 'Italy', 'Germany', 'Australia'],
    correct: 0,
    explanation: 'China has the most natural UNESCO World Heritage Sites, with remarkable landscapes including Zhangjiajie.'
  },

  // ── MATH & NUMBERS (5) ──
  {
    id: 6,
    category: 'Math & Numbers',
    type: 'MATH',
    difficulty: 'Easy',
    timeLimit: 45,
    question: 'What is the next number in the sequence: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '46'],
    correct: 1,
    explanation: 'Pattern: n(n+1). So: 2=1×2, 6=2×3, 12=3×4, 20=4×5, 30=5×6, 42=6×7.'
  },
  {
    id: 7,
    category: 'Math & Numbers',
    type: 'MATH',
    difficulty: 'Medium',
    timeLimit: 60,
    question: 'If a train travels at 90 km/h and needs to cover 270 km, how many minutes will it take?',
    options: ['150 minutes', '180 minutes', '200 minutes', '210 minutes'],
    correct: 1,
    explanation: 'Time = Distance/Speed = 270/90 = 3 hours = 180 minutes.'
  },
  {
    id: 8,
    category: 'Math & Numbers',
    type: 'MATH',
    difficulty: 'Medium',
    timeLimit: 60,
    question: 'What is 15% of 240?',
    options: ['30', '36', '38', '42'],
    correct: 1,
    explanation: '15% of 240 = 0.15 × 240 = 36.'
  },
  {
    id: 9,
    category: 'Math & Numbers',
    type: 'MATH',
    difficulty: 'Hard',
    timeLimit: 75,
    question: 'Find the missing number: 3, 7, 13, 21, 31, ?',
    options: ['41', '43', '45', '47'],
    correct: 1,
    explanation: 'Differences: 4, 6, 8, 10, 12. Each difference increases by 2. So 31 + 12 = 43.'
  },
  {
    id: 10,
    category: 'Math & Numbers',
    type: 'MATH',
    difficulty: 'Hard',
    timeLimit: 60,
    question: 'A rectangle has a perimeter of 48 cm. If the length is twice the width, what is the area?',
    options: ['96 cm²', '120 cm²', '128 cm²', '144 cm²'],
    correct: 2,
    explanation: '2(l+w) = 48, l = 2w → 2(3w) = 48 → w = 8, l = 16. Area = 8 × 16 = 128 cm².'
  },

  // ── LOGICAL REASONING (5) ──
  {
    id: 11,
    category: 'Logical Reasoning',
    type: 'LOGIC',
    difficulty: 'Easy',
    timeLimit: 45,
    question: 'All cats have tails. Tom is a cat. Therefore:',
    options: ['Tom might have a tail', 'Tom has a tail', 'Cats sometimes have tails', 'This is unknowable'],
    correct: 1,
    explanation: 'This is classic syllogistic deduction: All A have B, X is A → X has B.'
  },
  {
    id: 12,
    category: 'Logical Reasoning',
    type: 'LOGIC',
    difficulty: 'Medium',
    timeLimit: 60,
    question: 'If A > B, B > C, and C > D, which of the following MUST be true?',
    options: ['A > D', 'D > A', 'A = D', 'Cannot determine'],
    correct: 0,
    explanation: 'By transitivity: A > B > C > D, therefore A > D must be true.'
  },
  {
    id: 13,
    category: 'Logical Reasoning',
    type: 'LOGIC',
    difficulty: 'Hard',
    timeLimit: 75,
    question: 'In a party, every person shakes hands with every other person exactly once. If there are 10 people, how many handshakes occur?',
    options: ['40', '45', '50', '55'],
    correct: 1,
    explanation: 'Formula: n(n-1)/2 = 10×9/2 = 45 handshakes.'
  },
  {
    id: 14,
    category: 'Logical Reasoning',
    type: 'LOGIC',
    difficulty: 'Medium',
    timeLimit: 60,
    question: 'A is the father of B. B is the mother of C. What is A to C?',
    options: ['Uncle', 'Grandfather', 'Godfather', 'Father'],
    correct: 1,
    explanation: 'A is B\'s father. B is C\'s mother. So A is the maternal grandfather of C.'
  },
  {
    id: 15,
    category: 'Logical Reasoning',
    type: 'LOGIC',
    difficulty: 'Hard',
    timeLimit: 90,
    question: 'If MANGO is coded as NBOHP, how is APPLE coded?',
    options: ['BQQMF', 'BQQLE', 'BQPME', 'CQQMF'],
    correct: 0,
    explanation: 'Each letter is shifted +1. A→B, P→Q, P→Q, L→M, E→F = BQQMF.'
  },

  // ── SPATIAL INTELLIGENCE (5) ──
  {
    id: 16,
    category: 'Spatial Intelligence',
    type: 'SPATIAL',
    difficulty: 'Easy',
    timeLimit: 45,
    question: 'How many faces does a cube have?',
    options: ['4', '6', '8', '12'],
    correct: 1,
    explanation: 'A cube has 6 faces, 8 vertices, and 12 edges.'
  },
  {
    id: 17,
    category: 'Spatial Intelligence',
    type: 'SPATIAL',
    difficulty: 'Medium',
    timeLimit: 60,
    question: 'If you fold a square piece of paper in half diagonally twice and cut the corner, how many holes appear when unfolded?',
    options: ['1', '2', '4', '8'],
    correct: 2,
    explanation: 'Each diagonal fold doubles the layers, so cutting one corner creates 4 holes when unfolded.'
  },
  {
    id: 18,
    category: 'Spatial Intelligence',
    type: 'SPATIAL',
    difficulty: 'Medium',
    timeLimit: 60,
    question: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
    options: ['0°', '7.5°', '15°', '22.5°'],
    correct: 1,
    explanation: 'At 3:15, minute hand = 90°. Hour hand = 90° + 15×0.5 = 97.5°. Difference = 7.5°.'
  },
  {
    id: 19,
    category: 'Spatial Intelligence',
    type: 'SPATIAL',
    difficulty: 'Hard',
    timeLimit: 75,
    question: 'If a 3D cube is painted on all faces and then cut into 27 equal small cubes, how many small cubes have exactly 2 painted faces?',
    options: ['8', '12', '16', '20'],
    correct: 1,
    explanation: 'Small cubes with 2 painted faces are on the edges (not corners): 12 edge positions × 1 = 12.'
  },
  {
    id: 20,
    category: 'Spatial Intelligence',
    type: 'SPATIAL',
    difficulty: 'Hard',
    timeLimit: 60,
    question: 'How many triangles are in a regular hexagon divided by all its diagonals?',
    options: ['12', '18', '24', '36'],
    correct: 2,
    explanation: 'A regular hexagon divided by all diagonals contains exactly 24 triangles of various sizes.'
  },

  // ── LANGUAGE & VOCABULARY (5) ──
  {
    id: 21,
    category: 'Language & Vocabulary',
    type: 'LANG',
    difficulty: 'Easy',
    timeLimit: 30,
    question: 'Choose the word most opposite in meaning to "EPHEMERAL":',
    options: ['Fleeting', 'Transient', 'Eternal', 'Temporary'],
    correct: 2,
    explanation: 'Ephemeral means lasting a short time. Its antonym is "eternal" (lasting forever).'
  },
  {
    id: 22,
    category: 'Language & Vocabulary',
    type: 'LANG',
    difficulty: 'Medium',
    timeLimit: 30,
    question: 'Complete the analogy: Book is to Library as Painting is to:',
    options: ['Canvas', 'Artist', 'Gallery', 'Museum'],
    correct: 2,
    explanation: 'Books are displayed in a library; paintings are displayed in a gallery.'
  },
  {
    id: 23,
    category: 'Language & Vocabulary',
    type: 'LANG',
    difficulty: 'Medium',
    timeLimit: 30,
    question: 'Which word does NOT belong in this group: Spinach, Kale, Broccoli, Banana, Arugula?',
    options: ['Spinach', 'Broccoli', 'Banana', 'Arugula'],
    correct: 2,
    explanation: 'All others are leafy green vegetables. Banana is a fruit.'
  },
  {
    id: 24,
    category: 'Language & Vocabulary',
    type: 'LANG',
    difficulty: 'Hard',
    timeLimit: 30,
    question: 'What does the word "LACONIC" mean?',
    options: ['Extremely talkative', 'Using very few words', 'Feeling lonely', 'Being unpredictable'],
    correct: 1,
    explanation: 'Laconic means using very few words — brief and concise. Derived from the Laconians (Spartans).'
  },
  {
    id: 25,
    category: 'Language & Vocabulary',
    type: 'LANG',
    difficulty: 'Hard',
    timeLimit: 30,
    question: 'Identify the correct meaning: "The professor\'s ABSTRUSE lecture left students bewildered."',
    options: ['Clear and simple', 'Difficult to understand', 'Poorly organized', 'Uninteresting'],
    correct: 1,
    explanation: '"Abstruse" means difficult to understand, especially for its complexity. Students were bewildered.'
  }
];

// Category color/icon mapping
const CATEGORY_META = {
  'General Knowledge':    { icon: '🌍', color: '#00f5d4', short: 'GK' },
  'Math & Numbers':       { icon: '🔢', color: '#f5c842', short: 'MATH' },
  'Logical Reasoning':    { icon: '🧩', color: '#7b2ff7', short: 'LOGIC' },
  'Spatial Intelligence': { icon: '🔷', color: '#ff4dab', short: 'SPATIAL' },
  'Language & Vocabulary':{ icon: '📚', color: '#00e67a', short: 'LANG' }
};
