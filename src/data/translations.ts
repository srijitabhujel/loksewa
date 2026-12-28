import type { BilingualText, Language } from '../types';

export function t(text: BilingualText | undefined, lang: Language): string {
  if (!text) return '';
  if (lang === 'ne' && text.ne) return text.ne;
  return text.en;
}

export const UI_TEXT = {
  brandName: { en: 'LokSewa Prep', ne: 'लोकसेवा प्रेप' },
  tagline: { en: 'Learn • Practice • Succeed', ne: 'सिक्नुहोस् • अभ्यास गर्नुहोस् • सफल हुनुहोस्' },
  nav: {
    home: { en: 'Home', ne: 'गृहपृष्ठ' },
    subjects: { en: 'Subjects', ne: 'विषयहरू' },
    iq: { en: 'IQ Practice', ne: 'आइक्यू अभ्यास' },
    mock: { en: 'Mock Tests', ne: 'नमुना परीक्षा' },
    previous: { en: 'Previous Questions', ne: 'पुराना प्रश्नहरू' },
    saved: { en: 'My Revision', ne: 'मेरो पुनरावलोकन' },
    startPractice: { en: 'Start Practice', ne: 'अभ्यास सुरु गर्नुहोस्' },
    questionBank: { en: 'Question Bank', ne: 'प्रश्न संग्रह' },
  },
  hero: {
    titleBefore: { en: 'Your Journey to ', ne: 'तपाईंको ' },
    titleHighlight: { en: 'Lok Sewa', ne: 'लोक सेवा' },
    titleAfter: { en: ' Starts Here.', ne: ' यात्रा यहाँबाट सुरु हुन्छ।' },
    subtitle: {
      en: 'Prepare smarter with practice questions, IQ tests, subject-wise notes and mock examinations — all in one free learning platform.',
      ne: 'अभ्यास प्रश्नहरू, आइक्यू परीक्षण, विषयगत नोट्स र नमुना परीक्षाहरूसहित स्मार्ट तयारी गर्नुहोस् — एउटै निःशुल्क सिकाइ प्लेटफर्ममा।',
    },
    primaryBtn: { en: 'Start Practicing', ne: 'अभ्यास सुरु गर्नुहोस्' },
    secondaryBtn: { en: 'Explore Subjects', ne: 'विषयहरू हेर्नुहोस्' },
  },
  sections: {
    exploreSubjects: { en: 'Explore Subjects', ne: 'विषयहरू अन्वेषण गर्नुहोस्' },
    exploreSubjectsSub: {
      en: 'Structured study notes, topic guides, and original practice questions across ten core preparation areas.',
      ne: 'दश मुख्य तयारी क्षेत्रहरूमा व्यवस्थित अध्ययन नोट्स, विषय सूची र मौलिक अभ्यास प्रश्नहरू।',
    },
    prepareByExam: { en: 'Prepare by Examination', ne: 'परीक्षा अनुसार तयारी गर्नुहोस्' },
    prepareByExamSub: {
      en: 'Focused practice pathways tailored for major Nepal civil service examination tracks.',
      ne: 'नेपालको निजामती सेवाका प्रमुख परीक्षाहरूका लागि केन्द्रित अभ्यास मार्गहरू।',
    },
    howItWorks: { en: 'How It Works', ne: 'यसले कसरी काम गर्छ' },
    howItWorksSub: {
      en: 'A simple three-step self-study routine built for independent learners.',
      ne: 'स्वतन्त्र विद्यार्थीहरूका लागि बनाइएको सरल तीन-चरणीय स्वअध्ययन प्रक्रिया।',
    },
    dailyQuestion: { en: 'Daily Practice Question', ne: 'दैनिक अभ्यास प्रश्न' },
    dailyQuestionSub: {
      en: 'Test your reasoning with one carefully verified original practice question every day.',
      ne: 'हरेक दिन एउटा प्रमाणित मौलिक अभ्यास प्रश्नमार्फत आफ्नो तयारी परीक्षण गर्नुहोस्।',
    },
    yourProgress: { en: 'Your Learning Progress', ne: 'तपाईंको सिकाइ प्रगति' },
    yourProgressSub: {
      en: 'Saved locally on this device. No account or registration required.',
      ne: 'यो उपकरणमा स्थानीय रूपमा सुरक्षित गरिएको छ। कुनै खाता वा दर्ता आवश्यक छैन।',
    },
  },
  common: {
    explore: { en: 'Explore', ne: 'हेर्नुहोस्' },
    submitAnswer: { en: 'Submit Answer', ne: 'उत्तर पठाउनुहोस्' },
    nextQuestion: { en: 'Next Question', ne: 'अर्को प्रश्न' },
    previousQuestion: { en: 'Previous Question', ne: 'अघिल्लो प्रश्न' },
    bookmark: { en: 'Bookmark', ne: 'बुकमार्क' },
    bookmarked: { en: 'Saved', ne: 'सुरक्षित' },
    correct: { en: 'Correct Answer', ne: 'सही उत्तर' },
    incorrect: { en: 'Incorrect Answer', ne: 'गलत उत्तर' },
    explanation: { en: 'Explanation', ne: 'व्याख्या' },
    easy: { en: 'Easy', ne: 'सजिलो' },
    medium: { en: 'Medium', ne: 'मध्यम' },
    hard: { en: 'Hard', ne: 'कठिन' },
    all: { en: 'All', ne: 'सबै' },
    originalPractice: { en: 'Original Practice Question', ne: 'मौलिक अभ्यास प्रश्न' },
    verifiedPrevious: { en: 'Verified Previous Question', ne: 'प्रमाणित पुरानो प्रश्न' },
    question: { en: 'Question', ne: 'प्रश्न' },
    of: { en: 'of', ne: 'मध्ये' },
    clearFilters: { en: 'Clear Filters', ne: 'फिल्टर हटाउनुहोस्' },
    searchPlaceholder: {
      en: 'Search questions, topics, or keywords...',
      ne: 'प्रश्न, विषय वा शब्दहरू खोज्नुहोस्...',
    },
    noQuestionsFound: {
      en: 'No matching questions found.',
      ne: 'मिल्ने प्रश्नहरू फेला परेनन्।',
    },
    officialPsc: { en: 'Official PSC Nepal', ne: 'आधिकारिक लोक सेवा आयोग' },
    disclaimer: {
      en: 'LokSewa Prep is an independent educational website and is not affiliated with the Public Service Commission of Nepal.',
      ne: 'लोकसेवा प्रेप एक स्वतन्त्र शैक्षिक वेबसाइट हो र यो नेपालको लोक सेवा आयोगसँग आबद्ध छैन।',
    },
    viewAllQuestions: { en: 'Open Full Question Bank', ne: 'सम्पूण प्रश्न संग्रह खोल्नुहोस्' },
  },
  tabs: {
    notes: { en: 'Study Notes', ne: 'अध्ययन नोट्स' },
    practice: { en: 'Practice Questions', ne: 'अभ्यास प्रश्नहरू' },
    topics: { en: 'Topics', ne: 'शीर्षकहरू' },
  },
  difficultyLabels: {
    easy: { en: 'Easy', ne: 'सजिलो' },
    medium: { en: 'Medium', ne: 'मध्यम' },
    hard: { en: 'Hard', ne: 'कठिन' },
  },
} as const;
