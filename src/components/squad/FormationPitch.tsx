import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playersExtended, formations, nachoData, type PlayerExtended } from "@/data/extendedData";

interface FormationPitchProps {
  onPlayerClick: (player: PlayerExtended) => void;
  formation: string;
}

const FormationPitch = ({ onPlayerClick, formation }: FormationPitchProps) => {
  const [hoveredPlayer, setHoveredPlayer] = useState<number | null>(null);

  const currentFormation = formations[formation as keyof typeof formations] || formations["4-3-3"];

  const allPlayers = [...playersExtended, nachoData];

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Football Pitch */}
      <div className="relative aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden premium-shadow-lg border border-border/20">
        {/* Grass Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2d7a3a] to-[#1e5c2a]">
          {/* Grass stripes */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute left-0 right-0"
              style={{
                top: `${(i / 12) * 100}%`,
                height: `${100 / 12}%`,
                backgroundColor: i % 2 === 0 ? "rgba(255,255,255,0.03)" : "transparent",
              }}
            />
          ))}
        </div>

        {/* Pitch Lines */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 120" preserveAspectRatio="none">
          {/* Outer boundary */}
          <rect x="5" y="5" width="90" height="110" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.4" />
          {/* Center line */}
          <line x1="5" y1="60" x2="95" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
          {/* Center circle */}
          <circle cx="50" cy="60" r="12" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
          <circle cx="50" cy="60" r="0.8" fill="rgba(255,255,255,0.3)" />
          {/* Top penalty area */}
          <rect x="25" y="5" width="50" height="20" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
          <rect x="35" y="5" width="30" height="8" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
          {/* Bottom penalty area */}
          <rect x="25" y="95" width="50" height="20" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
          <rect x="35" y="107" width="30" height="8" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
          {/* Penalty arcs */}
          <path d="M 35 25 Q 50 32 65 25" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.3" />
          <path d="M 35 95 Q 50 88 65 95" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.3" />
        </svg>

        {/* Stadium light overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-black/20 pointer-events-none" />

        {/* Players */}
        <AnimatePresence mode="wait">
          {currentFormation.positions.map((pos, index) => {
            const player = allPlayers.find((p) => p.id === pos.id);
            if (!player) return null;
            const isHovered = hoveredPlayer === player.id;

            return (
              <motion.div
                key={`${formation}-${player.id}`}
                initial={{ opacity: 0, scale: 0, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ delay: index * 0.06, duration: 0.5, type: "spring", stiffness: 200 }}
                className="absolute cursor-pointer group z-10"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                onMouseEnter={() => setHoveredPlayer(player.id)}
                onMouseLeave={() => setHoveredPlayer(null)}
                onClick={() => onPlayerClick(player)}
              >
                {/* Glow effect */}
                <motion.div
                  animate={{
                    scale: isHovered ? 1.8 : 1,
                    opacity: isHovered ? 0.6 : 0.2,
                  }}
                  className="absolute inset-0 rounded-full bg-secondary blur-xl pointer-events-none"
                  style={{ width: 56, height: 56, top: -6, left: -6 }}
                />

                {/* Player card */}
                <motion.div
                  whileHover={{ scale: 1.15, y: -8 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  {/* Avatar */}
                  <div className={`w-11 h-11 md:w-14 md:h-14 rounded-full overflow-hidden border-2 premium-shadow transition-all duration-300 ${isHovered ? "border-secondary gold-glow" : "border-white/60"}`}>
                    <img
                      src={player.image}
                      alt={player.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Number badge */}
                  <div className="absolute -top-1 -right-1 w-5 h-5 md:w-6 md:h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-[8px] md:text-[10px] font-bold shadow-lg">
                    {player.number}
                  </div>

                  {/* Name label */}
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap"
                  >
                    <span className="text-[9px] md:text-[11px] font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wide">
                      {player.name.split(" ").pop()}
                    </span>
                  </motion.div>

                  {/* Hover tooltip */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.8 }}
                        animate={{ opacity: 1, y: -15, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.8 }}
                        className="absolute -top-16 left-1/2 -translate-x-1/2 bg-primary/95 glass-effect rounded-xl px-3 py-2 premium-shadow-lg border border-secondary/30 whitespace-nowrap z-20"
                      >
                        <p className="text-[10px] font-bold text-primary-foreground">{player.name}</p>
                        <p className="text-[8px] text-secondary font-semibold">{player.position} • #{player.number}</p>
                        <div className="flex gap-2 mt-1">
                          <span className="text-[8px] text-primary-foreground/60"><span className="material-icons-round text-[10px]">sports_soccer</span> {player.goals}</span>
                          <span className="text-[8px] text-primary-foreground/60"><span className="material-icons-round text-[10px]">ios_share</span> {player.assists}</span>
                        </div>
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary/95 rotate-45 border-r border-b border-secondary/30" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FormationPitch;
