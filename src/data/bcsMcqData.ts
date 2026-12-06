import type {
  BcsMcqRow,
  OptionLetter,
  QuizQuestion,
  QuestionReviewItem,
  SubmitQuizResponse,
} from '../types/quiz';

/**
 * Sample BCS MCQ dataset matching the exact CSV column schema:
 * SL, Subject, Question, Option A, Option B, Option C, Option D,
 * Correct Option, Correct Answer, Detailed Explanation
 */
export const DEFAULT_BCS_MCQ_ROWS: BcsMcqRow[] = [
  // বাংলা (Bangla)
  {
    SL: 1,
    Subject: 'বাংলা',
    Question: 'চর্যাপদের আদি কবি হিসেবে পরিচিত কে?',
    'Option A': 'লুইপা',
    'Option B': 'কাহ্নপা',
    'Option C': 'ভুসুকুপা',
    'Option D': 'শবরপা',
    'Correct Option': 'A',
    'Correct Answer': 'লুইপা',
    'Detailed Explanation':
      '**সঠিক উত্তর: (A) লুইপা**\n\n- চর্যাপদের প্রথম পদ (*"কাআ তরুবর পাঞ্চ বি ডাল"*) রচনা করেন **লুইপা**, তাই হরপ্রসাদ শাস্ত্রী ও অধিকাংশ গবেষক তাঁকে চর্যাপদের আদি কবি হিসেবে চিহ্নিত করেন।\n- **কাহ্নপা** চর্যাপদের সর্বাধিক পদ (১৩টি) রচয়িতা।\n- **ভুসুকুপা** নিজেকে বাঙালি হিসেবে পরিচয় দিয়েছেন (৮টি পদ)।',
  },
  {
    SL: 2,
    Subject: 'বাংলা',
    Question: 'নিচের কোন বানানটি বাংলা একাডেমি প্রমিত বানান রীতি অনুযায়ী শুদ্ধ?',
    'Option A': 'মূহুর্ত',
    'Option B': 'মুহূর্ত',
    'Option C': 'মুহূর্মুহু',
    'Option D': 'মূহূর্মূহূ',
    'Correct Option': 'B',
    'Correct Answer': 'মুহূর্ত',
    'Detailed Explanation':
      '**সঠিক উত্তর: (B) মুহূর্ত**\n\n- শুদ্ধ বানান গঠনে: `ম + ু + হ + ূ + র + ত` = **মুহূর্ত** (ম-এ হ্রস্ব উ-কার, হ-এ দীর্ঘ ঊ-কার, রেফ-যুক্ত ত)।\n- একইভাবে **মুহুর্মুহু** বানানে প্রথম `হ`-এ হ্রস্ব উ-কার এবং রেফ-যুক্ত `ম`-এ হ্রস্ব উ-কার হয়।',
  },
  {
    SL: 3,
    Subject: 'বাংলা',
    Question: '"আমার ভাইয়ের রক্তে রাঙানো একুশে ফেব্রুয়ারি" গানটির বর্তমান প্রচলিত সুরকার কে?',
    'Option A': 'আব্দুল গাফফার চৌধুরী',
    'Option B': 'আব্দুল লতিফ',
    'Option C': 'আলতাফ মাহমুদ',
    'Option D': 'সমর দাস',
    'Correct Option': 'C',
    'Correct Answer': 'আলতাফ মাহমুদ',
    'Detailed Explanation':
      '**সঠিক উত্তর: (C) আলতাফ মাহমুদ**\n\n- গানটির গীতিকার: **আব্দুল গাফফার চৌধুরী** (১৯৫২)।\n- প্রথম সুরকার: **আব্দুল লতিফ**।\n- বর্তমান প্রচলিত ও জনপ্রিয় সুরকার: শহীদ সুরকার **আলতাফ মাহমুদ** (১৯৫৪)।',
  },

  // Eng (English)
  {
    SL: 4,
    Subject: 'Eng',
    Question: 'Choose the most appropriate synonym for the word "Paucity":',
    'Option A': 'Scarcity',
    'Option B': 'Surplus',
    'Option C': 'Abundance',
    'Option D': 'Affluence',
    'Correct Option': 'A',
    'Correct Answer': 'Scarcity',
    'Detailed Explanation':
      '**Correct Answer: (A) Scarcity**\n\n- **Paucity** *(noun)* means the presence of something only in small or insufficient quantities.\n- **Synonyms:** *Scarcity, dearth, shortage, insufficiency*.\n- **Antonyms:** *Surplus, abundance, affluence, plethora*.',
  },
  {
    SL: 5,
    Subject: 'Eng',
    Question: 'Identify the sentence with correct subject-verb agreement:',
    'Option A': 'Neither the teacher nor the students was present in the hall.',
    'Option B': 'Neither the teacher nor the students were present in the hall.',
    'Option C': 'Neither the teacher nor the students has been present.',
    'Option D': 'Neither the teacher or the students are present.',
    'Correct Option': 'B',
    'Correct Answer': 'Neither the teacher nor the students were present in the hall.',
    'Detailed Explanation':
      '**Correct Answer: (B)**\n\n- **Rule of Proximity:** When two subjects are joined by `neither ... nor` or `either ... or`, the verb agrees with the **nearest subject**.\n- Here, the nearest subject is **the students** (plural), so the plural verb `were` is required.',
  },
  {
    SL: 6,
    Subject: 'Eng',
    Question: 'What is the abstract noun form of the adjective "Brief"?',
    'Option A': 'Briefness',
    'Option B': 'Briefly',
    'Option C': 'Brevity',
    'Option D': 'Abbreviate',
    'Correct Option': 'C',
    'Correct Answer': 'Brevity',
    'Detailed Explanation':
      '**Correct Answer: (C) Brevity**\n\n- **Brevity** means concise and exact use of words in writing or speech (*"Brevity is the soul of wit"* — Shakespeare, *Hamlet*).\n- `Briefly` is an adverb and `Abbreviate` is a verb.',
  },

  // GK (General Knowledge)
  {
    SL: 7,
    Subject: 'GK',
    Question: 'মুজিবনগর সরকার আনুষ্ঠানিকভাবে কবে শপথ গ্রহণ করে?',
    'Option A': '১০ এপ্রিল ১৯৭১',
    'Option B': '১৭ এপ্রিল ১৯৭১',
    'Option C': '২৬ মার্চ ১৯৭১',
    'Option D': '৭ মার্চ ১৯৭১',
    'Correct Option': 'B',
    'Correct Answer': '১৭ এপ্রিল ১৯৭১',
    'Detailed Explanation':
      '**সঠিক উত্তর: (B) ১৭ এপ্রিল ১৯৭১**\n\n- **গঠন:** ১০ এপ্রিল ১৯৭১।\n- **শপথ গ্রহণ:** ১৭ এপ্রিল ১৯৭১, মেহেরপুর জেলার বৈদ্যনাথতলা গ্রামের আম্রকাননে (বর্তমান মুজিবনগর)।\n- শপথবাক্য পাঠ করান অধ্যাপক **ইউসুফ আলী**।',
  },
  {
    SL: 8,
    Subject: 'GK',
    Question: '১৯৪৪ সালের ব্রেটন উডস সম্মেলনের মাধ্যমে কোন দুটি আন্তর্জাতিক প্রতিষ্ঠান গঠিত হয়?',
    'Option A': 'IMF এবং World Bank',
    'Option B': 'WTO এবং ADB',
    'Option C': 'UN এবং UNESCO',
    'Option D': 'WHO এবং UNICEF',
    'Correct Option': 'A',
    'Correct Answer': 'IMF এবং World Bank',
    'Detailed Explanation':
      '**সঠিক উত্তর: (A) IMF এবং World Bank**\n\n- ১৯৪৪ সালের জুলাই মাসে যুক্তরাষ্ট্রের নিউ হ্যাম্পশায়ারে অনুষ্ঠিত **Bretton Woods Conference**-এর সিদ্ধান্ত অনুযায়ী **IMF** ও **IBRD (World Bank)** প্রতিষ্ঠিত হয়।\n- এদের একত্রে **Bretton Woods Twins** বলা হয় এবং উভয়ের সদর দপ্তর **ওয়াশিংটন ডি.সি.**।',
  },
  {
    SL: 9,
    Subject: 'GK',
    Question: 'বাংলাদেশের সংবিধানের কোন অনুচ্ছেদে "আইনের দৃষ্টিতে সমতা" (Equality before law) বর্ণিত আছে?',
    'Option A': 'অনুচ্ছেদ ২৬',
    'Option B': 'অনুচ্ছেদ ২৭',
    'Option C': 'অনুচ্ছেদ ২৮',
    'Option D': 'অনুচ্ছেদ ৩২',
    'Correct Option': 'B',
    'Correct Answer': 'অনুচ্ছেদ ২৭',
    'Detailed Explanation':
      '**সঠিক উত্তর: (B) অনুচ্ছেদ ২৭**\n\n- **অনুচ্ছেদ ২৭:** সকল নাগরিক আইনের দৃষ্টিতে সমান এবং আইনের সমান আশ্রয় লাভের অধিকারী।\n- **অনুচ্ছেদ ২৮:** ধর্ম প্রভৃতি কারণে বৈষম্য নিষিদ্ধ।\n- **অনুচ্ছেদ ৩২:** জীবন ও ব্যক্তিস্বাধীনতার অধিকার রক্ষণ।',
  },

  // Math (গাণিতিক যুক্তি)
  {
    SL: 10,
    Subject: 'Math',
    Question: 'যদি x + 1/x = 4 হয়, তবে x² + 1/x² এর মান কত?',
    'Option A': '12',
    'Option B': '14',
    'Option C': '16',
    'Option D': '18',
    'Correct Option': 'B',
    'Correct Answer': '14',
    'Detailed Explanation':
      '**সঠিক উত্তর: (B) 14**\n\n- বীজগাণিতিক সূত্র অনুযায়ী: `x² + 1/x² = (x + 1/x)² - 2`\n- মান বসিয়ে পাই: `4² - 2 = 16 - 2 = 14`।\n- **শর্টকাট:** `a² - 2` (যখন `+` মান দেওয়া থাকে)।',
  },
  {
    SL: 11,
    Subject: 'Math',
    Question: 'একটি সংখ্যা ৬৫০ থেকে যত বড়, ৮২০ থেকে তত ছোট। সংখ্যাটি কত?',
    'Option A': '৭২৫',
    'Option B': '৭৩০',
    'Option C': '৭৩৫',
    'Option D': '৭৪৫',
    'Correct Option': 'C',
    'Correct Answer': '৭৩৫',
    'Detailed Explanation':
      '**সঠিক উত্তর: (C) ৭৩৫**\n\n- ধরি সংখ্যাটি `x`। প্রশ্নমতে, `x - 650 = 820 - x`\n- বা, `2x = 650 + 820 = 1470`\n- অতএব, `x = 1470 / 2 = 735`।\n- **শর্টকাট:** দুটি সংখ্যার গড় = `(650 + 820) / 2 = 735`।',
  },
  {
    SL: 12,
    Subject: 'Math',
    Question: 'কোনো ত্রিভুজের তিনটি কোণের অনুপাত 2 : 3 : 4 হলে, বৃহত্তম কোণের মান কত ডিগ্রি?',
    'Option A': '60°',
    'Option B': '75°',
    'Option C': '80°',
    'Option D': '90°',
    'Correct Option': 'C',
    'Correct Answer': '80°',
    'Detailed Explanation':
      '**সঠিক উত্তর: (C) 80°**\n\n- ত্রিভুজের তিন কোণের সমষ্টি = **180°**।\n- অনুপাতগুলোর যোগফল: `2 + 3 + 4 = 9`।\n- বৃহত্তম কোণ = `(4 / 9) × 180° = 4 × 20° = 80°`।',
  },

  // Science (সাধারণ বিজ্ঞান)
  {
    SL: 13,
    Subject: 'Science',
    Question: 'মানবদেহের রক্তে কোন উপাদানটি অক্সিজেন পরিবহন করে?',
    'Option A': 'হিমোগ্লোবিন',
    'Option B': 'শ্বেত রক্তকণিকা',
    'Option C': 'অণুচক্রিকা',
    'Option D': 'প্লাজমা প্রোটিন',
    'Correct Option': 'A',
    'Correct Answer': 'হিমোগ্লোবিন',
    'Detailed Explanation':
      '**সঠিক উত্তর: (A) হিমোগ্লোবিন**\n\n- লোহিত রক্তকণিকায় বিদ্যমান লৌহঘটিত প্রোটিন **হিমোগ্লোবিন** ফুসফুস থেকে দেহের প্রতিটি কোষে অক্সিজেন পরিবহন করে।\n- **অণুচক্রিকা** রক্ত জমাট বাঁধতে সাহায্য করে এবং **শ্বেত রক্তকণিকা** রোগ প্রতিরোধ করে।',
  },

  // ICT (তথ্য ও যোগাযোগ প্রযুক্তি)
  {
    SL: 14,
    Subject: 'ICT',
    Question: 'কোন মেমোরিটি অস্থায়ী (Volatile) প্রকৃতির?',
    'Option A': 'ROM',
    'Option B': 'RAM',
    'Option C': 'SSD',
    'Option D': 'Flash Drive',
    'Correct Option': 'B',
    'Correct Answer': 'RAM',
    'Detailed Explanation':
      '**সঠিক উত্তর: (B) RAM**\n\n- **RAM (Random Access Memory)** হলো অস্থায়ী বা *Volatile* মেমোরি — বিদ্যুৎ সংযোগ বিচ্ছিন্ন হলে এর সকল তথ্য মুছে যায়।\n- **ROM**, **SSD**, এবং **Flash Drive** হলো স্থায়ী (*Non-Volatile*) মেমোরি।',
  },

  // Mental Ability (মানসিক দক্ষতা)
  {
    SL: 15,
    Subject: 'Mental Ability',
    Question: 'ধারাটির পরবর্তী সংখ্যা কত? 2, 6, 12, 20, 30, ___',
    'Option A': '40',
    'Option B': '42',
    'Option C': '44',
    'Option D': '48',
    'Correct Option': 'B',
    'Correct Answer': '42',
    'Detailed Explanation':
      '**সঠিক উত্তর: (B) 42**\n\n- পরপর দুটি পদের পার্থক্য যথাক্রমে: `4, 6, 8, 10, ...` (প্রতিবার `+2` করে বাড়ছে)।\n- সুতরাং পরবর্তী পার্থক্য হবে `12`, অর্থাৎ `30 + 12 = 42`।',
  },
];

export const BANK_BCS_MCQ_ROWS: BcsMcqRow[] = [
  DEFAULT_BCS_MCQ_ROWS[1],
  DEFAULT_BCS_MCQ_ROWS[2],
  DEFAULT_BCS_MCQ_ROWS[3],
  DEFAULT_BCS_MCQ_ROWS[4],
  DEFAULT_BCS_MCQ_ROWS[7],
  DEFAULT_BCS_MCQ_ROWS[8],
  DEFAULT_BCS_MCQ_ROWS[9],
  DEFAULT_BCS_MCQ_ROWS[10],
].map((row, index) => ({ ...row, SL: index + 1 }));

export function optionLetterToId(letter: OptionLetter): string {
  return `opt-${letter.toLowerCase()}`;
}

export function normalizeOptionLetter(raw: string): OptionLetter {
  const cleaned = (raw || '').trim().toUpperCase().replace(/[^A-D]/g, '');
  if (cleaned === 'B' || cleaned === 'C' || cleaned === 'D') return cleaned;
  return 'A';
}

export function bcsRowsToQuizQuestions(rows: BcsMcqRow[], prefix = 'bcs'): QuizQuestion[] {
  return rows.map((row, idx) => {
    const sl = Number(row.SL) || idx + 1;
    const correctOption = normalizeOptionLetter(row['Correct Option']);
    const options = [
      { id: 'opt-a', label: 'A' as const, text: row['Option A'] || '' },
      { id: 'opt-b', label: 'B' as const, text: row['Option B'] || '' },
      { id: 'opt-c', label: 'C' as const, text: row['Option C'] || '' },
      { id: 'opt-d', label: 'D' as const, text: row['Option D'] || '' },
    ];
    const matchedCorrect = options.find((o) => o.label === correctOption);

    return {
      id: `${prefix}-${sl}-${idx}`,
      sl,
      subject: (row.Subject || 'General').trim(),
      subjectNameBn: (row.Subject || 'General').trim(),
      questionNumber: sl,
      question: (row.Question || '').trim(),
      options,
      correctOption,
      correctOptionId: optionLetterToId(correctOption),
      correctAnswer: (row['Correct Answer'] || matchedCorrect?.text || '').trim(),
      explanation: (row['Detailed Explanation'] || 'No explanation provided.').trim(),
      marks: 1,
    };
  });
}

export function extractUniqueSubjects(questions: { subject: string }[]): string[] {
  const seen = new Set<string>();
  const subjects: string[] = [];
  for (const q of questions) {
    const s = q.subject.trim();
    if (s && !seen.has(s)) {
      seen.add(s);
      subjects.push(s);
    }
  }
  return subjects;
}

/**
 * Evaluates a BCS exam locally or on the server using official BCS Preliminary scoring:
 * +1.00 for each correct answer, -0.50 for each wrong answer, 0 for skipped.
 */
export function evaluateBcsQuiz(params: {
  quizId: string;
  title: string;
  questions: QuizQuestion[];
  answers: Record<string, string>;
  timeSpentSeconds: number;
  negativeMarkPerWrong?: number;
}): SubmitQuizResponse {
  const {
    quizId,
    title,
    questions,
    answers,
    timeSpentSeconds,
    negativeMarkPerWrong = 0.5,
  } = params;

  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;

  const review: QuestionReviewItem[] = questions.map((q) => {
    const selectedRaw = answers[q.id] || null;
    const selectedOptionId =
      selectedRaw && !selectedRaw.startsWith('opt-')
        ? optionLetterToId(normalizeOptionLetter(selectedRaw))
        : selectedRaw;

    const isSkipped = !selectedOptionId;
    const isCorrect = selectedOptionId === q.correctOptionId;

    if (isCorrect) {
      correctCount++;
    } else if (isSkipped) {
      skippedCount++;
    } else {
      wrongCount++;
    }

    return {
      questionId: q.id,
      sl: q.sl,
      questionNumber: q.questionNumber,
      subject: q.subject,
      subjectNameBn: q.subjectNameBn,
      question: q.question,
      selectedOptionId,
      correctOption: q.correctOption,
      correctOptionId: q.correctOptionId,
      correctAnswer: q.correctAnswer,
      isCorrect,
      isSkipped,
      explanation: q.explanation,
      options: q.options,
    };
  });

  const totalQuestions = questions.length;
  const attemptedCount = totalQuestions - skippedCount;
  const rawScore = correctCount * 1;
  const negativeMarks = +(wrongCount * negativeMarkPerWrong).toFixed(2);
  const netScore = +(rawScore - negativeMarks).toFixed(2);
  const accuracyPercentage =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const correctPercentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const wrongPercentage =
    totalQuestions > 0 ? Math.round((wrongCount / totalQuestions) * 100) : 0;
  const skippedPercentage = Math.max(0, 100 - (correctPercentage + wrongPercentage));

  return {
    quizId,
    title,
    totalQuestions,
    attemptedCount,
    correctCount,
    wrongCount,
    skippedCount,
    rawScore,
    negativeMarks,
    netScore,
    accuracyPercentage,
    timeSpentSeconds,
    meritRank: netScore >= totalQuestions * 0.7 ? 3 : 4,
    completedAt: new Date().toISOString(),
    pieChart: {
      correctPercentage,
      wrongPercentage,
      skippedPercentage,
    },
    review,
  };
}

/**
 * RFC-4180 compliant CSV parser for BCS MCQ files supporting multiline quoted fields
 * (e.g. Markdown Detailed Explanations with line breaks and commas).
 */
export function parseBcsCsv(csvText: string): BcsMcqRow[] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  const text = csvText.replace(/^\uFEFF/, ''); // Strip UTF-8 BOM

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentField);
        currentField = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  const nonEmptyRows = rows.filter((r) => r.some((cell) => cell.trim() !== ''));
  if (nonEmptyRows.length < 2) return [];

  const headers = nonEmptyRows[0].map((h) => h.trim().toLowerCase());

  const findIndex = (candidates: string[]) =>
    headers.findIndex((h) => candidates.some((c) => h === c || h.includes(c)));

  const slIdx = findIndex(['sl', 'no', 'id']);
  const subjIdx = findIndex(['subject', 'বিষয়', 'বিষয়']);
  const qIdx = findIndex(['question', 'প্রশ্ন']);
  const optAIdx = findIndex(['option a', 'option_a', 'a']);
  const optBIdx = findIndex(['option b', 'option_b', 'b']);
  const optCIdx = findIndex(['option c', 'option_c', 'c']);
  const optDIdx = findIndex(['option d', 'option_d', 'd']);
  const corrOptIdx = findIndex(['correct option', 'correct_option', 'answer key']);
  const corrAnsIdx = findIndex(['correct answer', 'correct_answer', 'answer']);
  const expIdx = findIndex(['detailed explanation', 'explanation', 'ব্যাখ্যা']);

  const parsed: BcsMcqRow[] = [];

  for (let r = 1; r < nonEmptyRows.length; r++) {
    const cols = nonEmptyRows[r];
    const questionText = (cols[qIdx >= 0 ? qIdx : 2] || '').trim();
    if (!questionText) continue;

    const optA = (cols[optAIdx >= 0 ? optAIdx : 3] || '').trim();
    const optB = (cols[optBIdx >= 0 ? optBIdx : 4] || '').trim();
    const optC = (cols[optCIdx >= 0 ? optCIdx : 5] || '').trim();
    const optD = (cols[optDIdx >= 0 ? optDIdx : 6] || '').trim();

    const rawCorrectOpt = (cols[corrOptIdx >= 0 ? corrOptIdx : 7] || '').trim();
    const rawCorrectAns = (cols[corrAnsIdx >= 0 ? corrAnsIdx : 8] || '').trim();

    let correctLetter: OptionLetter = 'A';
    if (/^[A-Da-d]$/.test(rawCorrectOpt.replace(/[().\s]/g, ''))) {
      correctLetter = normalizeOptionLetter(rawCorrectOpt);
    } else if (rawCorrectAns) {
      if (rawCorrectAns === optB) correctLetter = 'B';
      else if (rawCorrectAns === optC) correctLetter = 'C';
      else if (rawCorrectAns === optD) correctLetter = 'D';
      else correctLetter = normalizeOptionLetter(rawCorrectOpt);
    }

    parsed.push({
      SL: Number(cols[slIdx >= 0 ? slIdx : 0]) || parsed.length + 1,
      Subject: (cols[subjIdx >= 0 ? subjIdx : 1] || 'General').trim(),
      Question: questionText,
      'Option A': optA,
      'Option B': optB,
      'Option C': optC,
      'Option D': optD,
      'Correct Option': correctLetter,
      'Correct Answer': rawCorrectAns || [optA, optB, optC, optD][['A', 'B', 'C', 'D'].indexOf(correctLetter)] || '',
      'Detailed Explanation': (cols[expIdx >= 0 ? expIdx : 9] || '').trim(),
    });
  }

  return parsed;
}
