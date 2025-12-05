"use client";
import type React from "react";
import { useState, useEffect, useRef } from "react";
import { Shield, Menu, X, Zap, Trophy, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLenisScroll } from "@/components/LenisProvider";

interface NavigationBarProps {
  points: number;
  completedMissions: number;
}

function H10({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const previousValue = useRef(0);

  useEffect(() => {
    const difference = value - previousValue.current;
    if (difference === 0) return;

    const duration = 500; // animation duration in ms
    const steps = 20;
    const stepDuration = duration / steps;
    const increment = difference / steps;

    let currentStep = 0;
    const startValue = previousValue.current;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayValue(value);
        previousValue.current = value;
        clearInterval(timer);
      } else {
        setDisplayValue(Math.round(startValue + increment * currentStep));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value]);

  // Initialize on mount
  useEffect(() => {
    setDisplayValue(value);
    previousValue.current = value;
  }, []);

  return <span className={className}>{displayValue}</span>;
}

export function NavigationBar({
  points,
  completedMissions,
}: NavigationBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pointsFlash, setPointsFlash] = useState(false);
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);
  const lastScrollYRef = useRef(0);
  const prevPoints = useRef(points);
  const { scrollTo } = useLenisScroll();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 50);

      const previousY = lastScrollYRef.current;
      const isScrollingDown = currentY > previousY;

      // Hide when scrolling down (and not at very top), show when scrolling up
      if (currentY > 50 && isScrollingDown) {
        setIsHiddenOnScroll(true);
      } else {
        setIsHiddenOnScroll(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (points > prevPoints.current) {
      setPointsFlash(true);
      const timer = setTimeout(() => setPointsFlash(false), 600);
      prevPoints.current = points;
      return () => clearTimeout(timer);
    }
    prevPoints.current = points;
  }, [points]);

  // Initialize theme from localStorage
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("nird_theme");
    if (savedTheme === "light") {
      setIsDarkMode(false);
    }
  }, []);

  // Apply theme class
  useEffect(() => {
    if (!mounted) return;
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode, mounted]);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem("nird_theme", newMode ? "dark" : "light");
  };

  const navLinks = [
    { href: "#problem", label: "Le Problème" },
    { href: "#missions", label: "Missions" },
    { href: "#solutions", label: "Arsenal" },
    { href: "#quiz", label: "Quiz" },
    { href: "#community", label: "Communauté" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target instanceof HTMLElement) {
      scrollTo(target);
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo(0); // Scroll to top with smooth animation
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-transform duration-300",
        isScrolled || mobileMenuOpen
          ? "backdrop-blur-md border-b border-border"
          : "bg-transparent",
        isHiddenOnScroll ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            onClick={handleLogoClick}
            className="flex items-center gap-2 group transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
          >
            <div className="relative">
              <Shield className="h-8 w-8 text-primary transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:rotate-12" />
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]" />
            </div>
            <span className="font-bold text-lg hidden sm:block">
              <span className="text-primary">NIRD</span>
              <span className="text-foreground"> Résistance</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-muted-foreground hover:text-primary transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] text-base font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Score Display & Theme Toggle */}
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "hidden sm:flex items-center gap-4 bg-card/50 rounded-full px-4 py-2 border border-border transition-all duration-300",
                pointsFlash && "border-accent shadow-lg shadow-accent/20"
              )}
            >
              <div className="flex items-center gap-1.5">
                <Zap
                  className={cn(
                    "h-4 w-4 text-accent transition-transform",
                    pointsFlash && "scale-125"
                  )}
                />
                <H10
                  value={points}
                  className="text-sm font-mono font-bold text-accent"
                />
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-primary" />
                <H10
                  value={completedMissions}
                  className="text-sm font-mono font-bold text-primary"
                />
              </div>
            </div>

            {/* Theme Toggle Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full hover:bg-muted/50 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-foreground transition-all duration-300 hover:rotate-90" />
              ) : (
                <Moon className="h-5 w-5 text-foreground transition-all duration-300 hover:-rotate-12" />
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden flex flex-col items-center justify-center gap-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Toggle navigation</span>
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                  mobileMenuOpen && "translate-y-1.5 rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                  mobileMenuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                  mobileMenuOpen && "-translate-y-1.5 -rotate-45"
                )}
              />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - with slide animation */}
      <div
        className={cn(
          "md:hidden backdrop-blur-md border-b border-border overflow-hidden transition-all duration-300",
          mobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 py-4 space-y-3">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-muted-foreground hover:text-primary transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] py-2 hover:translate-x-2 text-base"
              onClick={(e) => handleNavClick(e, link.href)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-accent" />
                <H10
                  value={points}
                  className="text-sm font-mono font-bold text-accent"
                />
                <span className="text-sm text-muted-foreground">pts</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-primary" />
                <H10
                  value={completedMissions}
                  className="text-sm font-mono font-bold text-primary"
                />
                <span className="text-sm text-muted-foreground">missions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
