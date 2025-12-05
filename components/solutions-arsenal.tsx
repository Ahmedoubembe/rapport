"use client";

import type React from "react";

import { useState } from "react";
import {
  Wrench,
  ExternalLink,
  Monitor,
  FileText,
  Mail,
  Cloud,
  Shield,
  ImageIcon,
  Video,
  Code,
  MessageSquare,
  Palette,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Solution {
  id: string;
  name: string;
  replaces: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  link: string;
  features: string[];
}

const solutions: Solution[] = [
  {
    id: "linux-mint",
    name: "Linux Mint",
    replaces: "Windows",
    description:
      "Système d'exploitation complet, stable et facile d'utilisation pour tous les âges.",
    icon: Monitor,
    category: "Système",
    link: "https://linuxmint.com",
    features: ["Gratuit", "Sécurisé", "Léger", "Compatible vieux PC"],
  },
  {
    id: "libreoffice",
    name: "LibreOffice",
    replaces: "Microsoft Office",
    description:
      "Suite bureautique complète avec traitement de texte, tableur et présentation.",
    icon: FileText,
    category: "Bureautique",
    link: "https://libreoffice.org",
    features: ["Gratuit", "Compatible .docx", "Multiplateforme"],
  },
  {
    id: "thunderbird",
    name: "Thunderbird",
    replaces: "Outlook",
    description:
      "Client email puissant avec calendrier intégré et protection de la vie privée.",
    icon: Mail,
    category: "Communication",
    link: "https://thunderbird.net",
    features: ["Gratuit", "Calendrier", "RSS", "Chiffrement"],
  },
  {
    id: "nextcloud",
    name: "Nextcloud",
    replaces: "Google Drive / OneDrive",
    description:
      "Plateforme de cloud privé pour le stockage et la collaboration.",
    icon: Cloud,
    category: "Cloud",
    link: "https://nextcloud.com",
    features: ["Auto-hébergé", "RGPD", "Collaboratif"],
  },
  {
    id: "bitwarden",
    name: "Bitwarden",
    replaces: "Gestionnaires payants",
    description: "Gestionnaire de mots de passe sécurisé et open source.",
    icon: Shield,
    category: "Sécurité",
    link: "https://bitwarden.com",
    features: ["Gratuit", "Chiffré", "Multiplateforme"],
  },
  {
    id: "gimp",
    name: "GIMP",
    replaces: "Photoshop",
    description:
      "Éditeur d'images professionnel pour la retouche et la création graphique.",
    icon: ImageIcon,
    category: "Création",
    link: "https://gimp.org",
    features: ["Gratuit", "Professionnel", "Extensible"],
  },
  {
    id: "kdenlive",
    name: "Kdenlive",
    replaces: "Premiere Pro",
    description:
      "Logiciel de montage vidéo puissant pour créer des projets professionnels.",
    icon: Video,
    category: "Création",
    link: "https://kdenlive.org",
    features: ["Gratuit", "Multi-piste", "Effets avancés"],
  },
  {
    id: "vscode",
    name: "VS Code",
    replaces: "IDEs payants",
    description:
      "Éditeur de code gratuit et extensible pour tous les langages.",
    icon: Code,
    category: "Développement",
    link: "https://code.visualstudio.com",
    features: ["Gratuit", "Extensions", "Git intégré"],
  },
  {
    id: "element",
    name: "Element",
    replaces: "Teams / Slack",
    description:
      "Messagerie décentralisée et sécurisée pour la collaboration d'équipe.",
    icon: MessageSquare,
    category: "Communication",
    link: "https://element.io",
    features: ["Décentralisé", "Chiffré", "Fédéré"],
  },
  {
    id: "inkscape",
    name: "Inkscape",
    replaces: "Illustrator",
    description:
      "Éditeur de graphiques vectoriels pour le design et l'illustration.",
    icon: Palette,
    category: "Création",
    link: "https://inkscape.org",
    features: ["Gratuit", "SVG natif", "Professionnel"],
  },
];

const categories = [
  "Tous",
  "Système",
  "Bureautique",
  "Communication",
  "Cloud",
  "Sécurité",
  "Création",
  "Développement",
];

interface SolutionsArsenalProps {
  onSolutionExplored: () => void;
}

export function SolutionsArsenal({
  onSolutionExplored,
}: SolutionsArsenalProps) {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [exploredSolutions, setExploredSolutions] = useState<string[]>([]);

  const filteredSolutions =
    selectedCategory === "Tous"
      ? solutions
      : solutions.filter((s) => s.category === selectedCategory);

  const handleExplore = (solutionId: string) => {
    if (!exploredSolutions.includes(solutionId)) {
      setExploredSolutions((prev) => [...prev, solutionId]);
      onSolutionExplored();
    }
  };

  return (
    <div className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-2 mb-6">
            <Wrench className="h-4 w-4 text-accent" />
            <span className="text-sm text-accent font-medium">
              Arsenal de la Résistance
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            <span className="text-foreground">Vos </span>
            <span className="text-accent">Armes</span>
            <span className="text-foreground"> Libres</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez les alternatives open source pour chaque besoin
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full",
                selectedCategory === category &&
                  "bg-accent text-accent-foreground"
              )}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {filteredSolutions.map((solution) => {
            const isExplored = exploredSolutions.includes(solution.id);
            return (
              <Card
                key={solution.id}
                className={cn(
                  "transition-all duration-300 card-glow border-2",
                  isExplored
                    ? "border-accent/50 bg-accent/5"
                    : "border-border hover:border-accent/50 bg-card"
                )}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={cn(
                        "p-3 rounded-lg",
                        isExplored ? "bg-accent/20" : "bg-secondary"
                      )}
                    >
                      <solution.icon
                        className={cn(
                          "h-6 w-6",
                          isExplored ? "text-accent" : "text-muted-foreground"
                        )}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg">{solution.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {solution.category}
                        </Badge>
                      </div>
                      <p className="text-destructive text-xs mt-1">
                        Remplace {solution.replaces}
                      </p>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4">
                    {solution.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {solution.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Action */}
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full",
                      isExplored && "border-accent text-accent"
                    )}
                    onClick={() => {
                      handleExplore(solution.id);
                      window.open(solution.link, "_blank");
                    }}
                  >
                    {isExplored ? "Exploré (+25 pts)" : "Explorer"}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
