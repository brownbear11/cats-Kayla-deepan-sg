import { QuizQuestion } from '../types';

export const STATIC_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which large cat breed is known as the "Gentle Giant" and features water-resistant fur and lynx-like ear tufts?',
    options: ['Persian', 'Maine Coon', 'Siamese', 'British Shorthair'],
    correctAnswerIndex: 1,
    explanation: 'The Maine Coon is the largest domestic cat breed, famous for its friendly personality, lynx ear tufts, and water-resistant coat.',
    category: 'Breed Identification',
    difficulty: 'Easy'
  },
  {
    id: 'q2',
    question: 'Why are Siamese kittens born completely white when first delivered?',
    options: [
      'They lack hair pigments at birth',
      'Their dark point coloration is temperature-dependent and develops in cooler body extremities',
      'It is a special camouflage adaptation for desert sand',
      'They only turn dark when exposed to sunlight'
    ],
    correctAnswerIndex: 1,
    explanation: 'Siamese cats carry a temperature-sensitive enzyme. Inside the warm womb, pigments are inhibited. After birth, cooler body parts (ears, paws, tail, face) develop dark points!',
    category: 'Origins & History',
    difficulty: 'Medium'
  },
  {
    id: 'q3',
    question: 'Which hairless breed originated in Canada in 1966 due to a natural genetic mutation?',
    options: ['Devon Rex', 'Cornish Rex', 'Sphynx', 'Lykoi'],
    correctAnswerIndex: 2,
    explanation: 'The Sphynx originated in Toronto, Canada in 1966 when a hairless kitten named Prune was born to a domestic short-haired cat.',
    category: 'Origins & History',
    difficulty: 'Easy'
  },
  {
    id: 'q4',
    question: 'What distinctive posture is the Scottish Fold cat famous for adopting while sitting?',
    options: [
      'Standing on front legs like a gymnast',
      'Sitting upright on their hind legs like a Buddha or meerkat',
      'Sleeping curled up upside down',
      'Crossed legs sitting'
    ],
    correctAnswerIndex: 1,
    explanation: 'Scottish Folds are famous for sitting in the "Buddha Position" or "Meerkat Stance" — resting flat on their tail base with tummy exposed!',
    category: 'Personality & Traits',
    difficulty: 'Easy'
  },
  {
    id: 'q5',
    question: 'Which exotic domestic cat breed is famous for having leopard-like rosette spots and a shimmering "glitter coat"?',
    options: ['Abyssinian', 'Bengal', 'Savannah', 'Ocicat'],
    correctAnswerIndex: 1,
    explanation: 'Bengals were created by crossing domestic cats with the Asian Leopard Cat. Their coat often has a gold glitter effect that shimmers in light!',
    category: 'Breed Identification',
    difficulty: 'Medium'
  },
  {
    id: 'q6',
    question: 'Why is the Ragdoll cat named "Ragdoll"?',
    options: [
      'Because they were made from rag scraps in a doll factory',
      'Because they tend to go completely limp and relaxed in your arms when held',
      'Because their coat resembles rag yarn',
      'Because they make no sound at all'
    ],
    correctAnswerIndex: 1,
    explanation: 'Ragdolls were bred for their calm, affectionate nature and famously relax into a limp state when picked up, like a soft rag doll!',
    category: 'Personality & Traits',
    difficulty: 'Easy'
  },
  {
    id: 'q7',
    question: 'Which ancient cat breed pulling Goddess Freyja\'s chariot is featured prominently in Norse Mythology?',
    options: ['Siberian', 'Norwegian Forest Cat', 'Turkish Angora', 'Russian Blue'],
    correctAnswerIndex: 1,
    explanation: 'In Norse mythology, the Norwegian Forest Cat (Norsk Skogkatt) pulled the chariot of Freyja, the goddess of love and beauty!',
    category: 'Origins & History',
    difficulty: 'Hard'
  },
  {
    id: 'q8',
    question: 'Which purebred cat MUST have pure white "gloves" on all four paws according to show standards?',
    options: ['Birman', 'Ragdoll', 'Siamese', 'Snowshoe'],
    correctAnswerIndex: 0,
    explanation: 'The Birman ("Sacred Cat of Burma") is famous for requiring flawless white gloves on all four paws!',
    category: 'Care & Health',
    difficulty: 'Medium'
  },
  {
    id: 'q9',
    question: 'Which cat breed inspired the smiling "Cheshire Cat" in Lewis Carroll\'s Alice in Wonderland?',
    options: ['American Shorthair', 'British Shorthair', 'Chartreux', 'Russian Blue'],
    correctAnswerIndex: 1,
    explanation: 'The chubby round face and smiling expression of the British Shorthair inspired Lewis Carroll\'s Cheshire Cat illustration!',
    category: 'Origins & History',
    difficulty: 'Medium'
  },
  {
    id: 'q10',
    question: 'Which cat breed is known for producing lower amounts of the Fel d 1 protein, making them friendlier for mild allergy sufferers?',
    options: ['Persian', 'Russian Blue', 'Maine Coon', 'Himalayan'],
    correctAnswerIndex: 1,
    explanation: 'Russian Blues naturally produce lower levels of Fel d 1 glycoprotein in their saliva and skin, making them easier on mild cat allergy sufferers.',
    category: 'Care & Health',
    difficulty: 'Hard'
  }
];
