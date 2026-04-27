import { motion } from "motion/react";

export type PlantStage = "seed" | "sprout" | "growing" | "thriving";
export type PlantMood = "normal" | "resilient" | "resting";

interface PlantCompanionProps {
  stage: PlantStage;
  mood?: PlantMood;
  size?: "sm" | "md" | "lg";
  showGlow?: boolean;
  showGhost?: boolean;
  className?: string;
}

const getMoodStyles = (mood: PlantMood) => {
  switch (mood) {
    case "resilient":
      return { leafColor: "#16A34A", stemColor: "#15803D", rootsVisible: true };
    case "resting":
      return { leafColor: "#6EE7B7", stemColor: "#34D399", rootsVisible: false };
    default:
      return { leafColor: "#4ADE80", stemColor: "#22C55E", rootsVisible: false };
  }
};

const getNextStage = (stage: PlantStage): PlantStage => {
  const stages: PlantStage[] = ["seed", "sprout", "growing", "thriving"];
  const i = stages.indexOf(stage);
  return stages[Math.min(i + 1, stages.length - 1)];
};

export function PlantCompanion({
  stage,
  mood = "normal",
  size = "md",
  showGlow = false,
  showGhost = false,
  className = "",
}: PlantCompanionProps) {
  const sizeClasses = { sm: "w-16 h-16", md: "w-24 h-24", lg: "w-32 h-32" };
  const moodStyles = getMoodStyles(mood);

  return (
    <div className={`relative ${className}`}>
      {showGlow && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 0.6, 0], scale: [0.8, 1.2, 1.4] }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-emerald-400/30 rounded-full blur-xl"
        />
      )}

      {showGhost && stage !== "thriving" && (
        <motion.div
          className={`${sizeClasses[size]} absolute inset-0`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ duration: 1 }}
        >
          <PlantSVG
            stage={getNextStage(stage)}
            leafColor="#9CA3AF"
            stemColor="#9CA3AF"
            rootsVisible={false}
            isGhost
          />
        </motion.div>
      )}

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

interface PlantSVGProps {
  stage: PlantStage;
  leafColor: string;
  stemColor: string;
  rootsVisible: boolean;
  mood?: PlantMood;
  isGhost?: boolean;
}

function PlantSVG({
  stage,
  leafColor,
  stemColor,
  rootsVisible,
  mood = "normal",
  isGhost = false,
}: PlantSVGProps) {
  const dur = isGhost ? 0 : mood === "resting" ? 6 : 3;

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M25 65 L30 90 L70 90 L75 65 Z" fill="#C4A484" stroke="#A68B6A" strokeWidth="1" />
      <path d="M22 60 L78 60 L78 68 L22 68 Z" fill="#D4B494" stroke="#A68B6A" strokeWidth="1" />
      <ellipse cx="50" cy="63" rx="24" ry="5" fill="#5D4037" />

      {rootsVisible && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ duration: 1 }}>
          <path d="M50 68 Q45 75 40 80" stroke="#8D6E63" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M50 68 Q55 76 60 82" stroke="#8D6E63" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M50 68 Q50 78 50 85" stroke="#8D6E63" strokeWidth="1" fill="none" strokeLinecap="round" />
        </motion.g>
      )}

      {stage === "seed" && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <ellipse cx="50" cy="60" rx="6" ry="3" fill="#6D5147" />
          <motion.ellipse
            cx="50" cy="59" rx="3" ry="1.5" fill="#8D7167"
            animate={isGhost ? {} : { y: [0, -0.5, 0] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>
      )}

      {stage === "sprout" && (
        <motion.g initial={{ scaleY: 0, originY: 1 }} animate={{ scaleY: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <motion.path
            d="M50 58 Q50 50 50 45" stroke={stemColor} strokeWidth="3" fill="none" strokeLinecap="round"
            animate={isGhost ? {} : { d: ["M50 58 Q50 50 50 45", "M50 58 Q51 50 50 45", "M50 58 Q49 50 50 45", "M50 58 Q50 50 50 45"] }}
            transition={{ duration: dur + 1, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse cx="45" cy="44" rx="5" ry="3" fill={leafColor} transform="rotate(-30 45 44)"
            animate={isGhost ? {} : { rotate: [-30, -28, -30] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse cx="55" cy="44" rx="5" ry="3" fill={leafColor} transform="rotate(30 55 44)"
            animate={isGhost ? {} : { rotate: [30, 32, 30] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </motion.g>
      )}

      {stage === "growing" && (
        <motion.g initial={{ scaleY: 0, originY: 1 }} animate={{ scaleY: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <motion.path
            d="M50 58 Q50 45 50 35" stroke={stemColor} strokeWidth="4" fill="none" strokeLinecap="round"
            animate={isGhost ? {} : { d: ["M50 58 Q50 45 50 35", "M50 58 Q51 45 50 35", "M50 58 Q49 45 50 35", "M50 58 Q50 45 50 35"] }}
            transition={{ duration: dur + 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse cx="42" cy="50" rx="8" ry="4" fill={leafColor} transform="rotate(-40 42 50)"
            animate={isGhost ? {} : { rotate: [-40, -38, -40] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse cx="58" cy="50" rx="8" ry="4" fill={leafColor} transform="rotate(40 58 50)"
            animate={isGhost ? {} : { rotate: [40, 42, 40] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
          <motion.ellipse cx="44" cy="38" rx="7" ry="3.5" fill={stemColor} transform="rotate(-35 44 38)"
            animate={isGhost ? {} : { rotate: [-35, -33, -35] }}
            transition={{ duration: dur - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
          <motion.ellipse cx="56" cy="38" rx="7" ry="3.5" fill={stemColor} transform="rotate(35 56 38)"
            animate={isGhost ? {} : { rotate: [35, 37, 35] }}
            transition={{ duration: dur - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
        </motion.g>
      )}

      {stage === "thriving" && (
        <motion.g initial={{ scaleY: 0, originY: 1 }} animate={{ scaleY: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <motion.path
            d="M50 58 Q50 40 50 25" stroke={mood === "resilient" ? "#15803D" : stemColor} strokeWidth="5" fill="none" strokeLinecap="round"
            animate={isGhost ? {} : { d: ["M50 58 Q50 40 50 25", "M50 58 Q51 40 50 25", "M50 58 Q49 40 50 25", "M50 58 Q50 40 50 25"] }}
            transition={{ duration: dur + 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse cx="38" cy="52" rx="10" ry="5" fill={leafColor} transform="rotate(-50 38 52)"
            animate={isGhost ? {} : { rotate: [-50, -48, -50] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse cx="62" cy="52" rx="10" ry="5" fill={leafColor} transform="rotate(50 62 52)"
            animate={isGhost ? {} : { rotate: [50, 52, 50] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
          <motion.ellipse cx="40" cy="40" rx="9" ry="4.5" fill={stemColor} transform="rotate(-40 40 40)"
            animate={isGhost ? {} : { rotate: [-40, -38, -40] }}
            transition={{ duration: dur - 0.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
          <motion.ellipse cx="60" cy="40" rx="9" ry="4.5" fill={stemColor} transform="rotate(40 60 40)"
            animate={isGhost ? {} : { rotate: [40, 42, 40] }}
            transition={{ duration: dur - 0.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.ellipse cx="44" cy="28" rx="8" ry="4" fill={mood === "resilient" ? "#15803D" : "#16A34A"} transform="rotate(-30 44 28)"
            animate={isGhost ? {} : { rotate: [-30, -28, -30] }}
            transition={{ duration: dur - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          />
          <motion.ellipse cx="56" cy="28" rx="8" ry="4" fill={mood === "resilient" ? "#15803D" : "#16A34A"} transform="rotate(30 56 28)"
            animate={isGhost ? {} : { rotate: [30, 32, 30] }}
            transition={{ duration: dur - 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          />
          <motion.circle cx="50" cy="20" r="5" fill="#FDE047"
            animate={isGhost ? {} : { scale: [1, 1.1, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle cx="50" cy="20" r="2.5" fill="#FACC15"
            animate={isGhost ? {} : { scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
        </motion.g>
      )}
    </svg>
  );
}
