"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import type { PlantStage, PlantMood } from "./PlantCompanion";

interface Task {
  id: string;
  title: string;
  status: "pending" | "started" | "completed" | "skipped";
  startedAt?: number;
  completedAt?: number;
}

interface PlantContextType {
  // Plant state
  stage: PlantStage;
  mood: PlantMood;
  plantName: string;
  showGlow: boolean;
  feedbackMessage: string | null;
  
  // Task tracking for behavior learning
  tasks: Task[];
  activeTask: Task | null;
  
  // Actions
  nurturePlant: (action: "check-in" | "automation" | "awareness" | "task-start" | "task-complete") => void;
  clearFeedback: () => void;
  setPlantName: (name: string) => void;
  
  // Task actions
  startTask: (task: Omit<Task, "id" | "status">) => void;
  completeTask: () => void;
  skipTask: () => void;
  
  // Focus mode
  isFocusMode: boolean;
  enterFocusMode: () => void;
  exitFocusMode: () => void;
}

const PlantContext = createContext<PlantContextType | undefined>(undefined);

// Simple progression: more actions = more growth (non-punishing)
const stageOrder: PlantStage[] = ["seed", "sprout", "growing", "thriving"];

const feedbackMessages = {
  "check-in": "Your plant felt that care",
  automation: "Growing together",
  awareness: "Staying present helps",
  "task-start": "Starting is growing",
  "task-complete": "Another step forward",
};

export function PlantProvider({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<PlantStage>("seed");
  const [mood, setMood] = useState<PlantMood>("normal");
  const [plantName, setPlantNameState] = useState<string>("Your Plant");
  const [showGlow, setShowGlow] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [growthPoints, setGrowthPoints] = useState(0);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [inactivityDays, setInactivityDays] = useState(0);

  // Load saved state from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem("plant_name");
      const savedPoints = localStorage.getItem("growth_points");
      const savedStage = localStorage.getItem("plant_stage");
      const lastActive = localStorage.getItem("last_active");
      
      if (savedName) setPlantNameState(savedName);
      if (savedPoints) setGrowthPoints(parseInt(savedPoints, 10));
      if (savedStage) setStage(savedStage as PlantStage);
      
      // Calculate inactivity (non-punishing - just affects mood)
      if (lastActive) {
        const daysSinceActive = Math.floor((Date.now() - parseInt(lastActive, 10)) / (1000 * 60 * 60 * 24));
        setInactivityDays(daysSinceActive);
        
        // After 3+ days of inactivity, plant enters "resting" mood (not dying!)
        if (daysSinceActive >= 3) {
          setMood("resting");
        }
      }
      
      // Update last active
      localStorage.setItem("last_active", Date.now().toString());
    }
  }, []);

  // Determine mood based on activity patterns
  useEffect(() => {
    // If user has completed tasks after a break, plant shows resilience
    const completedAfterBreak = tasks.filter(
      (t) => t.status === "completed" && inactivityDays >= 2
    ).length;
    
    if (completedAfterBreak > 0) {
      setMood("resilient");
    } else if (inactivityDays >= 3) {
      setMood("resting");
    } else {
      setMood("normal");
    }
  }, [tasks, inactivityDays]);

  const setPlantName = useCallback((name: string) => {
    setPlantNameState(name);
    if (typeof window !== "undefined") {
      localStorage.setItem("plant_name", name);
    }
  }, []);

  const nurturePlant = useCallback((action: "check-in" | "automation" | "awareness" | "task-start" | "task-complete") => {
    // Show visual feedback
    setShowGlow(true);
    setFeedbackMessage(feedbackMessages[action]);

    // Task starts count too! (rewarding beginning, not just completion)
    const pointsForAction = action === "task-start" ? 0.5 : 1;

    // Increment growth (simple, non-punishing)
    setGrowthPoints((prev) => {
      const newPoints = prev + pointsForAction;
      
      // Progress through stages slowly and gently
      let newStage: PlantStage = "seed";
      if (newPoints >= 10) {
        newStage = "thriving";
      } else if (newPoints >= 5) {
        newStage = "growing";
      } else if (newPoints >= 1) {
        newStage = "sprout";
      }
      
      setStage(newStage);
      
      // Save progress
      if (typeof window !== "undefined") {
        localStorage.setItem("growth_points", newPoints.toString());
        localStorage.setItem("plant_stage", newStage);
        localStorage.setItem("last_active", Date.now().toString());
      }
      
      return newPoints;
    });

    // If coming back after inactivity, show resilience
    if (inactivityDays >= 2) {
      setMood("resilient");
    }

    // Clear glow after animation
    setTimeout(() => {
      setShowGlow(false);
    }, 1500);

    // Clear message after display
    setTimeout(() => {
      setFeedbackMessage(null);
    }, 2000);
  }, [inactivityDays]);

  const clearFeedback = useCallback(() => {
    setShowGlow(false);
    setFeedbackMessage(null);
  }, []);

  // Task management
  const startTask = useCallback((taskData: Omit<Task, "id" | "status">) => {
    const task: Task = {
      ...taskData,
      id: Date.now().toString(),
      status: "started",
      startedAt: Date.now(),
    };
    
    setActiveTask(task);
    setTasks((prev) => [...prev, task]);
    nurturePlant("task-start");
  }, [nurturePlant]);

  const completeTask = useCallback(() => {
    if (activeTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === activeTask.id
            ? { ...t, status: "completed" as const, completedAt: Date.now() }
            : t
        )
      );
      setActiveTask(null);
      nurturePlant("task-complete");
      setIsFocusMode(false);
    }
  }, [activeTask, nurturePlant]);

  const skipTask = useCallback(() => {
    if (activeTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === activeTask.id ? { ...t, status: "skipped" as const } : t
        )
      );
      setActiveTask(null);
      setIsFocusMode(false);
      // Skipping is okay - no punishment, just tracked for learning
    }
  }, [activeTask]);

  const enterFocusMode = useCallback(() => {
    setIsFocusMode(true);
  }, []);

  const exitFocusMode = useCallback(() => {
    setIsFocusMode(false);
  }, []);

  return (
    <PlantContext.Provider
      value={{
        stage,
        mood,
        plantName,
        showGlow,
        feedbackMessage,
        tasks,
        activeTask,
        nurturePlant,
        clearFeedback,
        setPlantName,
        startTask,
        completeTask,
        skipTask,
        isFocusMode,
        enterFocusMode,
        exitFocusMode,
      }}
    >
      {children}
    </PlantContext.Provider>
  );
}

export function usePlant() {
  const context = useContext(PlantContext);
  if (context === undefined) {
    throw new Error("usePlant must be used within a PlantProvider");
  }
  return context;
}
