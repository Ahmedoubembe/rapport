import { Shield, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 md:pt-12 md:pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">
                <span className="text-primary">NIRD</span> Résistance
              </span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Pour un numérique inclusif, responsable et durable dans nos
              écoles.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Fait avec <Heart className="h-4 w-4 text-destructive inline" />{" "}
              pour La Nuit de l{"'"}Info 2025
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#problem"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Le Problème
                </a>
              </li>
              <li>
                <a
                  href="#missions"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Missions
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Arsenal
                </a>
              </li>
              <li>
                <a
                  href="#quiz"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Quiz
                </a>
              </li>
              <li>
                <a
                  href="#community"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Communauté
                </a>
              </li>
            </ul>
          </div>

          {/* Vision */}
          <div>
            <h4 className="font-bold mb-4">Notre Vision</h4>
            <p className="text-muted-foreground text-sm">
              Construisons ensemble un avenir numérique où la technologie sert l
              {"'"}humain et respecte la planète.
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 La Résistance Numérique • Licence MIT • Ressources libres de
            droits
          </p>
        </div>
      </div>
    </footer>
  );
}
