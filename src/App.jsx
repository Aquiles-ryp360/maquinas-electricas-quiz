import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import QuizCard from "./components/QuizCard";
import ResultScreen from "./components/ResultScreen";
import StartScreen from "./components/StartScreen";
import questions from "./data/questions.json";
import { prepareQuestions } from "./utils/shuffle";

const SECONDS_PER_QUESTION = 30;
const TOTAL_STUDY_SLIDES = 303;
const StudyGuide = lazy(() => import("./components/StudyGuide"));

export default function App() {
  const [screen, setScreen] = useState("start");
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [seconds, setSeconds] = useState(SECONDS_PER_QUESTION);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const currentQuestion = quizQuestions[currentIndex];
  const totalQuestions = questions.length;

  const startQuiz = useCallback(() => {
    setQuizQuestions(prepareQuestions(questions));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setSeconds(SECONDS_PER_QUESTION);
    setScore(0);
    setCorrectAnswers(0);
    setScreen("quiz");
  }, []);

  useEffect(() => {
    if (screen !== "quiz" || selectedAnswer !== null) return undefined;

    const interval = window.setInterval(() => {
      setSeconds((currentSeconds) => Math.max(0, currentSeconds - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [screen, currentIndex, selectedAnswer]);

  useEffect(() => {
    if (screen === "quiz" && seconds === 0 && selectedAnswer === null) {
      setSelectedAnswer(-1);
    }
  }, [screen, seconds, selectedAnswer]);

  const handleAnswer = useCallback((answerIndex) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    if (answerIndex === currentQuestion.answer) {
      const speedBonus = Math.round((seconds / SECONDS_PER_QUESTION) * 500);
      setScore((currentScore) => currentScore + 500 + speedBonus);
      setCorrectAnswers((currentCorrect) => currentCorrect + 1);
    }
  }, [currentQuestion, seconds, selectedAnswer]);

  const handleNext = useCallback(() => {
    if (currentIndex === quizQuestions.length - 1) {
      setScreen("result");
      return;
    }

    setCurrentIndex((index) => index + 1);
    setSelectedAnswer(null);
    setSeconds(SECONDS_PER_QUESTION);
  }, [currentIndex, quizQuestions.length]);

  useEffect(() => {
    if (screen !== "quiz") return undefined;

    const handleKeyDown = (event) => {
      if (selectedAnswer === null && ["1", "2", "3", "4"].includes(event.key)) {
        handleAnswer(Number(event.key) - 1);
      }
      if (selectedAnswer !== null && event.key === "Enter") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [screen, selectedAnswer, handleAnswer, handleNext]);

  const content = useMemo(() => {
    if (screen === "start") {
      return (
        <StartScreen
          onStart={startQuiz}
          onStudy={() => setScreen("study")}
          totalQuestions={totalQuestions}
          totalSlides={TOTAL_STUDY_SLIDES}
          secondsPerQuestion={SECONDS_PER_QUESTION}
        />
      );
    }

    if (screen === "study") {
      return (
        <Suspense fallback={<div className="guide-loading">Cargando guía de estudio...</div>}>
          <StudyGuide
            onBack={() => setScreen("start")}
            onStartQuiz={startQuiz}
          />
        </Suspense>
      );
    }

    if (screen === "result") {
      return (
        <ResultScreen
          score={score}
          correctAnswers={correctAnswers}
          totalQuestions={totalQuestions}
          onRestart={startQuiz}
          onStudy={() => setScreen("study")}
        />
      );
    }

    if (!currentQuestion) return null;

    return (
      <QuizCard
        question={currentQuestion}
        current={currentIndex + 1}
        total={quizQuestions.length}
        score={score}
        seconds={seconds}
        secondsPerQuestion={SECONDS_PER_QUESTION}
        selectedAnswer={selectedAnswer}
        onAnswer={handleAnswer}
        onNext={handleNext}
      />
    );
  }, [
    screen,
    startQuiz,
    totalQuestions,
    score,
    correctAnswers,
    currentQuestion,
    currentIndex,
    quizQuestions.length,
    seconds,
    selectedAnswer,
    handleAnswer,
    handleNext,
  ]);

  return <div className="app-shell">{content}</div>;
}
