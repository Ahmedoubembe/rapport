"use client";

import { useEffect, useState } from "react";
import { Shield, Sparkles, Users, Leaf, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  onJoinResistance: () => void;
}

function H12() {
  const handleClick = () => {
    document.getElementById("problem")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="absolute bottom-[-7rem] left-1/2 -translate-x-1/2 z-20">
      <button
        onClick={handleClick}
        className="group flex flex-col items-center gap-3 cursor-pointer"
        aria-label="Scroll down to learn more"
      >
        <div className="relative">
          <div className="w-8 h-12 border-2 border-muted-foreground/50 dark:border-muted-foreground/30 group-hover:border-primary rounded-full flex justify-center pt-2 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/20">
            <div className="w-1.5 h-3 relative top-1 bg-primary/80 dark:bg-primary/90 rounded-full animate-mouse-scroll" />
          </div>
          {/* Animated circle pulse effect */}
          <div className="absolute inset-0 rounded-full border-2 border-primary/30 opacity-0 group-hover:opacity-100 group-hover:animate-ping-slow pointer-events-none" />
        </div>
        <span className="text-xs font-medium text-muted-foreground/80 dark:text-muted-foreground/60 group-hover:text-primary transition-colors duration-300 flex items-center gap-1 relative left-[0.6rem]">
          <span>Découvrir</span>
          <svg
            className="w-3.5 h-3.5 mb-0.5 opacity-0 group-hover:opacity-100 transition-all duration-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14m-7-7 7 7 7-7" />
          </svg>
        </span>
      </button>
    </div>
  );
}

const HERO_JOIN_STATE_KEY = "hero_has_joined_resistance";

export function HeroSection({ onJoinResistance }: HeroSectionProps) {
  const [hasJoined, setHasJoined] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(HERO_JOIN_STATE_KEY);
    if (stored === "true") {
      setHasJoined(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      HERO_JOIN_STATE_KEY,
      hasJoined ? "true" : "false"
    );
  }, [hasJoined]);

  const handleJoin = () => {
    // Start blink immediately
    setIsBlinking(true);

    // Change text mid-blink (~0.35s) so fade-out happens on old text and fade-in on new text
    setTimeout(() => {
      if (!hasJoined) {
        setHasJoined(true);
        onJoinResistance();
      }
    }, 350);

    // Stop blink at the end of the animation (~0.7s)
    setTimeout(() => setIsBlinking(false), 700);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.72_0.19_145/0.05)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.72_0.19_145/0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/2 left-1/3 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-card/50 border border-border rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm text-muted-foreground">
            La Nuit de l{"'"}Info 2025
          </span>
        </div>

        {/* Main Title - staggered words */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
          <span className="block text-foreground">La</span>
          <span className="block text-primary glow-text">Résistance</span>
          <span className="block text-foreground">Numérique</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
          Face aux géants du numérique, devenez les héros d{"'"}un futur{" "}
          <span className="text-primary font-semibold">inclusif</span>,{" "}
          <span className="text-accent font-semibold">responsable</span> et{" "}
          <span className="text-primary font-semibold">durable</span>.
        </p>

        {/* NIRD Pillars - staggered appearance */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-2 bg-card/30 border border-border/50 rounded-lg p-4 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-primary hover:shadow-md hover:shadow-primary/10">
            <Users className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110" />
            <span className="font-medium transition-colors duration-300 group-hover:text-primary">
              Inclusif
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-card/30 border border-border/50 rounded-lg p-4 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-accent hover:shadow-md hover:shadow-accent/10">
            <Lock className="h-5 w-5 text-accent transition-transform duration-300 group-hover:scale-110" />
            <span className="font-medium transition-colors duration-300 group-hover:text-accent">
              Responsable
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-card/30 border border-border/50 rounded-lg p-4 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-primary hover:shadow-md hover:shadow-primary/10">
            <Leaf className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110" />
            <span className="font-medium transition-colors duration-300 group-hover:text-primary">
              Durable
            </span>
          </div>
        </div>

        {/* CTA Button with pop animation */}
        <div>
          <Button
            size="lg"
            className={cn(
              "inline-flex items-center justify-center text-lg font-semibold px-8 py-6 rounded-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] cursor-pointer transform active:scale-100 active:shadow-lg",
              hasJoined
                ? "bg-primary/20 hover:bg-primary/20 border-2 border-primary text-primary w-[320px]"
                : "bg-primary/20 hover:bg-primary/20 border-2 border-primary text-primary w-[260px]"
            )}
            onClick={handleJoin}
          >
            <span
              className={cn(
                "inline-flex items-center",
                isBlinking && "animate-blink-once"
              )}
            >
              <Shield className="mr-3 !h-7 !w-7" />
              {hasJoined
                ? "Bienvenue, Résistant ! +50 pts"
                : "Rejoindre la Résistance"}
            </span>
          </Button>
        </div>

        <H12 />
      </div>
    </section>
  );
}
