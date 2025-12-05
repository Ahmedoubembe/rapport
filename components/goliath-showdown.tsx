"use client";

import type React from "react";
import { useRef, useState } from "react";
import {
  Building2,
  AlertTriangle,
  DollarSign,
  Lock,
  Globe,
  Trash2,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const problems = [
  {
    id: "obsolescence",
    icon: Trash2,
    title: "Obsolescence Programmée",
    shortDesc: "Matériel rendu inutilisable par les mises à jour logicielles",
    fullDesc:
      "Windows 10 fin de support en 2025, forçant l'achat de nouveaux ordinateurs alors qu'ils fonctionnent encore parfaitement. Des millions de PC jetés à la poubelle pour une simple contrainte logicielle.",
    stat: "30M",
    statLabel: "de PC jetés par an en Europe",
    color: "text-destructive",
  },
  {
    id: "licences",
    icon: DollarSign,
    title: "Licences Coûteuses",
    shortDesc: "Budgets engloutis dans des abonnements propriétaires",
    fullDesc:
      "Microsoft 365, Adobe Creative Cloud, et d'autres outils imposent des abonnements récurrents qui drainent les budgets des établissements scolaires. Des alternatives gratuites et open source existent pourtant.",
    stat: "500€",
    statLabel: "par poste et par an en moyenne",
    color: "text-accent",
  },
  {
    id: "donnees",
    icon: Globe,
    title: "Données Hors UE",
    shortDesc: "Informations sensibles stockées à l'étranger",
    fullDesc:
      "Les données des élèves et enseignants sont hébergées sur des serveurs américains, soumis au Cloud Act. Aucune garantie de respect du RGPD ni de la souveraineté numérique européenne.",
    stat: "87%",
    statLabel: "des données scolaires hors UE",
    color: "text-destructive",
  },
  {
    id: "dependance",
    icon: Lock,
    title: "Écosystèmes Fermés",
    shortDesc: "Enfermement dans des technologies propriétaires",
    fullDesc:
      "Une fois entré dans l'écosystème d'un géant (Google, Microsoft, Apple), il devient quasi impossible d'en sortir. Les formats propriétaires créent une dépendance totale.",
    stat: "95%",
    statLabel: "des écoles dépendantes de Big Tech",
    color: "text-accent",
  },
];

export function GoliathShowdown() {
  const [selectedProblem, setSelectedProblem] = useState<string | null>(null);
  const [hoveredProblem, setHoveredProblem] = useState<string | null>(null);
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

  const selected = problems.find((p) => p.id === selectedProblem);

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

    setSelectedProblem(id);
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
        setSelectedProblem(null);
        setExpandedStyle({});
        setContentFaded(false);
        originalCardRect.current = null;
      }, 900);
    }, 300);
  };

  return (
    <div className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-destructive/10 border border-destructive/30 rounded-full px-4 py-2 mb-6">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            <span className="text-sm text-destructive font-medium">
              Connaître l{"'"}Ennemi
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            <span className="text-foreground">Face aux </span>
            <span className="text-destructive">Géants</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprenez les menaces qui pèsent sur l{"'"}autonomie numérique de
            nos écoles
          </p>
        </div>

        {/* Goliath Visual */}
        <div className="relative mb-12">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 md:w-64 md:h-64 bg-destructive/10 rounded-full blur-3xl" />
          </div>
          <div className="relative flex justify-center">
            <div className="bg-card border-2 border-destructive/50 rounded-full p-8 md:p-12">
              <Building2 className="h-16 w-16 md:h-24 md:w-24 text-destructive" />
            </div>
          </div>
        </div>

        {/* Problem Cards */}
        <div
          ref={containerRef}
          className="relative mb-8"
          style={{ minHeight: "500px" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {problems.map((problem) => {
              const isSelected = selectedProblem === problem.id;
              const isOther = selectedProblem !== null && !isSelected;
              return (
                <div
                  key={problem.id}
                  ref={(el) => {
                    cardRefs.current[problem.id] = el;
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
                      selectedProblem === problem.id
                        ? "border-destructive bg-destructive/5"
                        : "border-border hover:border-destructive/50 bg-card"
                    )}
                    onClick={() =>
                      phase === "grid" && handleCardClick(problem.id)
                    }
                    onMouseEnter={() => setHoveredProblem(problem.id)}
                    onMouseLeave={() => setHoveredProblem(null)}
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
                                "p-3 rounded-lg transition-colors",
                                selectedProblem === problem.id ||
                                  hoveredProblem === problem.id
                                  ? "bg-destructive/20"
                                  : "bg-secondary"
                              )}
                            >
                              <problem.icon
                                className={cn("h-6 w-6", problem.color)}
                              />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg mb-1">
                                {problem.title}
                              </h3>
                              <p className="text-muted-foreground text-sm">
                                {problem.shortDesc}
                              </p>
                            </div>
                          </div>
                          <ChevronRight
                            className={cn(
                              "h-5 w-5 text-muted-foreground transition-transform",
                              selectedProblem === problem.id && "rotate-90"
                            )}
                          />
                        </div>

                        {/* Stats */}
                        <div className="mt-4 pt-4 border-t border-border flex items-baseline gap-2">
                          <span
                            className={cn(
                              "text-2xl font-bold font-mono",
                              problem.color
                            )}
                          >
                            {problem.stat}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {problem.statLabel}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          {selectedProblem !== null && selected && phase !== "grid" && (
            <div
              className="bg-card border border-destructive/30 rounded-xl p-6 md:p-8 relative"
              style={{
                ...expandedStyle,
                transition: "all 500ms cubic-bezier(0.4, 0, 0.2, 1)",
                overflow:
                  phase === "expanded" && !contentFaded ? "auto" : "hidden",
              }}
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4"
                onClick={handleBack}
                style={{
                  opacity: phase === "expanded" && !contentFaded ? 1 : 0,
                  transition: "opacity 300ms",
                }}
              >
                <X className="h-4 w-4" />
              </Button>
              <div
                className="transition-opacity duration-300"
                style={{
                  opacity: phase === "expanded" && !contentFaded ? 1 : 0,
                }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-4 bg-destructive/20 rounded-lg">
                    <selected.icon className="h-8 w-8 text-destructive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{selected.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {selected.fullDesc}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Impacts</h4>
                    <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                      <li>Coûts cachés et budgets compressés à long terme</li>
                      <li>Perte d'autonomie et dépendance aux fournisseurs</li>
                      <li>
                        Risques accrus pour la confidentialité des données
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Pistes d'action</h4>
                    <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                      <li>Évaluer des alternatives libres et européennes</li>
                      <li>Plan de migration progressif et réversible</li>
                      <li>Former les équipes et sensibiliser les élèves</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
