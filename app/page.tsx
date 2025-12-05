"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/hero-section";
import { MissionBoard } from "@/components/mission-board";
import { GoliathShowdown } from "@/components/goliath-showdown";
import { SolutionsArsenal } from "@/components/solutions-arsenal";
import { ResistanceQuiz } from "@/components/resistance-quiz";
import { CommunityHub } from "@/components/community-hub";
import { NavigationBar } from "@/components/navigation-bar";
import { Footer } from "@/components/footer";

const STORAGE_KEYS = {
  RESISTANCE_POINTS: "lavillagelibre_resistance_points",
  COMPLETED_MISSIONS: "lavillagelibre_completed_missions",
};

export default function Home() {
  const [resistancePoints, setResistancePoints] = useState(0);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedPoints = localStorage.getItem(STORAGE_KEYS.RESISTANCE_POINTS);
    const savedMissions = localStorage.getItem(STORAGE_KEYS.COMPLETED_MISSIONS);

    if (savedPoints) {
      setResistancePoints(parseInt(savedPoints, 10));
    }

    if (savedMissions) {
      try {
        setCompletedMissions(JSON.parse(savedMissions));
      } catch (error) {
        console.error(
          "Failed to parse completed missions from localStorage:",
          error
        );
      }
    }

    setIsLoaded(true);
  }, []);

  // Save resistance points to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        STORAGE_KEYS.RESISTANCE_POINTS,
        resistancePoints.toString()
      );
    }
  }, [resistancePoints, isLoaded]);

  // Save completed missions to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        STORAGE_KEYS.COMPLETED_MISSIONS,
        JSON.stringify(completedMissions)
      );
    }
  }, [completedMissions, isLoaded]);

  const addPoints = (points: number) => {
    setResistancePoints((prev) => prev + points);
  };

  const completeMission = (missionId: string) => {
    if (!completedMissions.includes(missionId)) {
      setCompletedMissions((prev) => [...prev, missionId]);
      addPoints(100);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background animate-page-fade-in">
      <main className="flex-1">
        <NavigationBar
          points={resistancePoints}
          completedMissions={completedMissions.length}
        />

        <HeroSection onJoinResistance={() => addPoints(50)} />

        <section id="problem">
          <GoliathShowdown />
        </section>

        <section id="missions">
          <MissionBoard
            onMissionComplete={completeMission}
            completedMissions={completedMissions}
          />
        </section>

        <section id="solutions">
          <SolutionsArsenal onSolutionExplored={() => addPoints(25)} />
        </section>

        <section id="quiz">
          <ResistanceQuiz onQuizComplete={() => addPoints(200)} />
        </section>

        <section id="community">
          <CommunityHub />
        </section>
      </main>
      <Footer />
    </div>
  );
}
