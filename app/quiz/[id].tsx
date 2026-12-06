import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Pressable,
  SafeAreaView,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Clock,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  BookOpen,
  Award,
  Check,
} from 'lucide-react-native';
import { useQuiz, useSubmitQuiz } from '../../src/hooks/useQuiz';
import type {
  QuestionReviewItem,
  QuizPayload,
  SubmitQuizResponse,
} from '../../src/types/quiz';

type QuizFeedQuestion = QuizPayload['questions'][number];

/**
 * Lightweight React Native Markdown renderer for Detailed Explanation cards.
 * Parses **bold**, *italic*, `code`, and bullet list lines safely without HTML injection.
 */
function NativeMarkdownText({ content }: { content: string }) {
  const lines = content.split(/\r?\n/).filter((l) => l.trim().length > 0);

  const renderInline = (line: string) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <Text key={i} className="font-bold text-white">
            {part.slice(2, -2)}
          </Text>
        );
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return (
          <Text key={i} className="italic text-slate-200">
            {part.slice(1, -1)}
          </Text>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <Text key={i} className="font-mono text-emerald-300 bg-slate-900">
            {` ${part.slice(1, -1)} `}
          </Text>
        );
      }
      return <Text key={i}>{part}</Text>;
    });
  };

  return (
    <View className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        const isBullet = /^[-*•]\s+/.test(line);
        const cleanLine = isBullet ? line.replace(/^[-*•]\s+/, '') : line;

        return (
          <View key={idx} className="flex-row items-start">
            {isBullet && <Text className="text-emerald-400 font-bold mr-2">•</Text>}
            <Text className="text-xs text-slate-300 leading-5 flex-1">{renderInline(cleanLine)}</Text>
          </View>
        );
      })}
    </View>
  );
}

export default function QuizExecutionScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const quizId = (id as string) || 'bcs';

  const { data, isLoading } = useQuiz(quizId);
  const quiz = data?.quiz;
  const allQuestions: QuizFeedQuestion[] = useMemo(() => quiz?.questions || [], [quiz]);

  // Dynamic subject tabs populated from the Subject column
  const subjectTabs = useMemo(() => {
    const unique: string[] = [];
    const seen = new Set<string>();
    for (const q of allQuestions) {
      if (q.subject && !seen.has(q.subject)) {
        seen.add(q.subject);
        unique.push(q.subject);
      }
    }
    return ['All', ...unique];
  }, [allQuestions]);

  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(120 * 60); // 120M countdown
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [submittedResult, setSubmittedResult] = useState<SubmitQuizResponse | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [showExitModal, setShowExitModal] = useState<boolean>(false);

  const flatListRef = useRef<FlatList<QuizFeedQuestion>>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const submitMutation = useSubmitQuiz();

  const isSubmitted = Boolean(submittedResult);

  // Lookup review map after submission
  const reviewByQuestionId = useMemo(() => {
    const map: Record<string, QuestionReviewItem> = {};
    if (submittedResult?.review) {
      for (const item of submittedResult.review) {
        map[item.questionId] = item;
      }
    }
    return map;
  }, [submittedResult]);

  // Filtered question feed for FlatList
  const visibleQuestions = useMemo(() => {
    if (selectedSubject === 'All') return allQuestions;
    return allQuestions.filter((q) => q.subject === selectedSubject);
  }, [allQuestions, selectedSubject]);

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = Math.max(0, allQuestions.length - answeredCount);

  const confirmSubmitExam = useCallback(() => {
    setShowSubmitModal(false);
    if (timerRef.current) clearInterval(timerRef.current);

    submitMutation.mutate(
      {
        quizId,
        answers,
        timeSpentSeconds: timeSpent,
      },
      {
        onSuccess: (res) => {
          setSubmittedResult(res);
          flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
        },
      }
    );
  }, [quizId, answers, timeSpent, submitMutation]);

  // Countdown timer: runs until submitted or hits 0
  useEffect(() => {
    if (isLoading || !quiz || isSubmitted) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          confirmSubmitExam();
          return 0;
        }
        return prev - 1;
      });
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isLoading, quiz, isSubmitted, confirmSubmitExam]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (isSubmitted) return; // Locked after submit
    setAnswers((prev) => {
      if (prev[questionId] === optionId) {
        const next = { ...prev };
        delete next[questionId];
        return next;
      }
      return { ...prev, [questionId]: optionId };
    });
  };

  const handleSwitchSubject = (subject: string) => {
    setSelectedSubject(subject);
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const handlePrevNav = () => {
    const currentIdx = subjectTabs.indexOf(selectedSubject);
    if (currentIdx > 0) {
      handleSwitchSubject(subjectTabs[currentIdx - 1]);
    } else {
      flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
    }
  };

  const handleNextNav = () => {
    const currentIdx = subjectTabs.indexOf(selectedSubject);
    if (currentIdx < subjectTabs.length - 1) {
      handleSwitchSubject(subjectTabs[currentIdx + 1]);
    } else {
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  };

  const formatCountdown = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (isLoading || !quiz) {
    return (
      <SafeAreaView className="flex-1 bg-slate-950 items-center justify-center">
        <ActivityIndicator size="large" color="#10b981" />
        <Text className="text-sm font-bold text-white mt-3">Loading BCS Question Paper...</Text>
      </SafeAreaView>
    );
  }

  const currentTabIdx = subjectTabs.indexOf(selectedSubject);

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      {/* 1. Top App Bar with clean bottom divider */}
      <View className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex-row items-center justify-between">
        <Pressable
          onPress={() => (isSubmitted ? router.replace('/') : setShowExitModal(true))}
          className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 items-center justify-center"
        >
          <ArrowLeft size={18} color="#f8fafc" />
        </Pressable>

        <View className="flex-1 mx-3">
          <Text className="text-[11px] font-medium text-slate-400" numberOfLines={1}>
            Question Name
          </Text>
          <Text className="text-sm font-bold text-white" numberOfLines={1}>
            {quiz.fileName || quiz.title}
          </Text>
        </View>

        <Text className="text-xs font-mono font-semibold text-slate-400">
          {answeredCount}/{allQuestions.length}
        </Text>
      </View>

      {/* Right-aligned Countdown Timer Pill directly below header */}
      <View className="px-4 pt-2.5 pb-1.5 bg-slate-950 flex-row items-center justify-between">
        <Text className="text-xs text-slate-400 font-medium">
          BCS Marking: +1 / -0.5
        </Text>

        <View
          className={`flex-row items-center px-3 py-1.5 rounded-full border ${
            isSubmitted
              ? 'bg-slate-900 border-slate-700'
              : timeLeft <= 300
              ? 'bg-rose-950/60 border-rose-500/60'
              : 'bg-slate-900 border-emerald-500/40'
          }`}
        >
          <Clock
            size={13}
            color={isSubmitted ? '#94a3b8' : timeLeft <= 300 ? '#f43f5e' : '#10b981'}
          />
          <Text
            className={`text-xs font-mono font-bold ml-1.5 ${
              isSubmitted
                ? 'text-slate-300'
                : timeLeft <= 300
                ? 'text-rose-400'
                : 'text-emerald-400'
            }`}
          >
            {Math.ceil(timeLeft / 60)}M · {formatCountdown(timeLeft)}
          </Text>
        </View>
      </View>

      {/* 2. Horizontal Scrollable Subject Filter Bar */}
      <View className="border-b border-slate-800/80 bg-slate-950">
        <ScrollView
          horizontal
          nestedScrollEnabled
          bounces
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            alignItems: 'center',
          }}
        >
          {subjectTabs.map((subj) => {
            const isActive = selectedSubject === subj;
            const count =
              subj === 'All'
                ? allQuestions.length
                : allQuestions.filter((q) => q.subject === subj).length;
            return (
              <Pressable
                key={subj}
                onPress={() => handleSwitchSubject(subj)}
                className={`mr-2 px-4 py-2 rounded-full border flex-row items-center ${
                  isActive
                    ? 'bg-emerald-500 border-emerald-400'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    isActive ? 'text-slate-950' : 'text-slate-300'
                  }`}
                >
                  {subj} ({count})
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* 3. Main Scrollable Question Feed (FlatList) */}
      <FlatList<QuizFeedQuestion>
        ref={flatListRef}
        data={visibleQuestions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          submittedResult ? (
            <View className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 mb-4">
              <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center">
                  <Award size={18} color="#10b981" />
                  <Text className="text-sm font-bold text-white ml-2">BCS Score Summary</Text>
                </View>
                <Text className="text-lg font-mono font-extrabold text-emerald-400">
                  {submittedResult.netScore.toFixed(2)} / {submittedResult.totalQuestions}
                </Text>
              </View>

              <View className="flex-row justify-between pt-3 border-t border-slate-800">
                <View className="items-center flex-1">
                  <Text className="text-xs font-bold text-emerald-400">
                    {submittedResult.correctCount} (+{submittedResult.rawScore})
                  </Text>
                  <Text className="text-[11px] text-slate-400 mt-0.5">Correct</Text>
                </View>
                <View className="items-center flex-1">
                  <Text className="text-xs font-bold text-rose-400">
                    {submittedResult.wrongCount} (-{submittedResult.negativeMarks.toFixed(2)})
                  </Text>
                  <Text className="text-[11px] text-slate-400 mt-0.5">Wrong</Text>
                </View>
                <View className="items-center flex-1">
                  <Text className="text-xs font-bold text-slate-300">
                    {submittedResult.skippedCount}
                  </Text>
                  <Text className="text-[11px] text-slate-400 mt-0.5">Skipped</Text>
                </View>
              </View>
            </View>
          ) : undefined
        }
        renderItem={({ item }) => {
          const selectedOptId = answers[item.id];
          const review = reviewByQuestionId[item.id];

          return (
            <View className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-4">
              {/* Question Header */}
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-xs font-bold text-emerald-400">
                  Q.{item.sl}. · {item.subject}
                </Text>
                {isSubmitted && review && (
                  <Text
                    className={`text-xs font-bold ${
                      review.isCorrect
                        ? 'text-emerald-400'
                        : review.isSkipped
                        ? 'text-slate-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {review.isCorrect ? '+1.00' : review.isSkipped ? 'Skipped' : '-0.50'}
                  </Text>
                )}
              </View>

              {/* Question Text */}
              <Text className="text-base font-bold text-white leading-6 mb-4">
                Q.{item.sl}. {item.question}
              </Text>

              {/* 4 Clickable Option Cards (A, B, C, D) */}
              <View>
                {item.options.map((opt) => {
                  const isSelected = selectedOptId === opt.id;
                  const isCorrectOpt = isSubmitted && review?.correctOptionId === opt.id;
                  const isWrongSelected =
                    isSubmitted && isSelected && review && !review.isCorrect;

                  let cardClass = 'bg-slate-950 border-slate-800';
                  let badgeClass = 'bg-slate-800';
                  let badgeTextClass = 'text-slate-300';
                  let labelTextClass = 'text-slate-200';

                  if (!isSubmitted && isSelected) {
                    // Neutral selected state BEFORE submit
                    cardClass = 'bg-slate-800 border-slate-400';
                    badgeClass = 'bg-slate-200';
                    badgeTextClass = 'text-slate-950';
                    labelTextClass = 'text-white font-semibold';
                  } else if (isSubmitted) {
                    if (isCorrectOpt) {
                      cardClass = 'bg-emerald-950/50 border-emerald-500';
                      badgeClass = 'bg-emerald-500';
                      badgeTextClass = 'text-slate-950';
                      labelTextClass = 'text-emerald-200 font-bold';
                    } else if (isWrongSelected) {
                      cardClass = 'bg-rose-950/50 border-rose-500';
                      badgeClass = 'bg-rose-500';
                      badgeTextClass = 'text-white';
                      labelTextClass = 'text-rose-200 font-bold';
                    } else {
                      cardClass = 'bg-slate-950/50 border-slate-800/60 opacity-60';
                    }
                  }

                  return (
                    <Pressable
                      key={opt.id}
                      disabled={isSubmitted}
                      onPress={() => handleSelectOption(item.id, opt.id)}
                      className={`min-h-[48px] px-3.5 py-3 rounded-xl border flex-row items-center justify-between mb-2.5 ${cardClass}`}
                    >
                      <View className="flex-row items-center flex-1 mr-2">
                        <View
                          className={`w-7 h-7 rounded-lg items-center justify-center mr-3 ${badgeClass}`}
                        >
                          <Text className={`text-xs font-bold ${badgeTextClass}`}>
                            {opt.label}
                          </Text>
                        </View>
                        <Text className={`text-sm flex-1 leading-5 ${labelTextClass}`}>
                          {opt.text}
                        </Text>
                      </View>

                      {!isSubmitted && isSelected && <Check size={16} color="#e2e8f0" />}
                      {isSubmitted && isCorrectOpt && <CheckCircle2 size={17} color="#10b981" />}
                      {isSubmitted && isWrongSelected && <XCircle size={17} color="#f43f5e" />}
                    </Pressable>
                  );
                })}
              </View>

              {/* Detailed Explanation Card — REVEALED AFTER SUBMIT ONLY */}
              {isSubmitted && review && (
                <View className="mt-2 pt-3.5 border-t border-slate-800">
                  <View className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                    <View className="flex-row items-center justify-between mb-2">
                      <View className="flex-row items-center">
                        <BookOpen size={14} color="#10b981" />
                        <Text className="text-xs font-bold text-emerald-400 ml-1.5">
                          Detailed Explanation (Q.{item.sl}.)
                        </Text>
                      </View>
                      <Text className="text-[11px] font-semibold text-slate-400">
                        Ans: ({review.correctOption}) {review.correctAnswer}
                      </Text>
                    </View>
                    <NativeMarkdownText content={review.explanation} />
                  </View>
                </View>
              )}
            </View>
          );
        }}
      />

      {/* 4. Sticky Bottom Navigation Bar: [ < ]  [ Submit ]  [ > ] */}
      <View className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-slate-900 border-t border-slate-800 flex-row items-center justify-between">
        <Pressable
          onPress={handlePrevNav}
          className="w-12 h-11 rounded-full bg-slate-800 border border-slate-700 items-center justify-center"
        >
          <ChevronLeft size={20} color="#f8fafc" />
        </Pressable>

        {!isSubmitted ? (
          <Pressable
            onPress={() => setShowSubmitModal(true)}
            disabled={submitMutation.isPending}
            className="flex-1 mx-4 h-11 rounded-full bg-emerald-500 active:bg-emerald-600 items-center justify-center"
          >
            {submitMutation.isPending ? (
              <ActivityIndicator size="small" color="#020617" />
            ) : (
              <Text className="text-sm font-bold text-slate-950">Submit</Text>
            )}
          </Pressable>
        ) : (
          <Pressable
            onPress={() =>
              router.push({
                pathname: '/quiz/result',
                params: { quizId },
              })
            }
            className="flex-1 mx-4 h-11 rounded-full bg-slate-800 border border-emerald-500/50 items-center justify-center"
          >
            <Text className="text-sm font-bold text-emerald-400">
              Result Summary ({submittedResult?.netScore.toFixed(2)})
            </Text>
          </Pressable>
        )}

        <Pressable
          onPress={handleNextNav}
          className={`w-12 h-11 rounded-full border items-center justify-center ${
            currentTabIdx < subjectTabs.length - 1
              ? 'bg-slate-800 border-slate-700'
              : 'bg-slate-900 border-slate-800'
          }`}
        >
          <ChevronRight size={20} color="#f8fafc" />
        </Pressable>
      </View>

      {/* Submit Confirmation Modal */}
      <Modal
        visible={showSubmitModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSubmitModal(false)}
      >
        <View className="flex-1 bg-black/80 items-center justify-center p-5">
          <View className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <Text className="text-lg font-bold text-white text-center mb-1.5">
              Submit Quiz Answers?
            </Text>
            <Text className="text-xs text-slate-400 text-center leading-5 mb-4">
              You have answered {answeredCount} of {allQuestions.length} questions ({unansweredCount}{' '}
              unanswered). Official BCS scoring (+1 correct / -0.5 wrong) will be applied and all
              detailed explanations will be unlocked.
            </Text>

            <Pressable
              onPress={confirmSubmitExam}
              className="w-full bg-emerald-500 py-3 rounded-full items-center mb-2.5"
            >
              <Text className="text-xs font-bold text-slate-950">Confirm Submit</Text>
            </Pressable>

            <Pressable
              onPress={() => setShowSubmitModal(false)}
              className="w-full bg-slate-800 border border-slate-700 py-3 rounded-full items-center"
            >
              <Text className="text-xs font-semibold text-slate-300">Keep Reviewing</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Mid-Quiz Exit Confirmation Modal */}
      <Modal
        visible={showExitModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowExitModal(false)}
      >
        <View className="flex-1 bg-black/80 items-center justify-center p-5">
          <View className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <View className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 items-center justify-center mx-auto mb-3">
              <AlertTriangle size={24} color="#f59e0b" />
            </View>
            <Text className="text-lg font-bold text-white text-center mb-1">
              Exit Ongoing Quiz?
            </Text>
            <Text className="text-xs text-slate-400 text-center mb-5 leading-5">
              Leaving now will discard your {answeredCount} selected answers for this session.
            </Text>
            <Pressable
              onPress={() => setShowExitModal(false)}
              className="w-full bg-emerald-500 py-3 rounded-full items-center mb-2.5"
            >
              <Text className="text-xs font-bold text-slate-950">Continue Quiz</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setShowExitModal(false);
                router.replace('/');
              }}
              className="w-full bg-slate-800 border border-slate-700 py-3 rounded-full items-center"
            >
              <Text className="text-xs font-semibold text-rose-400">Exit Quiz</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
