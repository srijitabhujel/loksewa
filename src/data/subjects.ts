import type { ExamInfo, SubjectInfo } from '../types';

export const IQ_CATEGORIES = [
  {
    id: 'verbal' as const,
    name: { en: 'Verbal Reasoning', ne: 'शाब्दिक तर्क' },
    desc: {
      en: 'Analogies, coding-decoding, blood relations, directions, syllogisms, and Venn diagrams.',
      ne: 'सादृश्य, कोडिङ-डिकोडिङ, नाता सम्बन्ध, दिशा, निष्कर्ष र भेन चित्रहरू।',
    },
    topics: [
      'Analogy',
      'Classification',
      'Odd one out',
      'Coding and decoding',
      'Alphabet series',
      'Blood relations',
      'Direction and distance',
      'Ranking and ordering',
      'Logical deduction',
      'Statement and conclusion',
      'Venn diagrams',
    ],
  },
  {
    id: 'numerical' as const,
    name: { en: 'Numerical Reasoning', ne: 'संख्यात्मक तर्क' },
    desc: {
      en: 'Number series, percentages, ratios, profit & loss, time & work, calendar, and clock problems.',
      ne: 'संख्या श्रेणी, प्रतिशत, अनुपात, नाफा-नोक्सान, समय र कार्य, क्यालेन्डर र घडी।',
    },
    topics: [
      'Number series',
      'Missing numbers',
      'Number patterns',
      'Mathematical operations',
      'Percentages',
      'Ratio and proportion',
      'Average',
      'Profit and loss',
      'Time and work',
      'Time and distance',
      'Calendar',
      'Clock reasoning',
    ],
  },
  {
    id: 'non-verbal' as const,
    name: { en: 'Non-Verbal Reasoning', ne: 'अशाब्दिक तर्क' },
    desc: {
      en: 'Visual SVG puzzles covering figure series, mirror/water images, paper folding, cubes, and counting shapes.',
      ne: 'चित्र श्रेणी, ऐना र पानीको छवि, कागज मोड्ने, पासा र आकृति गणनाका दृश्य प्रश्नहरू।',
    },
    topics: [
      'Figure series',
      'Mirror images',
      'Water images',
      'Paper folding',
      'Hidden figures',
      'Figure completion',
      'Figure matrices',
      'Cube and dice',
      'Counting triangles',
      'Counting squares',
      'Shape rotation',
    ],
  },
];

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'iq',
    name: { en: 'IQ & Logical Reasoning', ne: 'आइक्यू र तार्किक क्षमता' },
    shortDesc: {
      en: 'Verbal, numerical, and visual SVG reasoning exercises with step-by-step solutions.',
      ne: 'चरणबद्ध समाधानसहित शाब्दिक, संख्यात्मक र दृश्य तार्किक अभ्यास।',
    },
    intro: {
      en: 'Build speed and pattern recognition across verbal logic, quantitative aptitude, and spatial SVG diagrams.',
      ne: 'शाब्दिक तर्क, संख्यात्मक क्षमता र दृश्य चित्रहरूमा गति तथा विश्लेषण क्षमता विकास गर्नुहोस्।',
    },
    iconName: 'Brain',
    topics: [
      { id: 'Analogy', en: 'Analogy', ne: 'सादृश्य' },
      { id: 'Coding and decoding', en: 'Coding & Decoding', ne: 'कोडिङ र डिकोडिङ' },
      { id: 'Blood relations', en: 'Blood Relations', ne: 'नाता सम्बन्ध' },
      { id: 'Direction and distance', en: 'Direction & Distance', ne: 'दिशा र दूरी' },
      { id: 'Number series', en: 'Number Series', ne: 'संख्या श्रेणी' },
      { id: 'Figure series', en: 'Figure Series', ne: 'चित्र श्रेणी' },
      { id: 'Mirror images', en: 'Mirror Images', ne: 'ऐनाको छवि' },
      { id: 'Counting triangles', en: 'Counting Triangles', ne: 'त्रिभुज गणना' },
    ],
    notes: [
      {
        id: 'iq-note-1',
        title: { en: 'Alphabet Position Quick Reference', ne: 'अंग्रेजी वर्णमाला स्थान क्रम' },
        summary: {
          en: 'Memorizing EJOTY (5, 10, 15, 20, 25) saves valuable seconds in coding-decoding and letter series.',
          ne: 'EJOTY (5, 10, 15, 20, 25) याद राख्दा कोडिङ-डिकोडिङ र वर्ण श्रेणी छिटो हल गर्न मद्दत हुन्छ।',
        },
        points: [
          { en: 'Forward anchors: E = 5, J = 10, O = 15, T = 20, Y = 25.' },
          { en: 'Opposite letter pairs always sum to 27 (e.g., A+Z = 1+26 = 27, B+Y = 2+25 = 27).' },
          { en: 'Reverse position = 27 − Forward position.' },
        ],
        facts: [
          { en: 'Check differences first, then ratios, squares, cubes, or alternating patterns in series.' },
        ],
      },
      {
        id: 'iq-note-2',
        title: { en: 'Clock & Direction Core Formulas', ne: 'घडी र दिशाका मुख्य सूत्रहरू' },
        summary: {
          en: 'Reliable shortcuts for angle between clock hands and shortest-path distance calculations.',
          ne: 'घडीको सुईबीचको कोण र दिशा दूरी निकाल्ने भरपर्दा सूत्रहरू।',
        },
        points: [
          { en: 'Clock angle formula: |30H − 5.5M| degrees (take 360° − angle if > 180°).' },
          { en: 'Direction right-angle turns: use Pythagoras theorem (a² + b² = c²) for shortest displacement.' },
          { en: 'Opposite dice faces never share an edge or vertex in standard projections.' },
        ],
      },
      {
        id: 'iq-note-3',
        title: { en: 'Triangle & Square Counting Patterns', ne: 'त्रिभुज र वर्ग गणना गर्ने तरिका' },
        summary: {
          en: 'Structured formulas prevent double-counting or missing nested shapes.',
          ne: 'आकृति दोहोरिने वा छुट्ने समस्याबाट बच्न सरल सूत्रहरू प्रयोग गर्नुहोस्।',
        },
        points: [
          { en: 'A triangle divided into n parts from the apex to base has n(n + 1)/2 triangles.' },
          { en: 'An n × n grid has 1² + 2² + ... + n² total squares.' },
          { en: 'Horizontal mirror flips top↔bottom; vertical mirror flips left↔right.' },
        ],
      },
    ],
  },
  {
    id: 'history',
    name: { en: 'Nepal History', ne: 'नेपालको इतिहास' },
    shortDesc: {
      en: 'Interactive timeline from Ancient and Kirat periods through Lichchhavi, Malla, Shah, and Modern Nepal.',
      ne: 'प्राचीन र किरात कालदेखि लिच्छवि, मल्ल, शाह र आधुनिक नेपालसम्मको समयरेखा।',
    },
    intro: {
      en: 'Explore key dynasties, treaties, cultural milestones, and democratic movements through a structured historical timeline.',
      ne: 'प्रमुख राजवंश, सन्धि, सांस्कृतिक उपलब्धि र लोकतान्त्रिक आन्दोलनहरूको व्यवस्थित अध्ययन गर्नुहोस्।',
    },
    iconName: 'Landmark',
    topics: [
      { id: 'Kirat period', en: 'Kirat Period', ne: 'किरात काल' },
      { id: 'Lichchhavi period', en: 'Lichchhavi Period', ne: 'लिच्छवि काल' },
      { id: 'Malla period', en: 'Malla Period', ne: 'मल्ल काल' },
      { id: 'Shah period', en: 'Shah & Unification', ne: 'शाह र एकीकरण' },
      { id: 'Rana period', en: 'Rana Period', ne: 'राणा काल' },
      { id: 'Democratic movements', en: 'Democratic Movements', ne: 'लोकतान्त्रिक आन्दोलन' },
    ],
    notes: [
      {
        id: 'hist-note-1',
        title: { en: 'Why the Lichchhavi Period Is Called the Golden Age', ne: 'लिच्छवि काललाई स्वर्ण युग भन्नुका कारण' },
        summary: {
          en: 'Marked by epigraphic records, art, architecture, and organized local administration.',
          ne: 'अभिलेख, कला, स्थापत्य र सुव्यवस्थित प्रशासनका कारण यस काललाई स्वर्ण युग भनिन्छ।',
        },
        points: [
          { en: 'Manadeva I issued the earliest dated inscription found at Changu Narayan (464 CE).' },
          { en: 'Amshuvarma introduced Kailashkut Bhawan and promoted trade and scholarship.' },
          { en: 'Panchali functioned as an early local self-governance council.' },
        ],
      },
      {
        id: 'hist-note-2',
        title: { en: 'Key Milestones of Unification & Modern Era', ne: 'एकीकरण र आधुनिक युगका मुख्य घटनाहरू' },
        summary: {
          en: 'From Prithvi Narayan Shah’s campaign to the Federal Democratic Republic.',
          ne: 'पृथ्वीनारायण शाहको एकीकरण अभियानदेखि संघीय लोकतान्त्रिक गणतन्त्रसम्म।',
        },
        points: [
          { en: 'Battle of Nuwakot (1744 CE) began the valley unification campaign; Kathmandu fell in 1768 CE.' },
          { en: 'Treaty of Sugauli was signed on 4 March 1816 CE (ratified in 1816).' },
          { en: 'Rana autocracy ended in 1951 CE (2007 BS); Nepal became a Federal Democratic Republic on 28 May 2008.' },
        ],
      },
    ],
  },
  {
    id: 'geography',
    name: { en: 'Nepal Geography', ne: 'नेपालको भूगोल' },
    shortDesc: {
      en: 'Physiographic regions, rivers, lakes, mountains, provinces, districts, and conservation areas.',
      ne: 'भौगोलिक प्रदेश, नदी, ताल, हिमाल, प्रदेश, जिल्ला र संरक्षण क्षेत्रहरू।',
    },
    intro: {
      en: 'Master Nepal’s diverse topography from the Terai plains to Mount Everest, major river basins, and provincial structure.',
      ne: 'तराईको समथर भूभागदेखि सगरमाथा, प्रमुख नदी प्रणाली र संघीय प्रदेश संरचनासम्मको अध्ययन।',
    },
    iconName: 'Mountain',
    topics: [
      { id: 'Mountain peaks', en: 'Mountain Peaks', ne: 'हिमशिखरहरू' },
      { id: 'Rivers and lakes', en: 'Rivers & Lakes', ne: 'नदी र तालहरू' },
      { id: 'Administrative geography', en: 'Provinces & Districts', ne: 'प्रदेश र जिल्लाहरू' },
      { id: 'Climate and biodiversity', en: 'National Parks', ne: 'राष्ट्रिय निकुञ्जहरू' },
    ],
    notes: [
      {
        id: 'geo-note-1',
        title: { en: 'Core Geographic Facts of Nepal', ne: 'नेपालका आधारभूत भौगोलिक तथ्यहरू' },
        summary: {
          en: 'Quick revision sheet for area, borders, elevation, and administrative divisions.',
          ne: 'क्षेत्रफल, सीमाना, उचाइ र प्रशासनिक विभाजनको छिटो पुनरावलोकन।',
        },
        points: [
          { en: 'Total area: 147,516 sq. km (revised official map published 2020).' },
          { en: 'Mount Everest (Sagarmatha) official height: 8,848.86 meters (jointly announced Dec 2020).' },
          { en: 'Administrative structure: 7 provinces, 77 districts, and 753 local levels.' },
          { en: 'Three main ecological belts: Terai (plain), Pahad (hill), and Himal (mountain).' },
        ],
      },
      {
        id: 'geo-note-2',
        title: { en: 'Three Major River Systems', ne: 'नेपालका तीन प्रमुख नदी प्रणाली' },
        summary: {
          en: 'East to west: Koshi, Gandaki, and Karnali systems originate in the Himalayas.',
          ne: 'पूर्वबाट पश्चिम: कोशी, गण्डकी र कर्णाली प्रणालीहरू।',
        },
        points: [
          { en: 'Koshi (Saptakoshi): largest river system by basin area; major tributaries include Sun Koshi, Arun, Tamor.' },
          { en: 'Gandaki (Saptagandaki/Narayani): deepest river system; includes Kali Gandaki, Marshyangdi, Seti, Trishuli.' },
          { en: 'Karnali: longest river in Nepal (~507 km inside Nepal).' },
        ],
      },
    ],
  },
  {
    id: 'constitution',
    name: { en: 'Constitution of Nepal', ne: 'नेपालको संविधान' },
    shortDesc: {
      en: 'Structure, fundamental rights, directive principles, federal executive, legislature, and judiciary.',
      ne: 'संरचना, मौलिक हक, निर्देशक सिद्धान्त, कार्यपालिका, व्यवस्थापिका र न्यायपालिका।',
    },
    intro: {
      en: 'Understand the Constitution of Nepal 2072 BS (2015 CE) clearly with organized articles, schedules, and constitutional bodies.',
      ne: 'नेपालको संविधान २०७२ का भाग, धारा, अनुसूची र संवैधानिक निकायहरूको स्पष्ट अध्ययन गर्नुहोस्।',
    },
    iconName: 'Scale',
    topics: [
      { id: 'Constitutional structure', en: 'Parts & Articles', ne: 'भाग र धाराहरू' },
      { id: 'Fundamental rights', en: 'Fundamental Rights', ne: 'मौलिक हकहरू' },
      { id: 'Federal structure', en: 'Federal Legislature & Executive', ne: 'संघीय संरचना' },
      { id: 'Constitutional bodies', en: 'Constitutional Bodies', ne: 'संवैधानिक निकायहरू' },
    ],
    notes: [
      {
        id: 'const-note-1',
        title: { en: 'Overview of the Constitution of Nepal (2072 BS)', ne: 'नेपालको संविधान २०७२ को संक्षिप्त परिचय' },
        summary: {
          en: 'Promulgated on 20 September 2015 (3 Ashoj 2072 BS) by the Constituent Assembly.',
          ne: '२०७२ असोज ३ गते संविधान सभाबाट जारी गरिएको सातौं संविधान।',
        },
        points: [
          { en: 'Contains 35 Parts, 308 Articles, and 9 Schedules.' },
          { en: 'Fundamental Rights are covered in Part 3 (Articles 16 to 46 — 31 rights).' },
          { en: 'Article 47 covers implementation of fundamental rights; Article 48 covers duties of citizens.' },
          { en: 'Part 23 (Articles 242–244) covers the Public Service Commission.' },
        ],
        sourceLabel: 'Nepal Law Commission',
        sourceUrl: 'https://lawcommission.gov.np/',
      },
      {
        id: 'const-note-2',
        title: { en: 'Federal Parliament Composition', ne: 'संघीय संसदको संरचना' },
        summary: {
          en: 'Bicameral parliament consisting of the House of Representatives and National Assembly.',
          ne: 'प्रतिनिधि सभा र राष्ट्रिय सभा गरी दुई सदनात्मक संघीय संसद।',
        },
        points: [
          { en: 'House of Representatives (Pratinidhi Sabha): 275 members (165 FPTP + 110 PR), 5-year term.' },
          { en: 'National Assembly (Rastriya Sabha): 59 members (56 elected from provinces + 3 nominated by President).' },
          { en: 'One-third of National Assembly members retire every 2 years.' },
        ],
      },
    ],
  },
  {
    id: 'gk',
    name: { en: 'General Knowledge', ne: 'सामान्य ज्ञान' },
    shortDesc: {
      en: 'Nepal GK, World GK, international organizations, economy, heritage, awards, and sports.',
      ne: 'नेपाल र विश्व सामान्य ज्ञान, अन्तर्राष्ट्रिय संगठन, अर्थतन्त्र, सम्पदा र खेलकुद।',
    },
    intro: {
      en: 'Covers verified facts across Nepal and world affairs, governance, multilateral institutions, culture, and achievements.',
      ne: 'नेपाल र विश्वका प्रमाणित तथ्यहरू, शासन व्यवस्था, अन्तर्राष्ट्रिय संस्था र संस्कृतिका विषयहरू।',
    },
    iconName: 'Globe',
    topics: [
      { id: 'Nepal GK', en: 'Nepal GK', ne: 'नेपाल सामान्य ज्ञान' },
      { id: 'World GK', en: 'World GK', ne: 'विश्व सामान्य ज्ञान' },
      { id: 'International organizations', en: 'International Organizations', ne: 'अन्तर्राष्ट्रिय संगठन' },
      { id: 'Culture and heritage', en: 'Culture & Heritage', ne: 'कला र सम्पदा' },
      { id: 'Economy', en: 'Economy', ne: 'अर्थतन्त्र' },
      { id: 'Sports and awards', en: 'Sports & Awards', ne: 'खेलकुद र पुरस्कार' },
    ],
    notes: [
      {
        id: 'gk-note-1',
        title: { en: 'Key International Organizations & Headquarters', ne: 'प्रमुख अन्तर्राष्ट्रिय संगठन र मुख्यालयहरू' },
        summary: {
          en: 'Frequently asked headquarters and founding facts for UN agencies and regional blocs.',
          ne: 'संयुक्त राष्ट्रसंघका निकाय र क्षेत्रीय संगठनहरूका मुख्यालयहरू।',
        },
        points: [
          { en: 'UN Headquarters: New York, USA (founded 24 October 1945; Nepal joined 14 December 1955).' },
          { en: 'SAARC Secretariat: Kathmandu, Nepal (established 8 December 1985).' },
          { en: 'WHO, ILO, WTO: Geneva, Switzerland. UNESCO: Paris, France. ICJ: The Hague, Netherlands.' },
        ],
      },
      {
        id: 'gk-note-2',
        title: { en: 'UNESCO World Heritage Sites in Nepal', ne: 'नेपालका विश्व सम्पदा सूचीका स्थलहरू' },
        summary: {
          en: 'Nepal has 4 World Heritage listings (2 natural and 2 cultural covering 10 site components).',
          ne: 'नेपालमा २ प्राकृतिक र २ सांस्कृतिक गरी ४ (१० स्थल घटक) विश्व सम्पदा सूचीकृत छन्।',
        },
        points: [
          { en: 'Natural (2): Sagarmatha National Park (1979) and Chitwan National Park (1984).' },
          { en: 'Cultural (2): Kathmandu Valley (7 monument zones, 1979) and Lumbini — birthplace of Buddha (1997).' },
        ],
      },
    ],
  },
  {
    id: 'math',
    name: { en: 'Mathematics', ne: 'गणित' },
    shortDesc: {
      en: 'Core arithmetic, algebra, percentages, interest, ratios, and geometry concepts.',
      ne: 'अंकगणित, बीजगणित, प्रतिशत, ब्याज, अनुपात र ज्यामितिका मुख्य अवधारणाहरू।',
    },
    intro: {
      en: 'Strengthen quantitative accuracy with concise formulas and practical problem-solving methods.',
      ne: 'सटिक सूत्र र व्यावहारिक अभ्यासद्वारा गणितीय शुद्धता बढाउनुहोस्।',
    },
    iconName: 'Calculator',
    topics: [
      { id: 'Percentages and ratio', en: 'Percentages & Ratio', ne: 'प्रतिशत र अनुपात' },
      { id: 'Simple and compound interest', en: 'Interest', ne: 'ब्याज गणना' },
      { id: 'Geometry and mensuration', en: 'Geometry & Area', ne: 'ज्यामिति र क्षेत्रफल' },
      { id: 'Unitary method', en: 'Unitary Method', ne: 'ऐकिक नियम' },
    ],
    notes: [
      {
        id: 'math-note-1',
        title: { en: 'Essential Arithmetic Formulas', ne: 'आवश्यक अंकगणितीय सूत्रहरू' },
        summary: {
          en: 'Quick formulas for everyday exam calculations.',
          ne: 'परीक्षामा छिटो गणना गर्न उपयोगी आधारभूत सूत्रहरू।',
        },
        points: [
          { en: 'Simple Interest: SI = (P × T × R) / 100.' },
          { en: 'Compound Amount: A = P(1 + R/100)ᵀ.' },
          { en: 'Profit % = (Profit / Cost Price) × 100; Loss % = (Loss / Cost Price) × 100.' },
          { en: 'Average Speed for equal distances at x and y: 2xy / (x + y).' },
        ],
      },
    ],
  },
  {
    id: 'science',
    name: { en: 'Science & Technology', ne: 'विज्ञान तथा प्रविधि' },
    shortDesc: {
      en: 'Everyday physics, chemistry, biology, environment, space, and modern technology.',
      ne: 'दैनिक जीवनमा विज्ञान, भौतिक, रसायन, जीव विज्ञान, वातावरण र प्रविधि।',
    },
    intro: {
      en: 'Learn foundational scientific principles, SI units, human biology, and key environmental terms.',
      ne: 'आधारभूत वैज्ञानिक सिद्धान्त, SI एकाइ, मानव शरीर र वातावरणीय शब्दहरूको अध्ययन गर्नुहोस्।',
    },
    iconName: 'FlaskConical',
    topics: [
      { id: 'Physics and units', en: 'Physics & SI Units', ne: 'भौतिक विज्ञान र एकाइ' },
      { id: 'Biology and health', en: 'Biology & Health', ne: 'जीव विज्ञान र स्वास्थ्य' },
      { id: 'Chemistry basics', en: 'Chemistry', ne: 'रसायन विज्ञान' },
      { id: 'Environment and space', en: 'Environment & Space', ne: 'वातावरण र अन्तरिक्ष' },
    ],
    notes: [
      {
        id: 'sci-note-1',
        title: { en: 'Common SI Units & Scientific Facts', ne: 'महत्त्वपूर्ण SI एकाइ र तथ्यहरू' },
        summary: {
          en: 'Standard measurement units frequently tested in general science.',
          ne: 'सामान्य विज्ञानमा बारम्बार सोधिने मानक एकाइहरू।',
        },
        points: [
          { en: 'Force: Newton (N) · Work/Energy: Joule (J) · Power: Watt (W) · Pressure: Pascal (Pa).' },
          { en: 'Electric Current: Ampere (A) · Resistance: Ohm (Ω) · Frequency: Hertz (Hz).' },
          { en: 'Universal blood donor: O− · Universal recipient: AB+.' },
        ],
      },
    ],
  },
  {
    id: 'english',
    name: { en: 'English', ne: 'अंग्रेजी' },
    shortDesc: {
      en: 'Grammar, vocabulary, synonyms, antonyms, idioms, and sentence correction.',
      ne: 'व्याकरण, शब्दभण्डार, समानार्थी, विपरीतार्थी, उखान-टुक्का र वाक्य शुद्धि।',
    },
    intro: {
      en: 'Sharpen reading comprehension, accurate preposition usage, active-passive voice, and formal vocabulary.',
      ne: 'वाक्य संरचना, prepositions, voice र औपचारिक शब्दभण्डारको स्पष्ट अभ्यास गर्नुहोस्।',
    },
    iconName: 'BookOpen',
    topics: [
      { id: 'Grammar and usage', en: 'Grammar & Prepositions', ne: 'व्याकरण' },
      { id: 'Vocabulary', en: 'Synonyms & Antonyms', ne: 'शब्दभण्डार' },
      { id: 'Idioms and phrases', en: 'Idioms & Phrases', ne: 'वाक्यांश' },
    ],
    notes: [
      {
        id: 'eng-note-1',
        title: { en: 'Subject-Verb Agreement Reminders', ne: 'कर्ता र क्रिया सहमति नियमहरू' },
        summary: {
          en: 'Common exam pitfalls with collective nouns, neither/nor, and prepositional phrases.',
          ne: 'परीक्षामा प्रायः झुक्किने व्याकरण नियमहरूको संक्षेप।',
        },
        points: [
          { en: 'When subjects are joined by "either...or" or "neither...nor", the verb agrees with the nearer subject.' },
          { en: 'Phrases like "along with", "as well as", and "together with" do not make a singular subject plural.' },
          { en: '"Each", "everyone", "neither", and "nobody" take singular verbs.' },
        ],
      },
    ],
  },
  {
    id: 'computer',
    name: { en: 'Computer Knowledge', ne: 'कम्प्युटर ज्ञान' },
    shortDesc: {
      en: 'Fundamentals, operating systems, MS Office, networking, databases, and cyber safety.',
      ne: 'कम्प्युटर आधारभूत, अपरेटिङ सिस्टम, अफिस प्याकेज, नेटवर्किङ र साइबर सुरक्षा।',
    },
    intro: {
      en: 'Essential for Computer Operator, Kharidar, and administrative positions requiring digital literacy.',
      ne: 'कम्प्युटर अपरेटर र प्रशासनिक पदहरूका लागि अत्यावश्यक डिजिटल ज्ञान।',
    },
    iconName: 'Monitor',
    topics: [
      { id: 'Hardware and memory', en: 'Hardware & Memory', ne: 'हार्डवेयर र मेमोरी' },
      { id: 'Networking and internet', en: 'Networking & Internet', ne: 'नेटवर्किङ र इन्टरनेट' },
      { id: 'Database and office tools', en: 'Office & Databases', ne: 'अफिस र डाटाबेस' },
    ],
    notes: [
      {
        id: 'comp-note-1',
        title: { en: 'Memory Hierarchy & Networking Protocols', ne: 'मेमोरी र नेटवर्किङ प्रोटोकलहरू' },
        summary: {
          en: 'Key distinctions between volatile/non-volatile storage and standard OSI/TCP ports.',
          ne: 'अस्थायी/स्थायी मेमोरी र प्रमुख प्रोटोकलहरूको भिन्नता।',
        },
        points: [
          { en: 'RAM is volatile (loses data on power off); ROM, SSD, and HDD are non-volatile.' },
          { en: 'HTTP uses port 80, HTTPS uses port 443, FTP uses 21, and SSH uses 22.' },
          { en: '1 Kilobyte (binary) = 1,024 Bytes; 1 Byte = 8 bits; 1 Nibble = 4 bits.' },
        ],
      },
    ],
  },
  {
    id: 'current-affairs',
    name: { en: 'Current Affairs', ne: 'समसामयिक विषय' },
    shortDesc: {
      en: 'Dated, source-linked reference notes on institutional updates and major milestones.',
      ne: 'मिति र आधिकारिक स्रोतसहितका संस्थागत अद्यावधिक तथा प्रमुख घटनाक्रमहरू।',
    },
    intro: {
      en: 'Only verified, dated facts with reliable public references are included here. Always cross-check latest notices before your exam.',
      ne: 'यहाँ केवल मिति र विश्वसनीय स्रोतसहितका प्रमाणित तथ्यहरू मात्र समावेश गरिन्छ।',
    },
    iconName: 'Newspaper',
    topics: [
      { id: 'Census and demographics', en: 'Census & Demographics', ne: 'जनगणना र तथ्याङ्क' },
      { id: 'National milestones', en: 'National Milestones', ne: 'राष्ट्रिय उपलब्धिहरू' },
    ],
    notes: [
      {
        id: 'ca-note-1',
        title: { en: 'National Population and Housing Census 2078 BS (2021)', ne: 'राष्ट्रिय जनगणना २०७८ (मुख्य नतिजा)' },
        summary: {
          en: 'Official final census figures released by the National Statistics Office of Nepal.',
          ne: 'राष्ट्रिय तथ्याङ्क कार्यालयद्वारा सार्वजनिक गरिएको आधिकारिक जनगणना विवरण।',
        },
        points: [
          { en: 'Total population: 29,164,578 (Male: 14,253,551 · Female: 14,911,027).' },
          { en: 'Annual population growth rate: 0.92% · Literacy rate (5+ years): 76.2%.' },
          { en: 'Sex ratio: 95.59 males per 100 females · Population density: 198 per sq. km.' },
        ],
        publishedDate: 'March 2023 (Final Report)',
        sourceLabel: 'National Statistics Office Nepal',
        sourceUrl: 'https://censusnepal.cbs.gov.np/',
      },
      {
        id: 'ca-note-2',
        title: { en: 'Official Revised Map & Everest Height Announcement', ne: 'नेपालको अद्यावधिक नक्सा र सगरमाथाको उचाइ' },
        summary: {
          en: 'Landmark verified geographic records adopted officially.',
          ne: 'आधिकारिक रूपमा स्वीकृत महत्त्वपूर्ण भौगोलिक अभिलेखहरू।',
        },
        points: [
          { en: 'Revised height of Mount Everest: 8,848.86 meters (announced jointly by Nepal and China on 8 December 2020).' },
          { en: 'Official political map update including Limpiyadhura, Lipulekh, and Kalapani endorsed in June 2020.' },
        ],
        publishedDate: 'December 2020',
        sourceLabel: 'Survey Department / PSC Reference',
        sourceUrl: 'https://dos.gov.np/',
      },
      {
        id: 'ca-note-3',
        title: {
          en: 'Chhayanath National Park (13th National Park, 2025)',
          ne: 'छायाँनाथ राष्ट्रिय निकुञ्ज (१३औं राष्ट्रिय निकुञ्ज, २०८२)',
        },
        summary: {
          en: 'Declared by Nepal’s Cabinet on 29 August 2025 in Mugu District, Karnali Province.',
          ne: '२०८२ भदौ (२९ अगस्ट २०२५) मा नेपाल सरकारद्वारा घोषित १३औं राष्ट्रिय निकुञ्ज।',
        },
        points: [
          { en: 'Location: Mugum Karmarong Rural Municipality, Mugu District, Karnali Province.' },
          { en: 'Core area: ~843.36 sq. km (buffer zone ~177.37 sq. km), carved from western Shey Phoksundo.' },
        ],
        publishedDate: 'August 2025',
        sourceLabel: 'DNPWC Nepal',
        sourceUrl: 'https://dnpwc.gov.np/',
      },
      {
        id: 'ca-note-4',
        title: {
          en: 'Official Nepal Government Reference Portals for Lok Sewa',
          ne: 'लोक सेवा तयारीका आधिकारिक सरकारी स्रोतहरू',
        },
        summary: {
          en: 'Primary public sources used to structure and verify practice content on this website.',
          ne: 'यस वेबसाइटका अभ्यास प्रश्न र तथ्यहरू प्रमाणित गर्न प्रयोग गरिएका आधिकारिक स्रोतहरू।',
        },
        points: [
          { en: 'Public Service Commission (psc.gov.np): official syllabuses, notices, and exam schedules.' },
          { en: 'Nepal Law Commission (lawcommission.gov.np): Constitution of Nepal 2072 and federal Acts.' },
          { en: 'National Statistics Office (nsonepal.gov.np): National Census 2078 BS and economic accounts.' },
          { en: 'Ministry of Foreign Affairs (mofa.gov.np): UN, SAARC, and BIMSTEC membership records.' },
        ],
        sourceLabel: 'Public Service Commission Nepal',
        sourceUrl: 'https://psc.gov.np/',
      },
    ],
  },
];

export const EXAMS: ExamInfo[] = [
  {
    id: 'kharidar',
    name: { en: 'Kharidar', ne: 'खरिदार' },
    levelLabel: { en: 'Non-Gazetted Second Class', ne: 'राजपत्र अनंकित द्वितीय श्रेणी' },
    summary: {
      en: 'Foundational preparation covering Nepal GK, basic IQ, mathematics, office procedures, and language skills.',
      ne: 'नेपाल सामान्य ज्ञान, आधारभूत आइक्यू, गणित र कार्यालय व्यवस्थापनको तयारी।',
    },
    subjects: ['gk', 'iq', 'history', 'geography', 'constitution', 'math', 'science'],
    prepFocus: [
      { en: 'Build strong speed in arithmetic, number series, and basic logical puzzles.' },
      { en: 'Revise Nepal geography, history timeline, and major constitutional provisions.' },
      { en: 'Practice timed mixed mock tests to improve accuracy under pressure.' },
    ],
    officialNote: {
      en: 'Syllabus structures, vacancy counts, and exam dates are updated periodically by the Public Service Commission. Always confirm directly on psc.gov.np.',
      ne: 'पाठ्यक्रम, विज्ञापन संख्या र परीक्षा मिति लोक सेवा आयोगको आधिकारिक वेबसाइटबाट पुष्टि गर्नुहोस्।',
    },
    officialUrl: 'https://psc.gov.np/',
  },
  {
    id: 'nayab-subba',
    name: { en: 'Nayab Subba', ne: 'नायब सुब्बा' },
    levelLabel: { en: 'Non-Gazetted First Class', ne: 'राजपत्र अनंकित प्रथम श्रेणी' },
    summary: {
      en: 'Balanced preparation across analytical IQ, general knowledge, constitution, governance, and current affairs.',
      ne: 'विश्लेषणात्मक आइक्यू, सामान्य ज्ञान, संविधान र शासन व्यवस्थाको सन्तुलित तयारी।',
    },
    subjects: ['iq', 'gk', 'constitution', 'history', 'geography', 'current-affairs', 'english'],
    prepFocus: [
      { en: 'Master non-verbal SVG reasoning alongside verbal deduction and Venn diagrams.' },
      { en: 'Study Fundamental Rights, federal structure, and key international organizations.' },
      { en: 'Keep track of verified census and economic baseline statistics.' },
    ],
    officialNote: {
      en: 'Check official first-paper and written-paper syllabuses and marking schemes on psc.gov.np.',
      ne: 'आधिकारिक प्रथम पत्र र लिखित परीक्षाको पाठ्यक्रम तथा अंकभार psc.gov.np मा हेर्नुहोस्।',
    },
    officialUrl: 'https://psc.gov.np/',
  },
  {
    id: 'section-officer',
    name: { en: 'Section Officer', ne: 'शाखा अधिकृत' },
    levelLabel: { en: 'Gazetted Third Class', ne: 'राजपत्रांकित तृतीय श्रेणी' },
    summary: {
      en: 'In-depth analytical practice spanning advanced IQ, governance, constitution, international affairs, and English.',
      ne: 'उच्चस्तरीय आइक्यू, शासन, संविधान, अन्तर्राष्ट्रिय सम्बन्ध र अंग्रेजीको गहन अभ्यास।',
    },
    subjects: ['iq', 'constitution', 'gk', 'history', 'english', 'current-affairs', 'science'],
    prepFocus: [
      { en: 'Practice hard-level logical deduction, statement-conclusion, and data-interpretation items.' },
      { en: 'Connect historical events to modern constitutional governance and federalism.' },
      { en: 'Review vocabulary, formal sentence structure, and verified global institutions.' },
    ],
    officialNote: {
      en: 'Official notices, schedules, and revised syllabuses are published exclusively by the Public Service Commission of Nepal.',
      ne: 'आधिकारिक सूचना र परीक्षा तालिका नेपालको लोक सेवा आयोगद्वारा मात्र प्रकाशित गरिन्छ।',
    },
    officialUrl: 'https://psc.gov.np/',
  },
  {
    id: 'computer-operator',
    name: { en: 'Computer Operator', ne: 'कम्प्युटर अपरेटर' },
    levelLabel: { en: 'Technical Non-Gazetted First Class', ne: 'प्राविधिक राजपत्र अनंकित प्रथम श्रेणी' },
    summary: {
      en: 'Focused preparation in computer fundamentals, networking, databases, office software, and core GK.',
      ne: 'कम्प्युटर आधारभूत, नेटवर्किङ, डाटाबेस, अफिस प्याकेज र सामान्य ज्ञानको तयारी।',
    },
    subjects: ['computer', 'iq', 'math', 'gk', 'english'],
    prepFocus: [
      { en: 'Memorize hardware/memory distinctions, OSI/TCP-IP layers, and standard network ports.' },
      { en: 'Practice database keys, SQL fundamentals, and spreadsheet logic.' },
      { en: 'Combine technical accuracy with solid numerical and analytical reasoning.' },
    ],
    officialNote: {
      en: 'Verify practical skill test requirements and official syllabus updates on psc.gov.np.',
      ne: 'प्रयोगात्मक परीक्षा र पाठ्यक्रमको आधिकारिक जानकारी psc.gov.np बाट प्राप्त गर्नुहोस्।',
    },
    officialUrl: 'https://psc.gov.np/',
  },
];

export function getSubjectById(id: string): SubjectInfo | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function getExamById(id: string): ExamInfo | undefined {
  return EXAMS.find((e) => e.id === id);
}
