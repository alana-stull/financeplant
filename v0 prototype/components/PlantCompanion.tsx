"use client";

import { motion } from "motion/react";

export type PlantStage = "seed" | "sprout" | "growing" | "thriving";
export type PlantMood = "normal" | "resilient" | "resting";

interface PlantCompanionProps {
  stage: PlantStage;
  mood?: PlantMood;
  size?: "sm" | "md" | "lg";
  showGlow?: boolean;
  showGhost?: boolean; // Show the "potential" ghost plant
  className?: string;
}

const stageMeta = {
  seed: { label: "Just planted", message: "Starting fresh" },
  sprout: { label: "Sprouting", message: "Taking root" },
  growing: { label: "Growing", message: "Building strength" },
  thriving: { label: "Thriving", message: "Flourishing" },
};

export function PlantCompanion({
  stage,
  mood = "normal",
  size = "md",
  showGlow = false,
  showGhost = false,
  className = "",
}: PlantCompanionProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32",
  };

  // Mood affects colors and animations
  const getMoodStyles = () => {
    switch (mood) {
      case "resilient":
        // Deeper, stronger colors - roots grew deeper during tough times
        return { leafColor: "#16A34A", stemColor: "#15803D", rootsVisible: true };
      case "resting":
        // Slightly muted but still healthy - just taking a break
        return { leafColor: "#6EE7B7", stemColor: "#34D399", rootsVisible: false };
      default:
        return { leafColor: "#4ADE80", stemColor: "#22C55E", rootsVisible: false };
    }
  };

  const moodStyles = getMoodStyles();

  // Get the next stage for ghost projection
  const getNextStage = (): PlantStage => {
    const stages: PlantStage[] = ["seed", "sprout", "growing", "thriving"];
    const currentIndex = stages.indexOf(stage);
    return stages[Math.min(currentIndex + 1, stages.length - 1)];
  };

  return (
    <div className={`relative ${className}`}>
      {/* Glow effect when showing reward feedback */}
      {showGlow && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 0.6, 0], scale: [0.8, 1.2, 1.4] }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-emerald-400/30 rounded-full blur-xl"
        />
      )}

      {/* Ghost plant - shows potential growth (subtle, encouraging) */}
      {showGhost && stage !== "thriving" && (
        <motion.div
          className={`${sizeClasses[size]} absolute inset-0 opacity-20`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ duration: 1 }}
        >
          <PlantSVG 
            stage={getNextStage()} 
            leafColor="#9CA3AF" 
            stemColor="#9CA3AF" 
            rootsVisible={false}
            isGhost
          />
        </motion.div>
      )}

      {/* Main plant container */}
      <motion.div
        className={`${sizeClasses[size]} relative`}
        animate={showGlow ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <PlantSVG 
          stage={stage} 
          leafColor={moodStyles.leafColor} 
          stemColor={moodStyles.stemColor}
          rootsVisible={moodStyles.rootsVisible}
          mood={mood}
        />
      </motion.div>

      {/* Resilience indicator - subtle text below */}
      {mood === "resilient" && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] text-emerald-600 text-center mt-1"
        >
          Grew stronger
        </motion.p>
      )}
    </div>
  );
}

// Separated SVG component for reuse
interface PlantSVGProps {
  stage: PlantStage;
  leafColor: string;
  stemColor: string;
  rootsVisible: boolean;
  mood?: PlantMood;
  isGhost?: boolean;
}

function PlantSVG({ stage, leafColor, stemColor, rootsVisible, mood = "normal", isGhost = false }: PlantSVGProps) {
  const animationDuration = isGhost ? 0 : mood === "resting" ? 6 : 3;
  
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Pot base */}
      <path
        d="M25 65 L30 90 L70 90 L75 65 Z"
        fill="#C4A484"
        stroke="#A68B6A"
        strokeWidth="1"
      />
      <path
        d="M22 60 L78 60 L78 68 L22 68 Z"
        fill="#D4B494"
        stroke="#A68B6A"
        strokeWidth="1"
      />

      {/* Soil */}
      <ellipse cx="50" cy="63" rx="24" ry="5" fill="#5D4037" />

      {/* Roots (visible during resilient mood) */}
      {rootsVisible && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1 }}
        >
          <path
            d="M50 68 Q45 75 40 80"
            stroke="#8D6E63"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M50 68 Q55 76 60 82"
            stroke="#8D6E63"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M50 68 Q50 78 50 85"
            stroke="#8D6E63"
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
          />
        </motion.g>
      )}

      {/* Plant stages */}
      {stage === "seed" && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Tiny seed bump */}
          <ellipse cx="50" cy="60" rx="6" ry="3" fill="#6D5147" />
          <motion.ellipse
            cx="50"
            cy="59"
            rx="3"
            ry="1.5"
            fill="#8D7167"
            animate={isGhost ? {} : { y: [0, -0.5, 0] }}
            transition={{ duration: animationDuration, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>
      )}

      {stage === "sprout" && (
        <motion.g
          initial={{ scaleY: 0, originY: 1 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Stem */}
          <motion.path
            d="M50 58 Q50 50 50 45"
            stroke={stemColor}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            animate={isGhost ? {} : { d: ["M50 58 Q50 50 50 45", "M50 58 Q51 50 50 45", "M50 58 Q49 50 50 45", "M50 58 Q50 50 50 45"] }}
            transition={{ duration: animationDuration + 1, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Two tiny leaves */}
          <motion.ellipse
            cx="45"
            cy="44"
            rx="5"
            ry="3"
            fill={leafColor}
            transform="rotate(-30 45 44)"
            animate={isGhost ? {} : { rotate: [-30, -28, -30] }}
            transition={{ duration: animationDuration, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse
            cx="55"
            cy="44"
            rx="5"
            ry="3"
            fill={leafColor}
            transform="rotate(30 55 44)"
            animate={isGhost ? {} : { rotate: [30, 32, 30] }}
            transition={{ duration: animationDuration, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </motion.g>
      )}

      {stage === "growing" && (
        <motion.g
          initial={{ scaleY: 0, originY: 1 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Main stem */}
          <motion.path
            d="M50 58 Q50 45 50 35"
            stroke={stemColor}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            animate={isGhost ? {} : { d: ["M50 58 Q50 45 50 35", "M50 58 Q51 45 50 35", "M50 58 Q49 45 50 35", "M50 58 Q50 45 50 35"] }}
            transition={{ duration: animationDuration + 2, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Lower leaves */}
          <motion.ellipse
            cx="42"
            cy="50"
            rx="8"
            ry="4"
            fill={leafColor}
            transform="rotate(-40 42 50)"
            animate={isGhost ? {} : { rotate: [-40, -38, -40] }}
            transition={{ duration: animationDuration, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse
            cx="58"
            cy="50"
            rx="8"
            ry="4"
            fill={leafColor}
            transform="rotate(40 58 50)"
            animate={isGhost ? {} : { rotate: [40, 42, 40] }}
            transition={{ duration: animationDuration, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
          {/* Upper leaves */}
          <motion.ellipse
            cx="44"
            cy="38"
            rx="7"
            ry="3.5"
            fill={stemColor}
            transform="rotate(-35 44 38)"
            animate={isGhost ? {} : { rotate: [-35, -33, -35] }}
            transition={{ duration: animationDuration - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
          <motion.ellipse
            cx="56"
            cy="38"
            rx="7"
            ry="3.5"
            fill={stemColor}
            transform="rotate(35 56 38)"
            animate={isGhost ? {} : { rotate: [35, 37, 35] }}
            transition={{ duration: animationDuration - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
        </motion.g>
      )}

      {stage === "thriving" && (
        <motion.g
          initial={{ scaleY: 0, originY: 1 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Main stem */}
          <motion.path
            d="M50 58 Q50 40 50 25"
            stroke={mood === "resilient" ? "#15803D" : stemColor}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            animate={isGhost ? {} : { d: ["M50 58 Q50 40 50 25", "M50 58 Q51 40 50 25", "M50 58 Q49 40 50 25", "M50 58 Q50 40 50 25"] }}
            transition={{ duration: animationDuration + 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Lush leaves - bottom layer */}
          <motion.ellipse
            cx="38"
            cy="52"
            rx="10"
            ry="5"
            fill={leafColor}
            transform="rotate(-50 38 52)"
            animate={isGhost ? {} : { rotate: [-50, -48, -50] }}
            transition={{ duration: animationDuration, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse
            cx="62"
            cy="52"
            rx="10"
            ry="5"
            fill={leafColor}
            transform="rotate(50 62 52)"
            animate={isGhost ? {} : { rotate: [50, 52, 50] }}
            transition={{ duration: animationDuration, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
          {/* Middle layer */}
          <motion.ellipse
            cx="40"
            cy="40"
            rx="9"
            ry="4.5"
            fill={stemColor}
            transform="rotate(-40 40 40)"
            animate={isGhost ? {} : { rotate: [-40, -38, -40] }}
            transition={{ duration: animationDuration - 0.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
          <motion.ellipse
            cx="60"
            cy="40"
            rx="9"
            ry="4.5"
            fill={stemColor}
            transform="rotate(40 60 40)"
            animate={isGhost ? {} : { rotate: [40, 42, 40] }}
            transition={{ duration: animationDuration - 0.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
          {/* Top layer */}
          <motion.ellipse
            cx="44"
            cy="28"
            rx="8"
            ry="4"
            fill={mood === "resilient" ? "#15803D" : "#16A34A"}
            transform="rotate(-30 44 28)"
            animate={isGhost ? {} : { rotate: [-30, -28, -30] }}
            transition={{ duration: animationDuration - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          />
          <motion.ellipse
            cx="56"
            cy="28"
            rx="8"
            ry="4"
            fill={mood === "resilient" ? "#15803D" : "#16A34A"}
            transform="rotate(30 56 28)"
            animate={isGhost ? {} : { rotate: [30, 32, 30] }}
            transition={{ duration: animationDuration - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          />
          {/* Small flower/bud at top */}
          <motion.circle
            cx="50"
            cy="20"
            r="5"
            fill="#FDE047"
            animate={isGhost ? {} : { scale: [1, 1.1, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="50"
            cy="20"
            r="2.5"
            fill="#FACC15"
            animate={isGhost ? {} : { scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
        </motion.g>
      )}
    </svg>
  );
}

// Compact version for inline display
export function PlantCompanionMini({ stage, mood = "normal", className = "" }: { stage: PlantStage; mood?: PlantMood; className?: string }) {
  const stageEmoji = {
    seed: "seed",
    sprout: "sprout",
    growing: "growing",
    thriving: "thriving",
  };

  const moodClass = mood === "resilient" ? "text-emerald-700" : mood === "resting" ? "text-emerald-400" : "text-emerald-500";

  return (
    <motion.span
      className={`inline-flex items-center text-xs ${moodClass} ${className}`}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      {stageEmoji[stage]}
    </motion.span>
  );
}

// Growth visualization with ghost
export function PlantGrowthVisualization({
  currentStage,
  mood = "normal",
  showPotential = true,
}: {
  currentStage: PlantStage;
  mood?: PlantMood;
  showPotential?: boolean;
}) {
  return (
    <div className="relative">
      <PlantCompanion 
        stage={currentStage} 
        mood={mood} 
        size="lg" 
        showGhost={showPotential}
      />
      {showPotential && currentStage !== "thriving" && (
        <p className="text-[10px] text-slate-400 text-center mt-2">
          Keep going - your potential is growing
        </p>
      )}
    </div>
  );
}
