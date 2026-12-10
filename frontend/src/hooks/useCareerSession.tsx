import { createContext, useContext, useState, type ReactNode } from "react";

import { STORAGE_KEYS } from "@/config/constants";
import type { CareerPathRecommendation, ResumeParseResponse } from "@/types/api";

interface CareerSessionValue {
  resume: ResumeParseResponse | null;
  analysis: CareerPathRecommendation | null;
  completedSkills: string[];
  aiConsent: boolean;
  setResume: (resume: ResumeParseResponse | null) => void;
  setAnalysis: (analysis: CareerPathRecommendation | null) => void;
  setAiConsent: (consent: boolean) => void;
  toggleCompletedSkill: (skill: string) => void;
  clearSession: () => void;
}

const CareerSessionContext = createContext<CareerSessionValue | undefined>(undefined);

export function CareerSessionProvider({ children }: { children: ReactNode }) {
  const [resume, setResume] = useState<ResumeParseResponse | null>(null);
  const [analysis, setAnalysis] = useState<CareerPathRecommendation | null>(null);
  const [aiConsent, setAiConsentState] = useState<boolean>(
    () => localStorage.getItem(STORAGE_KEYS.aiConsent) === "true",
  );
  const [completedSkills, setCompletedSkills] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.completedSkills);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const setAiConsent = (consent: boolean) => {
    localStorage.setItem(STORAGE_KEYS.aiConsent, String(consent));
    setAiConsentState(consent);
  };

  const toggleCompletedSkill = (skill: string) => {
    setCompletedSkills((prev) => {
      const next = prev.includes(skill)
        ? prev.filter((item) => item !== skill)
        : [...prev, skill];
      localStorage.setItem(STORAGE_KEYS.completedSkills, JSON.stringify(next));
      return next;
    });
  };

  const clearSession = () => {
    setResume(null);
    setAnalysis(null);
    setCompletedSkills([]);
    localStorage.removeItem(STORAGE_KEYS.completedSkills);
  };

  return (
    <CareerSessionContext.Provider
      value={{
        resume,
        analysis,
        completedSkills,
        aiConsent,
        setResume,
        setAnalysis,
        setAiConsent,
        toggleCompletedSkill,
        clearSession,
      }}
    >
      {children}
    </CareerSessionContext.Provider>
  );
}

export function useCareerSession(): CareerSessionValue {
  const ctx = useContext(CareerSessionContext);
  if (!ctx) {
    throw new Error("useCareerSession must be used within CareerSessionProvider");
  }
  return ctx;
}
