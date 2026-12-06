import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import type {
  QuizCategory,
  QuizQuestion,
  QuizPayload,
  SubmitQuizRequest,
  MeritStudent,
  FacebookFriend,
  UserProfile,
} from '../types/quiz';
import {
  DEFAULT_BCS_MCQ_ROWS,
  BANK_BCS_MCQ_ROWS,
  bcsRowsToQuizQuestions,
  extractUniqueSubjects,
  evaluateBcsQuiz,
} from '../data/bcsMcqData';

const BCS_QUESTIONS = bcsRowsToQuizQuestions(DEFAULT_BCS_MCQ_ROWS, 'bcs');
const BANK_QUESTIONS = bcsRowsToQuizQuestions(BANK_BCS_MCQ_ROWS, 'bank');

const CATEGORIES: QuizCategory[] = [
  {
    id: 'bcs',
    title: '47th BCS Preliminary Model Test',
    titleBn: 'বিসিএস প্রিলিমিনারি',
    description: 'Full-length BCS Preliminary model test (+1 / -0.5 negative marking).',
    iconName: 'GraduationCap',
    colorAccent: 'emerald',
    totalQuestions: BCS_QUESTIONS.length,
    durationMinutes: 120,
    candidateCount: 14250,
  },
  {
    id: 'bank',
    title: 'Combined Bank Officer Quiz',
    titleBn: 'ব্যাংক জব প্রস্তুতি',
    description: 'Combined 8 Banks & Bangladesh Bank Officer test.',
    iconName: 'Landmark',
    colorAccent: 'blue',
    totalQuestions: BANK_QUESTIONS.length,
    durationMinutes: 120,
    candidateCount: 9800,
  },
  {
    id: 'govt',
    title: 'Govt. Job Recruitment Quiz',
    titleBn: 'সরকারি চাকরি',
    description: 'Primary, Non-cadre & Ministry recruitment test.',
    iconName: 'Building2',
    colorAccent: 'amber',
    totalQuestions: BCS_QUESTIONS.length,
    durationMinutes: 120,
    candidateCount: 18400,
  },
  {
    id: 'private',
    title: 'Private / Corporate Aptitude',
    titleBn: 'প্রাইভেট ও করপোরেট',
    description: 'MNC, telecom, fintech & corporate aptitude test.',
    iconName: 'Briefcase',
    colorAccent: 'violet',
    totalQuestions: BANK_QUESTIONS.length,
    durationMinutes: 60,
    candidateCount: 6200,
  },
];

const QUESTION_BANK: Record<string, QuizQuestion[]> = {
  bcs: BCS_QUESTIONS,
  bank: BANK_QUESTIONS,
  govt: BCS_QUESTIONS,
  private: BANK_QUESTIONS,
};

const FILE_NAME_BY_ID: Record<string, string> = {
  bcs: '47th_BCS_Preliminary_MCQ.csv',
  bank: 'Combined_Bank_Officer_MCQ.csv',
  govt: 'Govt_Job_Model_Test.csv',
  private: 'Corporate_Aptitude_Quiz.csv',
};

const MERIT_LIST: MeritStudent[] = [
  {
    rank: 1,
    name: 'তানভীর আহমেদ',
    avatar: '',
    institution: 'ঢাকা বিশ্ববিদ্যালয়',
    score: 11.5,
    totalMarks: 12,
    timeTaken: '06m 42s',
    accuracy: 96,
    jobTarget: 'BCS Admin',
  },
  {
    rank: 2,
    name: 'ফারজানা ইয়াসমিন',
    avatar: '',
    institution: 'জাহাঙ্গীরনগর বিশ্ববিদ্যালয়',
    score: 10.5,
    totalMarks: 12,
    timeTaken: '07m 10s',
    accuracy: 92,
    jobTarget: 'Bangladesh Bank AD',
  },
  {
    rank: 3,
    name: 'রাকিবুল হাসান',
    avatar: '',
    institution: 'বুয়েট (BUET)',
    score: 10.0,
    totalMarks: 12,
    timeTaken: '07m 35s',
    accuracy: 88,
    jobTarget: 'BCS Foreign Affairs',
  },
  {
    rank: 4,
    name: 'নুসরাত জাহান',
    avatar: '',
    institution: 'চট্টগ্রাম বিশ্ববিদ্যালয়',
    score: 9.0,
    totalMarks: 12,
    timeTaken: '08m 12s',
    accuracy: 83,
    jobTarget: 'Sonali Bank Senior Officer',
  },
  {
    rank: 5,
    name: 'মাহমুদুল হক',
    avatar: '',
    institution: 'রাজশাহী বিশ্ববিদ্যালয়',
    score: 8.5,
    totalMarks: 12,
    timeTaken: '08m 45s',
    accuracy: 80,
    jobTarget: 'Govt. Secondary Teacher',
  },
  {
    rank: 6,
    name: 'সাদিয়া আফরিন',
    avatar: '',
    institution: 'জগন্নাথ বিশ্ববিদ্যালয়',
    score: 7.5,
    totalMarks: 12,
    timeTaken: '09m 02s',
    accuracy: 75,
    jobTarget: 'Agrani Bank Officer',
  },
];

const FB_FRIENDS: FacebookFriend[] = [
  {
    id: 'fb-1',
    name: 'Ashikur Rahman (আশিকুর রহমান)',
    avatar: '',
    mutualFriends: 42,
    status: 'joined',
    rewardEarnedTk: 50,
  },
  {
    id: 'fb-2',
    name: 'Kazi Shafiul (কাজী শফিউল)',
    avatar: '',
    mutualFriends: 28,
    status: 'joined',
    rewardEarnedTk: 50,
  },
  {
    id: 'fb-3',
    name: 'Mitu Chowdhury (মিতু চৌধুরী)',
    avatar: '',
    mutualFriends: 19,
    status: 'pending',
    rewardEarnedTk: 0,
  },
  {
    id: 'fb-4',
    name: 'Imran Nazir (ইমরান নাজির)',
    avatar: '',
    mutualFriends: 34,
    status: 'invited',
    rewardEarnedTk: 0,
  },
  {
    id: 'fb-5',
    name: 'Sultana Razia (সুলতানা রাজিয়া)',
    avatar: '',
    mutualFriends: 12,
    status: 'invited',
    rewardEarnedTk: 0,
  },
];

let currentUserProfile: UserProfile = {
  name: 'Md. Rakib Hossain',
  email: 'rakib.edu.bd@gmail.com',
  institution: 'University of Dhaka',
  jobType: 'bcs',
  attemptedQuizCount: 42,
  totalMarksScored: 86.5,
  averageAccuracy: 84,
  affiliateEarningsTk: 850,
  referralCode: 'BCS2026RAKIB',
};

const app = new Hono()
  .use('*', logger())
  .use('*', cors())
  .basePath('/api')
  .get('/health', (c) => {
    return c.json({
      status: 'ok',
      service: 'QuizPulse Job Prep Backend (BCS / Bank / Govt)',
      timestamp: new Date().toISOString(),
    });
  })
  .get('/categories', (c) => {
    return c.json({
      success: true,
      data: CATEGORIES,
      total: CATEGORIES.length,
    });
  })
  .get('/quizzes/:id', (c) => {
    const id = c.req.param('id');
    const category = CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[0];
    const rawQuestions = QUESTION_BANK[category.id] || QUESTION_BANK['bcs'];

    const quizPayload: QuizPayload = {
      id: category.id,
      title: category.title,
      fileName: FILE_NAME_BY_ID[category.id] || 'BCS_Quiz.csv',
      category: category.id as any,
      description: category.description,
      subjects: extractUniqueSubjects(rawQuestions),
      totalMarks: rawQuestions.length,
      negativeMarkPerWrong: 0.5, // Official BCS Preliminary marking: +1 / -0.5
      timeLimitSeconds: category.durationMinutes * 60, // 120M = 7200s
      questions: rawQuestions.map((q) => ({
        id: q.id,
        sl: q.sl,
        subject: q.subject,
        subjectNameBn: q.subjectNameBn,
        questionNumber: q.questionNumber,
        question: q.question,
        options: q.options,
        marks: q.marks,
      })),
    };

    const feedbackKey: Record<string, string> = {};
    rawQuestions.forEach((q) => {
      feedbackKey[q.id] = q.correctOptionId;
    });

    return c.json({
      success: true,
      data: quizPayload,
      feedbackKey,
    });
  })
  .post('/quizzes/submit', async (c) => {
    const body = (await c.req.json()) as SubmitQuizRequest;
    const { quizId = 'bcs', answers = {}, timeSpentSeconds = 120 } = body;

    const category = CATEGORIES.find((cat) => cat.id === quizId) || CATEGORIES[0];
    const questions = QUESTION_BANK[category.id] || QUESTION_BANK['bcs'];

    const response = evaluateBcsQuiz({
      quizId: category.id,
      title: category.title,
      questions,
      answers,
      timeSpentSeconds,
      negativeMarkPerWrong: 0.5,
    });

    currentUserProfile.attemptedQuizCount += 1;
    currentUserProfile.totalMarksScored = +(
      currentUserProfile.totalMarksScored + Math.max(0, response.netScore)
    ).toFixed(1);

    return c.json({
      success: true,
      data: response,
    });
  })
  .get('/merit-list', (c) => {
    return c.json({
      success: true,
      data: MERIT_LIST,
      total: MERIT_LIST.length,
      userRank: 4,
    });
  })
  .get('/affiliate', (c) => {
    return c.json({
      success: true,
      data: {
        referralCode: currentUserProfile.referralCode,
        referralLink: `https://quizpulse.app/ref/${currentUserProfile.referralCode}`,
        totalEarnedTk: currentUserProfile.affiliateEarningsTk,
        pendingTk: 150,
        successfulReferrals: 17,
        fbFriends: FB_FRIENDS,
      },
    });
  })
  .get('/user-profile', (c) => {
    return c.json({
      success: true,
      data: currentUserProfile,
    });
  })
  .post('/user-profile/update', async (c) => {
    const updates = await c.req.json();
    currentUserProfile = {
      ...currentUserProfile,
      ...updates,
    };
    return c.json({
      success: true,
      data: currentUserProfile,
    });
  });

export { app };
export type AppType = typeof app;
