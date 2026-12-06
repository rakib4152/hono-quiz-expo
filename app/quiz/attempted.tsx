import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2, XCircle, Sparkles, BookOpen, ChevronRight } from 'lucide-react-native';
import { useLastResult } from '../../src/hooks/useQuiz';

const DEFAULT_REVIEW_ITEMS = [
  {
    questionId: 'bcs-1',
    sl: 1,
    questionNumber: 1,
    subject: 'বাংলা',
    subjectNameBn: 'বাংলা',
    question: 'নিচের কোন বানানটি বাংলা একাডেমি প্রমিত বানান রীতি অনুযায়ী শুদ্ধ?',
    selectedOptionId: 'opt-c',
    correctOption: 'B' as const,
    correctOptionId: 'opt-b',
    correctAnswer: 'মুহূর্ত',
    isCorrect: false,
    isSkipped: false,
    explanation: 'শুদ্ধ বানান হলো "মুহূর্ত" (ম-এ হ্রস্ব উ-কার, হ-এ দীর্ঘ ঊ-কার, রেফ ত)।',
    options: [
      { id: 'opt-a', label: 'A' as const, text: 'মূহুর্ত' },
      { id: 'opt-b', label: 'B' as const, text: 'মুহূর্ত' },
      { id: 'opt-c', label: 'C' as const, text: 'মুহূর্মুহু' },
      { id: 'opt-d', label: 'D' as const, text: 'মূহূর্মূহূ' },
    ],
  },
  {
    questionId: 'bcs-2',
    sl: 2,
    questionNumber: 2,
    subject: 'বাংলা',
    subjectNameBn: 'বাংলা',
    question: 'চর্যাপদের আদি কবি হিসেবে পরিচিত কে?',
    selectedOptionId: 'opt-a',
    correctOption: 'A' as const,
    correctOptionId: 'opt-a',
    correctAnswer: 'লুইপা',
    isCorrect: true,
    isSkipped: false,
    explanation: 'চর্যাপদের প্রথম পদটি রচনা করেন লুইপা, তাই তাঁকে চর্যাপদের আদি কবি বলা হয়।',
    options: [
      { id: 'opt-a', label: 'A' as const, text: 'লুইপা' },
      { id: 'opt-b', label: 'B' as const, text: 'কাহ্নপা' },
    ],
  },
  {
    questionId: 'bcs-3',
    sl: 3,
    questionNumber: 3,
    subject: 'Eng',
    subjectNameBn: 'Eng',
    question: 'Choose the most appropriate synonym for the word "Paucity":',
    selectedOptionId: 'opt-b',
    correctOption: 'A' as const,
    correctOptionId: 'opt-a',
    correctAnswer: 'Scarcity',
    isCorrect: false,
    isSkipped: false,
    explanation: '"Paucity" means the presence of something only in small or insufficient quantities; Scarcity.',
    options: [
      { id: 'opt-a', label: 'A' as const, text: 'Scarcity' },
      { id: 'opt-b', label: 'B' as const, text: 'Surplus' },
    ],
  },
  {
    questionId: 'bcs-4',
    sl: 4,
    questionNumber: 4,
    subject: 'Math',
    subjectNameBn: 'Math',
    question: 'যদি x + 1/x = 4 হয়, তবে x² + 1/x² এর মান কত?',
    selectedOptionId: 'opt-b',
    correctOption: 'B' as const,
    correctOptionId: 'opt-b',
    correctAnswer: '14',
    isCorrect: true,
    isSkipped: false,
    explanation: 'বীজগাণিতিক সূত্র অনুযায়ী: x² + 1/x² = (x + 1/x)² - 2 = 16 - 2 = 14।',
    options: [
      { id: 'opt-a', label: 'A' as const, text: '12' },
      { id: 'opt-b', label: 'B' as const, text: '14' },
    ],
  },
];

export default function AttemptedAnswerScreen() {
  const router = useRouter();
  const { data: result } = useLastResult();
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'correct' | 'wrong'>('all');

  const allItems = useMemo(() => result?.review || DEFAULT_REVIEW_ITEMS, [result?.review]);

  const subjectTabs = useMemo(() => {
    const seen = new Set<string>();
    const dynamicTabs: { id: string; label: string }[] = [{ id: 'all', label: 'All' }];
    for (const item of allItems) {
      if (item.subject && !seen.has(item.subject)) {
        seen.add(item.subject);
        dynamicTabs.push({ id: item.subject, label: item.subject });
      }
    }
    return dynamicTabs;
  }, [allItems]);

  const subjectFilteredItems = useMemo(() => {
    if (selectedSubject === 'all') return allItems;
    return allItems.filter((i) => i.subject === selectedSubject);
  }, [allItems, selectedSubject]);

  // Separate into Correct and Wrong lists matching the two columns in the hand-drawn sketch:
  // "Correct: Q.2, Q.4" and "Wrong: Q.1, Q.3"
  const correctQuestions = useMemo(
    () => subjectFilteredItems.filter((i) => i.isCorrect),
    [subjectFilteredItems]
  );
  const wrongQuestions = useMemo(
    () => subjectFilteredItems.filter((i) => !i.isCorrect),
    [subjectFilteredItems]
  );
  const penalizedWrongCount = useMemo(
    () => wrongQuestions.filter((i) => !i.isSkipped).length,
    [wrongQuestions]
  );

  const displayedItems = useMemo(() => {
    if (statusFilter === 'correct') return correctQuestions;
    if (statusFilter === 'wrong') return wrongQuestions;
    return subjectFilteredItems;
  }, [statusFilter, subjectFilteredItems, correctQuestions, wrongQuestions]);

  const toggleStatusFilter = (target: 'correct' | 'wrong') => {
    setStatusFilter((prev) => (prev === target ? 'all' : target));
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      {/* Top Bar */}
      <View className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex-row items-center justify-between">
        <Pressable
          onPress={() => router.back()}
          className="w-9 h-9 rounded-xl bg-slate-800 items-center justify-center border border-slate-700"
        >
          <ArrowLeft size={18} color="#ffffff" />
        </Pressable>

        <View className="items-center">
          <Text className="text-base font-bold text-white tracking-tight">Attempted Answer Screen</Text>
          <Text className="text-[11px] text-slate-400 font-medium">উত্তরমালা ও বিস্তারিত ব্যাখ্যা</Text>
        </View>

        <View className="w-9" />
      </View>

      {/* Subject Tabs matching sketch: [ বাংলা ] [ ইংরেজি ] [ GK ] */}
      <View className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row -mx-1">
          {subjectTabs.map((tab) => {
            const isActive = selectedSubject === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setSelectedSubject(tab.id)}
                className={`mx-1 px-4 py-2 rounded-xl border transition-all ${
                  isActive ? 'bg-emerald-500 border-emerald-400 shadow-md' : 'bg-slate-950 border-slate-800'
                }`}
              >
                <Text className={`text-xs font-bold ${isActive ? 'text-slate-950' : 'text-slate-300'}`}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView className="flex-1 px-4 pt-4 pb-16" showsVerticalScrollIndicator={false}>
        {/* Two-Column Summary Header matching hand-drawn sketch: "Correct | Wrong" */}
        <View className="grid grid-cols-2 flex-row gap-3 mb-6">
          {/* Correct Column Filter Card */}
          <Pressable
            onPress={() => toggleStatusFilter('correct')}
            className={`flex-1 rounded-2xl p-4 items-center border transition-all ${
              statusFilter === 'correct'
                ? 'bg-emerald-950/50 border-emerald-400 shadow-lg shadow-emerald-950/40'
                : statusFilter === 'wrong'
                ? 'bg-emerald-950/10 border-emerald-500/20 opacity-60'
                : 'bg-emerald-950/20 border-emerald-500/30'
            }`}
          >
            <View className="flex-row items-center mb-1">
              <CheckCircle2 size={16} color="#10b981" />
              <Text className="text-sm font-bold text-emerald-400 ml-1.5 underline">Correct</Text>
            </View>
            <Text className="text-xs text-slate-300 mt-1 text-center">
              {correctQuestions.map((q) => `Q.${q.questionNumber}`).join(', ') || 'None'}
            </Text>
            <Text className="text-[10px] text-emerald-400 font-bold mt-1">+{correctQuestions.length}.00 Marks</Text>
            <Text className="text-[10px] text-emerald-300/80 mt-1.5 font-medium">
              {statusFilter === 'correct' ? 'Showing Correct • Tap for All' : 'Tap to filter Correct'}
            </Text>
          </Pressable>

          {/* Wrong Column Filter Card */}
          <Pressable
            onPress={() => toggleStatusFilter('wrong')}
            className={`flex-1 rounded-2xl p-4 items-center border transition-all ${
              statusFilter === 'wrong'
                ? 'bg-rose-950/50 border-rose-400 shadow-lg shadow-rose-950/40'
                : statusFilter === 'correct'
                ? 'bg-rose-950/10 border-rose-500/20 opacity-60'
                : 'bg-rose-950/20 border-rose-500/30'
            }`}
          >
            <View className="flex-row items-center mb-1">
              <XCircle size={16} color="#f43f5e" />
              <Text className="text-sm font-bold text-rose-400 ml-1.5 underline">Wrong</Text>
            </View>
            <Text className="text-xs text-slate-300 mt-1 text-center">
              {wrongQuestions.map((q) => `Q.${q.questionNumber}`).join(', ') || 'None'}
            </Text>
            <Text className="text-[10px] text-rose-400 font-bold mt-1">
              -{(penalizedWrongCount * 0.5).toFixed(2)} Negative Marks
            </Text>
            <Text className="text-[10px] text-rose-300/80 mt-1.5 font-medium">
              {statusFilter === 'wrong' ? 'Showing Wrong • Tap for All' : 'Tap to filter Wrong'}
            </Text>
          </Pressable>
        </View>

        {/* Detailed Question Reviews */}
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {statusFilter === 'correct'
              ? `Correct Questions (${displayedItems.length})`
              : statusFilter === 'wrong'
              ? `Wrong Questions (${displayedItems.length})`
              : `Detailed Solutions (${displayedItems.length} Questions)`}
          </Text>

          {statusFilter !== 'all' && (
            <Pressable
              onPress={() => setStatusFilter('all')}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800"
            >
              <Text className="text-[11px] font-bold text-slate-300">Show All</Text>
            </Pressable>
          )}
        </View>

        {displayedItems.length === 0 ? (
          <View className="bg-slate-900 border border-slate-800 rounded-2xl p-6 items-center">
            <Text className="text-sm font-bold text-white mb-1">
              No {statusFilter === 'correct' ? 'Correct' : 'Wrong'} Questions
            </Text>
            <Text className="text-xs text-slate-400 text-center mb-3">
              There are no {statusFilter} questions in this subject tab.
            </Text>
            <Pressable
              onPress={() => setStatusFilter('all')}
              className="px-4 py-2 rounded-xl bg-emerald-500"
            >
              <Text className="text-xs font-bold text-slate-950">Show All Questions</Text>
            </Pressable>
          </View>
        ) : (
          <View className="space-y-4">
            {displayedItems.map((item) => {
              const selectedOpt = item.options.find((o) => o.id === item.selectedOptionId);
              const correctOpt = item.options.find((o) => o.id === item.correctOptionId);

              return (
                <View
                  key={item.questionId}
                  className={`border rounded-2xl p-4 mb-3.5 shadow-md ${
                    item.isCorrect ? 'bg-slate-900 border-slate-800' : 'bg-slate-900 border-rose-900/60'
                  }`}
                >
                  <View className="flex-row items-center justify-between mb-2">
                    <View className="flex-row items-center">
                      <Text className="text-xs font-bold text-white mr-2">Q.{item.questionNumber}</Text>
                      <Text className="text-[11px] text-slate-400 font-medium">({item.subjectNameBn})</Text>
                    </View>

                    <View
                      className={`flex-row items-center px-2 py-0.5 rounded-full ${
                        item.isCorrect ? 'bg-emerald-500/10' : 'bg-rose-500/10'
                      }`}
                    >
                      {item.isCorrect ? (
                        <>
                          <CheckCircle2 size={13} color="#10b981" />
                          <Text className="text-[10px] font-bold text-emerald-400 ml-1">Correct (+1.0)</Text>
                        </>
                      ) : (
                        <>
                          <XCircle size={13} color="#f43f5e" />
                          <Text className="text-[10px] font-bold text-rose-400 ml-1">
                            {item.isSkipped ? 'Skipped (0.0)' : 'Wrong (-0.50)'}
                          </Text>
                        </>
                      )}
                    </View>
                  </View>

                  <Text className="text-sm font-bold text-white mb-3 leading-snug">{item.question}</Text>

                  {/* Answer Comparison Box */}
                  <View className="bg-slate-950 border border-slate-800 rounded-xl p-3 mb-3 text-xs space-y-1.5">
                    <View className="flex-row items-start">
                      <Text className="text-slate-400 w-24 font-medium text-xs">Your Answer:</Text>
                      <Text className={`text-xs font-bold flex-1 ${item.isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {selectedOpt ? `(${selectedOpt.label}) ${selectedOpt.text}` : 'Skipped / Unattempted'}
                      </Text>
                    </View>

                    {!item.isCorrect && (
                      <View className="flex-row items-start pt-1.5 border-t border-slate-900">
                        <Text className="text-slate-400 w-24 font-medium text-xs">Correct Ans:</Text>
                        <Text className="text-xs font-bold text-emerald-400 flex-1">
                          {correctOpt ? `(${correctOpt.label}) ${correctOpt.text}` : ''}
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* Explanation in Bangla & English */}
                  <View className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-3">
                    <View className="flex-row items-center mb-1">
                      <Sparkles size={12} color="#10b981" />
                      <Text className="text-[10px] font-bold text-emerald-400 uppercase ml-1">ব্যাখ্যা (Explanation)</Text>
                    </View>
                    <Text className="text-xs text-slate-300 leading-relaxed">{item.explanation}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
