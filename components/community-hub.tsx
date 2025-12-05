"use client";

import { Users, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const initiatives = [
  {
    name: "April",
    description:
      "Association de promotion et défense du logiciel libre en France",
    link: "https://april.org",
    type: "Association",
  },
  {
    name: "Framasoft",
    description: "Réseau d'éducation populaire dédié aux logiciels libres",
    link: "https://framasoft.org",
    type: "Éducation",
  },
  {
    name: "AFUL",
    description: "Association Francophone des Utilisateurs de Logiciels Libres",
    link: "https://aful.org",
    type: "Communauté",
  },
  {
    name: "Linux-Fr",
    description: "Site d'actualités et d'entraide sur Linux et le libre",
    link: "https://linuxfr.org",
    type: "Média",
  },
];

export function CommunityHub() {
  return (
    <div className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              La Communauté
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            <span className="text-foreground">Rejoignez le </span>
            <span className="text-primary">Mouvement</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ensemble, nous construisons un avenir numérique plus libre et plus
            durable
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Initiatives Section */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Initiatives en France
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {initiatives.map((initiative) => (
                <Card
                  key={initiative.name}
                  className="border-border hover:border-primary/50 transition-colors"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold">{initiative.name}</h4>
                          <span className="text-xs bg-secondary px-2 py-0.5 rounded-full text-muted-foreground">
                            {initiative.type}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {initiative.description}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" asChild>
                        <a
                          href={initiative.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
