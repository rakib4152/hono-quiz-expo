export type JobType = 'bcs' | 'bank' | 'govt' | 'private';

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

/**
 * Raw BCS MCQ row schema matching user's CSV dataset columns:
 * SL, Subject, Question, Option A, Option B, Option C, Option D,
 * Correct Option, Correct Answer, Detailed Explanation
 */
export interface BcsMcqRow {
  SL: number;
  Subject: string;
  Question: string;
  'Option A': string;
  'Option B': string;
  'Option C': string;
  'Option D': string;
  'Correct Option': OptionLetter;
  'Correct Answer': string;
  'Detailed Explanation': string;
}

export interface QuizCategory {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  iconName: string;
  colorAccent: string;
  totalQuestions: number;
  durationMinutes: number;
  candidateCount: number;
}

export interface QuizOption {
  id: string;
  label: OptionLetter;
  text: string;
}

export interface QuizQuestion {
  id: string;
  sl: number;
  subject: string;
  subjectNameBn: string;
  questionNumber: number;
  question: string;
  options: QuizOption[];
  correctOption: OptionLetter;
  correctOptionId: string;
  correctAnswer: string;
  explanation: string;
  marks: number;
}

export interface QuizPayload {
  id: string;
  title: string;
  fileName?: string;
  category: JobType;
  description: string;
  subjects: string[];
  totalMarks: number;
  negativeMarkPerWrong: number;
  timeLimitSeconds: number;
  questions: Omit<QuizQuestion, 'correctOption' | 'correctOptionId' | 'correctAnswer' | 'explanation'>[];
}

export interface SubmitQuizRequest {
  quizId: string;
  answers: Record<string, string>; // questionId -> optionId ('opt-a'..'opt-d') or OptionLetter
  timeSpentSeconds: number;
}

export interface QuestionReviewItem {
  questionId: string;
  sl: number;
  questionNumber: number;
  subject: string;
  subjectNameBn: string;
  question: string;
  selectedOptionId: string | null;
  correctOption: OptionLetter;
  correctOptionId: string;
  correctAnswer: string;
  isCorrect: boolean;
  isSkipped: boolean;
  explanation: string;
  options: QuizOption[];
}

export interface SubmitQuizResponse {
  quizId: string;
  title: string;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  rawScore: number;
  negativeMarks: number;
  netScore: number;
  accuracyPercentage: number;
  timeSpentSeconds: number;
  meritRank: number;
  completedAt: string;
  pieChart: {
    correctPercentage: number;
    wrongPercentage: number;
    skippedPercentage: number;
  };
  review: QuestionReviewItem[];
}

export interface MeritStudent {
  rank: number;
  name: string;
  avatar: string;
  institution: string;
  score: number;
  totalMarks: number;
  timeTaken: string;
  accuracy: number;
  jobTarget: string;
}

export interface FacebookFriend {
  id: string;
  name: string;
  avatar: string;
  mutualFriends: number;
  status: 'invited' | 'joined' | 'pending';
  rewardEarnedTk: number;
}

export interface UserProfile {
  name: string;
  email: string;
  institution: string;
  jobType: JobType;
  attemptedQuizCount: number;
  totalMarksScored: number;
  averageAccuracy: number;
  affiliateEarningsTk: number;
  referralCode: string;
}
