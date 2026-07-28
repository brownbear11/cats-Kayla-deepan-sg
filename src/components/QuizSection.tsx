import React, { useState } from 'react';
import { QuizQuestion, MatchmakerInput, CatBreed } from '../types';
import { Award, Sparkles, CheckCircle2, XCircle, RotateCcw, HeartHandshake, ArrowRight, Lightbulb, Trophy } from 'lucide-react';

interface QuizSectionProps {
  staticQuestions: QuizQuestion[];
  breeds: CatBreed[];
  onSelectBreed: (breed: CatBreed) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  staticQuestions,
  breeds,
  onSelectBreed,
}) => {
  const [quizMode, setQuizMode] = useState<'trivia' | 'matchmaker' | 'ai_quiz'>('trivia');

  // Trivia Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // AI Quiz State
  const [customTopic, setCustomTopic] = useState('Cat History & Mythology');
  const [aiQuestions, setAiQuestions] = useState<QuizQuestion[]>([]);
  const [isLoadingAiQuiz, setIsLoadingAiQuiz] = useState(false);
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<QuizQuestion[]>(staticQuestions);

  // Matchmaker State
  const [matchmakerInput, setMatchmakerInput] = useState<MatchmakerInput>({
    livingSpace: 'apartment',
    activityLevel: 'moderate',
    groomingTime: 'weekly',
    noiseTolerance: 'moderate',
    hasChildrenOrPets: true,
    hypoallergenicNeeded: false,
    firstTimeOwner: true,
  });
  const [matchmakerResult, setMatchmakerResult] = useState<string | null>(null);
  const [isCalculatingMatch, setIsCalculatingMatch] = useState(false);

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isSubmitted) return;

    const currentQ = activeQuizQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQ.correctAnswerIndex;

    setIsSubmitted(true);
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < activeQuizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setStreak(0);
    setQuizCompleted(false);
  };

  const handleGenerateAiQuiz = async () => {
    setIsLoadingAiQuiz(true);
    try {
      const res = await fetch('/api/gemini/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: customTopic }),
      });
      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        const formatted: QuizQuestion[] = data.questions.map((q: any, i: number) => ({
          id: `ai-q-${i}`,
          question: q.question,
          options: q.options,
          correctAnswerIndex: q.correctAnswerIndex,
          explanation: q.explanation,
          category: q.category || 'AI Custom Challenge',
          difficulty: 'Medium',
        }));
        setAiQuestions(formatted);
        setActiveQuizQuestions(formatted);
        handleRestartQuiz();
        setQuizMode('trivia');
      }
    } catch (e) {
      console.error('Failed to generate AI quiz:', e);
    } finally {
      setIsLoadingAiQuiz(false);
    }
  };

  const handleRunMatchmaker = async () => {
    setIsCalculatingMatch(true);
    try {
      const res = await fetch('/api/gemini/matchmaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: matchmakerInput }),
      });
      const data = await res.json();
      setMatchmakerResult(data.recommendation);
    } catch (e) {
      console.error('Matchmaker API error:', e);
    } finally {
      setIsCalculatingMatch(false);
    }
  };

  const currentQ = activeQuizQuestions[currentQuestionIndex];

  return (
    <div className="space-y-8">
      {/* Editorial Header & Mode Selector */}
      <div className="bg-[#EFEEE8] border border-[#1A1A1A]/10 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[#A59F8E] text-[10px] font-bold uppercase tracking-[0.25em] mb-1">
              <Trophy className="w-4 h-4 text-[#1A1A1A]" /> Knowledge Assessment & Matcher
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A]">Feline Knowledge & Matchmaker</h2>
            <p className="text-[#1A1A1A]/80 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
              Test your breed expertise or let AI evaluate your domestic environment to suggest suitable cat breeds.
            </p>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-[#1A1A1A]/15 shadow-sm">
            <button
              id="quiz-tab-trivia"
              onClick={() => {
                setQuizMode('trivia');
                setActiveQuizQuestions(staticQuestions);
                handleRestartQuiz();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                quizMode === 'trivia'
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
            >
              Trivia Examination
            </button>

            <button
              id="quiz-tab-matchmaker"
              onClick={() => setQuizMode('matchmaker')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                quizMode === 'matchmaker'
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
            >
              Breed Matchmaker
            </button>

            <button
              id="quiz-tab-ai"
              onClick={() => setQuizMode('ai_quiz')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                quizMode === 'ai_quiz'
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'text-[#1A1A1A] hover:bg-[#EFEEE8]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> AI Custom Quiz
            </button>
          </div>
        </div>
      </div>

      {/* MODE 1: TRIVIA QUIZ */}
      {quizMode === 'trivia' && (
        <div className="max-w-3xl mx-auto">
          {!quizCompleted ? (
            <div className="bg-white border border-[#1A1A1A]/10 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              {/* Progress Bar & Score Counter */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#A59F8E] uppercase tracking-wider">
                  <span>
                    Question {currentQuestionIndex + 1} of {activeQuizQuestions.length}
                  </span>
                  <div className="flex items-center gap-4">
                    {streak > 1 && (
                      <span className="text-[#1A1A1A] flex items-center gap-1 font-bold animate-bounce">
                        🔥 {streak} Streak!
                      </span>
                    )}
                    <span className="text-[#1A1A1A]">
                      Score: <strong className="text-[#1A1A1A]">{score}</strong>
                    </span>
                  </div>
                </div>

                <div className="h-1.5 w-full bg-[#E5E2D9] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1A1A1A] transition-all duration-300"
                    style={{
                      width: `${((currentQuestionIndex + 1) / activeQuizQuestions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Question Text */}
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1A1A1A] text-white">
                  {currentQ.category}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-snug">
                  {currentQ.question}
                </h3>
              </div>

              {/* Multiple Choice Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  let btnStyle = 'bg-white border-[#1A1A1A]/15 text-[#1A1A1A] hover:border-[#1A1A1A]';

                  if (selectedOption === idx) {
                    btnStyle = 'bg-[#EFEEE8] border-[#1A1A1A] text-[#1A1A1A] font-bold';
                  }

                  if (isSubmitted) {
                    if (idx === currentQ.correctAnswerIndex) {
                      btnStyle = 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold';
                    } else if (selectedOption === idx) {
                      btnStyle = 'bg-rose-50 border-rose-300 text-rose-900 font-bold';
                    } else {
                      btnStyle = 'bg-gray-50 border-gray-200 text-gray-400 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      id={`quiz-option-${idx}`}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isSubmitted}
                      className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-[#EFEEE8] border border-[#1A1A1A]/20 flex items-center justify-center text-xs font-bold text-[#1A1A1A]">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </span>

                      {isSubmitted && idx === currentQ.correctAnswerIndex && (
                        <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" />
                      )}
                      {isSubmitted && selectedOption === idx && idx !== currentQ.correctAnswerIndex && (
                        <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box on submit */}
              {isSubmitted && (
                <div className="p-5 rounded-2xl bg-[#EFEEE8] border border-[#1A1A1A]/10 space-y-1.5 animate-fadeIn">
                  <span className="text-[10px] font-bold text-[#A59F8E] uppercase tracking-wider flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-[#1A1A1A]" /> Explanation & Context:
                  </span>
                  <p className="text-[#1A1A1A] text-xs sm:text-sm leading-relaxed">{currentQ.explanation}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#1A1A1A]/10 flex justify-end">
                {!isSubmitted ? (
                  <button
                    id="submit-answer-btn"
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="px-6 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#1A1A1A]/80 text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
                  >
                    Submit Response
                  </button>
                ) : (
                  <button
                    id="next-question-btn"
                    onClick={handleNextQuestion}
                    className="px-6 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#1A1A1A]/80 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
                  >
                    <span>{currentQuestionIndex < activeQuizQuestions.length - 1 ? 'Next Question' : 'View Final Dossier'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Quiz Completed Screen */
            <div className="bg-white border border-[#1A1A1A]/10 rounded-3xl p-8 shadow-xl text-center space-y-6 animate-fadeIn">
              <div className="w-20 h-20 bg-[#EFEEE8] border border-[#1A1A1A]/20 rounded-full flex items-center justify-center mx-auto text-[#1A1A1A]">
                <Trophy className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-4xl font-bold text-[#1A1A1A]">Examination Concluded</h3>
                <p className="text-[#1A1A1A]/80 text-sm">
                  Final Score: <strong className="text-[#1A1A1A] font-bold text-lg">{score}</strong> /{' '}
                  <strong>{activeQuizQuestions.length}</strong>
                </p>
              </div>

              {/* Badge Unlock Card */}
              <div className="p-6 rounded-2xl bg-[#EFEEE8] border border-[#1A1A1A]/10 max-w-md mx-auto space-y-2">
                <span className="text-[10px] font-bold text-[#A59F8E] uppercase tracking-widest flex items-center justify-center gap-1">
                  <Award className="w-4 h-4 text-[#1A1A1A]" /> Designation Earned
                </span>
                <h4 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  {score === activeQuizQuestions.length
                    ? 'Feline Grand Master'
                    : score >= activeQuizQuestions.length * 0.7
                    ? 'Cat Scholar'
                    : 'Cat Enthusiast'}
                </h4>
                <p className="text-xs text-[#1A1A1A]/70">
                  {score === activeQuizQuestions.length
                    ? 'Exemplary result! You possess master-level feline knowledge.'
                    : 'Solid performance. Consult the breed encyclopedia to perfect your score.'}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-4">
                <button
                  id="restart-quiz-btn"
                  onClick={handleRestartQuiz}
                  className="px-6 py-3 rounded-xl bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1A1A1A]/80 transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Re-take Examination
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: LIFESTYLE BREED MATCHMAKER */}
      {quizMode === 'matchmaker' && (
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="bg-white border border-[#1A1A1A]/10 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3 border-b border-[#1A1A1A]/10 pb-4">
              <HeartHandshake className="w-6 h-6 text-[#1A1A1A]" />
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Lifestyle Compatibility Assessment</h3>
                <p className="text-xs text-[#A59F8E] uppercase tracking-wider font-bold">Answer 6 domestic lifestyle questions</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Question 1: Living Space */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#A59F8E] mb-2">1. Living Environment</label>
                <select
                  value={matchmakerInput.livingSpace}
                  onChange={(e) => setMatchmakerInput({ ...matchmakerInput, livingSpace: e.target.value as any })}
                  className="w-full bg-[#EFEEE8] border border-[#1A1A1A]/15 rounded-xl px-4 py-2.5 text-[#1A1A1A] text-xs font-semibold focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="apartment">Cozy Apartment</option>
                  <option value="house">Standard House</option>
                  <option value="house_yard">Spacious House with Secure Yard</option>
                </select>
              </div>

              {/* Question 2: Desired Cat Activity */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#A59F8E] mb-2">2. Energy & Activity Level</label>
                <select
                  value={matchmakerInput.activityLevel}
                  onChange={(e) => setMatchmakerInput({ ...matchmakerInput, activityLevel: e.target.value as any })}
                  className="w-full bg-[#EFEEE8] border border-[#1A1A1A]/15 rounded-xl px-4 py-2.5 text-[#1A1A1A] text-xs font-semibold focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="relaxed">Calm Lap Cat</option>
                  <option value="moderate">Balanced Playful & Relaxed</option>
                  <option value="high">High Energy Explorer</option>
                </select>
              </div>

              {/* Question 3: Grooming Commitment */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#A59F8E] mb-2">3. Grooming Time Commitment</label>
                <select
                  value={matchmakerInput.groomingTime}
                  onChange={(e) => setMatchmakerInput({ ...matchmakerInput, groomingTime: e.target.value as any })}
                  className="w-full bg-[#EFEEE8] border border-[#1A1A1A]/15 rounded-xl px-4 py-2.5 text-[#1A1A1A] text-xs font-semibold focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="minimal">Minimal (Low coat maintenance)</option>
                  <option value="weekly">Weekly brushing (1-2 times)</option>
                  <option value="daily">Daily combing</option>
                </select>
              </div>

              {/* Question 4: Vocal Tolerance */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#A59F8E] mb-2">4. Vocalization Preference</label>
                <select
                  value={matchmakerInput.noiseTolerance}
                  onChange={(e) => setMatchmakerInput({ ...matchmakerInput, noiseTolerance: e.target.value as any })}
                  className="w-full bg-[#EFEEE8] border border-[#1A1A1A]/15 rounded-xl px-4 py-2.5 text-[#1A1A1A] text-xs font-semibold focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="quiet">Quiet & Soft</option>
                  <option value="moderate">Moderate occasional vocalizing</option>
                  <option value="chatty_ok">Highly Vocal & Expressive</option>
                </select>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="flex flex-wrap gap-4 pt-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={matchmakerInput.hasChildrenOrPets}
                  onChange={(e) => setMatchmakerInput({ ...matchmakerInput, hasChildrenOrPets: e.target.checked })}
                  className="w-4 h-4 rounded text-[#1A1A1A] focus:ring-[#1A1A1A]"
                />
                <span>Household has children or other pets</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={matchmakerInput.hypoallergenicNeeded}
                  onChange={(e) => setMatchmakerInput({ ...matchmakerInput, hypoallergenicNeeded: e.target.checked })}
                  className="w-4 h-4 rounded text-[#1A1A1A] focus:ring-[#1A1A1A]"
                />
                <span>Require Hypoallergenic Breed</span>
              </label>
            </div>

            <button
              id="run-matchmaker-btn"
              onClick={handleRunMatchmaker}
              disabled={isCalculatingMatch}
              className="w-full py-3.5 rounded-xl bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/80 font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
            >
              {isCalculatingMatch ? (
                <span>Evaluating Breed Genetics...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Personalized Breed Matches</span>
                </>
              )}
            </button>
          </div>

          {/* Matchmaker Result Report */}
          {matchmakerResult && (
            <div className="bg-[#EFEEE8] border border-[#1A1A1A]/20 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4 animate-fadeIn">
              <h4 className="font-serif text-2xl font-bold text-[#1A1A1A] flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#1A1A1A]" /> Feline Matchmaker Report
              </h4>
              <div className="prose max-w-none text-[#1A1A1A] text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                {matchmakerResult}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: AI CUSTOM QUIZ GENERATOR */}
      {quizMode === 'ai_quiz' && (
        <div className="max-w-2xl mx-auto space-y-6 bg-white border border-[#1A1A1A]/10 rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="space-y-2 text-center">
            <Sparkles className="w-8 h-8 text-[#1A1A1A] mx-auto" />
            <h3 className="font-serif text-3xl font-bold text-[#1A1A1A]">AI Dynamic Quiz Generator</h3>
            <p className="text-[#1A1A1A]/80 text-xs sm:text-sm max-w-lg mx-auto">
              Specify any feline theme (e.g. "Cat Body Language", "Feline History", "Mythology") and Gemini AI will curate a dedicated examination.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase font-bold text-[#A59F8E] mb-1.5">Selected Quiz Topic</label>
              <input
                type="text"
                id="ai-quiz-topic-input"
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                placeholder="e.g. Cat Body Language & Signals"
                className="w-full bg-[#EFEEE8] border border-[#1A1A1A]/15 rounded-xl px-4 py-3 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <button
              id="generate-ai-quiz-btn"
              onClick={handleGenerateAiQuiz}
              disabled={isLoadingAiQuiz || !customTopic}
              className="w-full py-3.5 rounded-xl bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/80 font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
            >
              {isLoadingAiQuiz ? (
                <span>Generating Questions via Gemini...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Construct Custom Examination</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
