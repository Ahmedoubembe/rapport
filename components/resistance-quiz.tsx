"use client";

import { useEffect, useState } from "react";
import {
  Brain,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question:
      "Pourquoi Windows 10 pose-t-il un problème pour les écoles en 2025 ?",
    options: [
      "Il est trop cher",
      "La fin du support force le renouvellement du matériel",
      "Il n'a pas assez de fonctionnalités",
      "Il est incompatible avec Internet",
    ],
    correctAnswer: 1,
    explanation:
      "La fin du support de Windows 10 en 2025 rend de nombreux ordinateurs encore fonctionnels obsolètes, forçant leur remplacement pour des raisons de sécurité.",
  },
  {
    id: 2,
    question: "Que signifie NIRD ?",
    options: [
      "Nouveau Internet Responsable Digital",
      "Numérique Inclusif, Responsable et Durable",
      "Navigation Internet Réseaux Distribués",
      "Nouvelle Infrastructure Réseau Décentralisée",
    ],
    correctAnswer: 1,
    explanation:
      "NIRD signifie Numérique Inclusif, Responsable et Durable, une approche qui promeut l'autonomie technologique et le respect de l'environnement.",
  },
  {
    id: 3,
    question:
      "Quel système d'exploitation peut redonner vie à un vieil ordinateur ?",
    options: ["Windows 11", "macOS", "Linux", "Chrome OS"],
    correctAnswer: 2,
    explanation:
      "Linux est léger et peut fonctionner efficacement sur du matériel ancien, prolongeant ainsi la durée de vie des équipements.",
  },
  {
    id: 4,
    question: "Quelle alternative libre peut remplacer Microsoft Office ?",
    options: ["Google Docs", "Apple iWork", "LibreOffice", "Notion"],
    correctAnswer: 2,
    explanation:
      "LibreOffice est une suite bureautique complète, gratuite et open source qui peut ouvrir et enregistrer des fichiers au format Microsoft Office.",
  },
  {
    id: 5,
    question: "Pourquoi héberger les données en Europe est-il important ?",
    options: [
      "Pour avoir un meilleur débit Internet",
      "Pour respecter le RGPD et la souveraineté numérique",
      "Pour payer moins de taxes",
      "Pour avoir un support client en français",
    ],
    correctAnswer: 1,
    explanation:
      "Les données hébergées en Europe sont protégées par le RGPD et échappent aux lois extraterritoriales comme le Cloud Act américain.",
  },
];

interface ResistanceQuizProps {
  onQuizComplete: () => void;
}

const QUIZ_STATE_KEY = "resistance_quiz_state";

export function ResistanceQuiz({ onQuizComplete }: ResistanceQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(QUIZ_STATE_KEY);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored) as {
        currentQuestion?: number;
        selectedAnswer?: number | null;
        showExplanation?: boolean;
        correctAnswers?: number;
        quizComplete?: boolean;
        hasCompletedQuiz?: boolean;
      };

      if (typeof parsed.currentQuestion === "number") {
        setCurrentQuestion(
          parsed.currentQuestion >= 0 &&
            parsed.currentQuestion < questions.length
            ? parsed.currentQuestion
            : 0
        );
      }
      if (
        parsed.selectedAnswer === null ||
        typeof parsed.selectedAnswer === "number"
      ) {
        setSelectedAnswer(parsed.selectedAnswer ?? null);
      }
      if (typeof parsed.showExplanation === "boolean") {
        setShowExplanation(parsed.showExplanation);
      }
      if (typeof parsed.correctAnswers === "number") {
        setCorrectAnswers(parsed.correctAnswers);
      }
      if (typeof parsed.quizComplete === "boolean") {
        setQuizComplete(parsed.quizComplete);
      }
      if (typeof parsed.hasCompletedQuiz === "boolean") {
        setHasCompletedQuiz(parsed.hasCompletedQuiz);
      }
    } catch {
      // Ignore invalid stored state
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const state = {
      currentQuestion,
      selectedAnswer,
      showExplanation,
      correctAnswers,
      quizComplete,
      hasCompletedQuiz,
    };
    window.localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(state));
  }, [
    currentQuestion,
    selectedAnswer,
    showExplanation,
    correctAnswers,
    quizComplete,
    hasCompletedQuiz,
  ]);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const H11 = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    if (answerIndex === question.correctAnswer) {
      setCorrectAnswers((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
      if (!hasCompletedQuiz && correctAnswers >= 3) {
        setHasCompletedQuiz(true);
        onQuizComplete();
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCorrectAnswers(0);
    setQuizComplete(false);
  };

  return (
    <div className="py-20 lg:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Brain className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              Test de Résistance
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            <span className="text-foreground">Êtes-vous un </span>
            <span className="text-primary">Résistant</span>
            <span className="text-foreground"> ?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Testez vos connaissances sur le numérique responsable
          </p>
        </div>

        {!quizComplete ? (
          <Card className="border-2 border-primary/30">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">
                  Question {currentQuestion + 1} sur {questions.length}
                </span>
                <span className="text-sm font-mono text-primary">
                  {correctAnswers} bonnes réponses
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardHeader>
            <CardContent className="p-6">
              <CardTitle className="text-xl mb-6">
                {question.question}
              </CardTitle>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === question.correctAnswer;
                  const showResult = showExplanation;

                  return (
                    <button
                      key={index}
                      onClick={() => H11(index)}
                      disabled={selectedAnswer !== null}
                      className={cn(
                        "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer",
                        !showResult &&
                        "hover:border-primary/50 hover:bg-primary/5",
                        !showResult &&
                        isSelected &&
                        "border-primary bg-primary/10",
                        showResult &&
                        isCorrect &&
                        "border-primary bg-primary/20",
                        showResult &&
                        isSelected &&
                        !isCorrect &&
                        "border-destructive bg-destructive/20",
                        !showResult && !isSelected && "border-border bg-card"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2",
                            showResult &&
                            isCorrect &&
                            "bg-primary border-primary text-primary-foreground",
                            showResult &&
                            isSelected &&
                            !isCorrect &&
                            "bg-destructive border-destructive text-destructive-foreground",
                            !showResult &&
                            "border-border bg-secondary text-muted-foreground"
                          )}
                        >
                          {showResult && isCorrect ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : showResult && isSelected && !isCorrect ? (
                            <XCircle className="h-5 w-5" />
                          ) : (
                            String.fromCharCode(65 + index)
                          )}
                        </div>
                        <span
                          className={cn(
                            showResult &&
                            isCorrect &&
                            "text-primary font-medium",
                            showResult &&
                            isSelected &&
                            !isCorrect &&
                            "text-destructive"
                          )}
                        >
                          {option}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {showExplanation && (
                <div
                  className={cn(
                    "p-4 rounded-lg mb-6",
                    selectedAnswer === question.correctAnswer
                      ? "bg-primary/10 border border-primary/30"
                      : "bg-accent/10 border border-accent/30"
                  )}
                >
                  <p className="text-sm">{question.explanation}</p>
                </div>
              )}

              {/* Next Button */}
              {showExplanation && (
                <Button onClick={handleNext} className="w-full">
                  {currentQuestion < questions.length - 1 ? (
                    <>
                      Question suivante
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    "Voir les résultats"
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          /* Results */
          <Card className="border-2 border-primary/30 text-center">
            <CardContent className="p-8">
              <div className="mb-6">
                <div
                  className={cn(
                    "w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4",
                    correctAnswers >= 4
                      ? "bg-primary/20"
                      : correctAnswers >= 3
                        ? "bg-accent/20"
                        : "bg-destructive/20"
                  )}
                >
                  <Trophy
                    className={cn(
                      "h-12 w-12",
                      correctAnswers >= 4
                        ? "text-primary"
                        : correctAnswers >= 3
                          ? "text-accent"
                          : "text-destructive"
                    )}
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  {correctAnswers >= 4
                    ? "Félicitations, Résistant !"
                    : correctAnswers >= 3
                      ? "Bon travail !"
                      : "Continuez à apprendre !"}
                </h3>
                <p className="text-muted-foreground">
                  Vous avez obtenu{" "}
                  <span className="font-bold text-primary">
                    {correctAnswers}
                  </span>{" "}
                  bonnes réponses sur {questions.length}
                </p>
              </div>

              {correctAnswers >= 3 && hasCompletedQuiz && (
                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-6">
                  <p className="text-primary font-medium">
                    🎉 +200 points de résistance !
                  </p>
                </div>
              )}

              <Button
                onClick={handleRestart}
                variant="outline"
                className="w-full bg-transparent"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Recommencer le quiz
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
