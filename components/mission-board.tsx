"use client";

import type React from "react";

import { useState, useRef } from "react";
import {
  Target,
  Check,
  Monitor,
  FileText,
  Cloud,
  Shield,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface Mission {
  id: string;
  title: string;
  description: string;
  objective: string;
  difficulty: "facile" | "moyen" | "difficile";
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  steps: string[];
}

const missions: Mission[] = [
  {
    id: "linux-discovery",
    title: "Découvrir Linux",
    description: "Découvrez un OS libre qui redonne vie à vos vieux PC.",
    objective: "Comprendre les bases de Linux et ses avantages",
    difficulty: "facile",
    icon: Monitor,
    category: "Système",
    steps: [
      "Linux est gratuit et open source",
      "Il peut fonctionner sur des ordinateurs anciens",
      "Des milliers de logiciels gratuits disponibles",
      "Plus sécurisé que les alternatives propriétaires",
    ],
  },
  {
    id: "libre-office",
    title: "Adopter LibreOffice",
    description:
      "Remplacez Microsoft Office par une suite bureautique libre et gratuite.",
    objective: "Maîtriser les alternatives à Word, Excel et PowerPoint",
    difficulty: "facile",
    icon: FileText,
    category: "Bureautique",
    steps: [
      "LibreOffice Writer remplace Word",
      "LibreOffice Calc remplace Excel",
      "LibreOffice Impress remplace PowerPoint",
      "Compatible avec les formats Microsoft",
    ],
  },
  {
    id: "cloud-souverain",
    title: "Cloud Souverain",
    description: "Découvrez les alternatives de stockage hébergées en Europe.",
    objective: "Protéger les données avec des solutions respectueuses du RGPD",
    difficulty: "moyen",
    icon: Cloud,
    category: "Données",
    steps: [
      "Nextcloud : votre propre cloud privé",
      "Hébergement en France/Europe",
      "Contrôle total sur vos données",
      "Respect du RGPD garanti",
    ],
  },
  {
    id: "securite-libre",
    title: "Sécurité Open Source",
    description: "Protégez-vous avec des outils de sécurité libres et audités.",
    objective: "Implémenter une stratégie de sécurité basée sur l'open source",
    difficulty: "difficile",
    icon: Shield,
    category: "Sécurité",
    steps: [
      "Firefox : navigateur respectueux de la vie privée",
      "Bitwarden : gestionnaire de mots de passe",
      "ProtonMail : emails chiffrés",
      "Signal : messagerie sécurisée",
    ],
  },
];

interface MissionBoardProps {
  onMissionComplete: (missionId: string) => void;
  completedMissions: string[];
}

export function MissionBoard({
  onMissionComplete,
  completedMissions,
}: MissionBoardProps) {
  const [selectedMission, setSelectedMission] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [phase, setPhase] = useState<
    "grid" | "fading" | "expanding" | "expanded"
  >("grid");
  const [contentFaded, setContentFaded] = useState(false);
  const [expandedStyle, setExpandedStyle] = useState<React.CSSProperties>({});
  const originalCardRect = useRef<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);

  const selected = missions.find((m) => m.id === selectedMission);
  const progress = (completedMissions.length / missions.length) * 100;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "facile":
        return "text-primary bg-primary/10";
      case "moyen":
        return "text-accent bg-accent/10";
      case "difficile":
        return "text-destructive bg-destructive/10";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  const handleCompleteMission = () => {
    if (!selected) return;
    const missionId = selected.id;
    setContentFaded(true);

    setTimeout(() => {
      if (originalCardRect.current) {
        setPhase("expanding");
        setExpandedStyle({
          position: "absolute",
          top: originalCardRect.current.top,
          left: originalCardRect.current.left,
          width: originalCardRect.current.width,
          height: originalCardRect.current.height,
        });
      }

      setTimeout(() => {
        setPhase("fading");
      }, 500);

      setTimeout(() => {
        setPhase("grid");
        setSelectedMission(null);
        setExpandedStyle({});
        setContentFaded(false);
        originalCardRect.current = null;
        setCurrentStep(0);
        if (!completedMissions.includes(missionId)) {
          onMissionComplete(missionId);
        }
      }, 900);
    }, 300);
  };

  const handleNextStep = () => {
    if (selected && currentStep < selected.steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleCardClick = (id: string) => {
    const cardEl = cardRefs.current[id];
    const containerEl = containerRef.current;

    if (!cardEl || !containerEl) return;

    const cardRect = cardEl.getBoundingClientRect();
    const containerRect = containerEl.getBoundingClientRect();

    const top = cardRect.top - containerRect.top;
    const left = cardRect.left - containerRect.left;

    originalCardRect.current = {
      top,
      left,
      width: cardRect.width,
      height: cardRect.height,
    };

    setExpandedStyle({
      position: "absolute",
      top,
      left,
      width: cardRect.width,
      height: cardRect.height,
    });

    setSelectedMission(id);
    setCurrentStep(0);
    setPhase("fading");
    setContentFaded(true);

    setTimeout(() => {
      setPhase("expanding");
      const targetHeight = Math.min(
        520,
        Math.max(360, Math.floor(containerRect.height * 0.6))
      );
      setExpandedStyle({
        position: "absolute",
        top: 0,
        left: 0,
        width: containerRect.width,
        height: targetHeight,
      });
    }, 500);

    setTimeout(() => {
      setPhase("expanded");
      setContentFaded(false);
    }, 1000);
  };

  const handleBack = () => {
    setContentFaded(true);

    setTimeout(() => {
      if (originalCardRect.current) {
        setPhase("expanding");
        setExpandedStyle({
          position: "absolute",
          top: originalCardRect.current.top,
          left: originalCardRect.current.left,
          width: originalCardRect.current.width,
          height: originalCardRect.current.height,
        });
      }

      setTimeout(() => {
        setPhase("fading");
      }, 500);

      setTimeout(() => {
        setPhase("grid");
        setSelectedMission(null);
        setExpandedStyle({});
        setContentFaded(false);
        originalCardRect.current = null;
        setCurrentStep(0);
      }, 900);
    }, 300);
  };

  return (
    <div className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Target className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              Missions de Résistance
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            <span className="text-foreground">Vos </span>
            <span className="text-primary">Objectifs</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Accomplissez des missions pour gagner des points et libérer votre
            école
          </p>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progression globale</span>
              <span className="font-mono font-bold text-primary">
                {completedMissions.length}/{missions.length}
              </span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </div>

        {/* Mission Grid */}
        <div
          ref={containerRef}
          className="relative"
          style={{ minHeight: "500px" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {missions.map((mission) => {
              const isCompleted = completedMissions.includes(mission.id);
              const isSelected = selectedMission === mission.id;
              const isOther = selectedMission !== null && !isSelected;
              return (
                <div
                  key={mission.id}
                  ref={(el) => {
                    cardRefs.current[mission.id] = el;
                  }}
                  className="transition-opacity duration-500 ease-out"
                  style={{
                    opacity: isOther ? 0 : 1,
                    visibility:
                      isSelected && phase !== "grid" ? "hidden" : "visible",
                    pointerEvents: phase !== "grid" ? "none" : "auto",
                  }}
                >
                  <Card
                    className={cn(
                      "cursor-pointer transition-all duration-300 card-glow border-2",
                      isCompleted
                        ? "border-primary/50 bg-primary/5"
                        : "border-border hover:border-primary/50 bg-card"
                    )}
                    onClick={() =>
                      !isCompleted &&
                      phase === "grid" &&
                      handleCardClick(mission.id)
                    }
                  >
                    <CardContent className="p-6">
                      <div
                        className="transition-opacity duration-300"
                        style={{ opacity: isSelected && contentFaded ? 0 : 1 }}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div
                              className={cn(
                                "p-3 rounded-lg",
                                isCompleted ? "bg-primary/20" : "bg-secondary"
                              )}
                            >
                              {isCompleted ? (
                                <Check className="h-6 w-6 text-primary" />
                              ) : (
                                <mission.icon className="h-6 w-6 text-muted-foreground" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-lg">
                                  {mission.title}
                                </h3>
                                <span
                                  className={cn(
                                    "text-xs px-2 py-0.5 rounded-full font-medium",
                                    getDifficultyColor(mission.difficulty)
                                  )}
                                >
                                  {mission.difficulty}
                                </span>
                              </div>
                              <p className="text-muted-foreground text-sm">
                                {mission.description}
                              </p>
                            </div>
                          </div>
                          {!isCompleted && (
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>

                        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {mission.category}
                          </span>
                          <span className="text-sm font-mono font-bold text-primary">
                            +100 pts
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          {selectedMission !== null && selected && phase !== "grid" && (
            <div
              className="bg-card border border-primary/30 rounded-xl overflow-hidden"
              style={{
                ...expandedStyle,
                transition: "all 500ms cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              onWheelCapture={(e) => {
                e.stopPropagation();
              }}
              onTouchMoveCapture={(e) => {
                e.stopPropagation();
              }}
            >
              <div
                className="p-5 h-full flex flex-col transition-opacity duration-300 overflow-hidden"
                style={{
                  opacity: phase === "expanded" && !contentFaded ? 1 : 0,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <selected.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">
                        {selected.title}
                      </CardTitle>
                      <p className="text-muted-foreground text-sm mt-1 leading-snug">
                        {selected.objective}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={handleBack}>
                    Retour
                  </Button>
                </div>

                {/* Steps */}
                <div
                  className="space-y-3 mb-6 flex-1 overflow-y-auto pr-2 custom-scroll overscroll-contain touch-pan-y"
                  data-lenis-prevent
                  data-lenis-prevent-wheel
                  data-lenis-prevent-touch
                  onWheel={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.scrollTop += e.deltaY;
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onWheelCapture={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.scrollTop += e.deltaY;
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onTouchMove={(e) => {
                    e.stopPropagation();
                  }}
                  onTouchMoveCapture={(e) => {
                    e.stopPropagation();
                  }}
                >
                  {selected.steps.map((step, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex items-start gap-3 p-3 rounded-lg transition-all",
                        index <= currentStep
                          ? "bg-primary/10 border border-primary/30"
                          : "bg-secondary/50 border border-border opacity-50"
                      )}
                    >
                      <div
                        className={cn(
                          "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs",
                          index <= currentStep
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {index <= currentStep ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <p
                        className={cn(
                          "pt-0.5 text-sm",
                          index <= currentStep
                            ? "text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  {currentStep < selected.steps.length - 1 ? (
                    <Button onClick={handleNextStep} className="flex-1">
                      Étape suivante
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleCompleteMission}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Mission Accomplie ! (+100 pts)
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
