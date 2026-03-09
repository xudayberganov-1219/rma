import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { trophyMuseum, type TrophyData } from "@/data/extendedData";
import { X, ChevronRight } from "lucide-react";

const TrophyCard = ({ trophy, onClick, index }: { trophy: TrophyData; onClick: () => void; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      className="cursor-pointer group"
    >
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-primary via-primary/95 to-madrid-navy border border-secondary/20 premium-shadow-lg hover:gold-glow transition-all duration-500">
        {/* Marble texture */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `radial-gradient(ellipse at 30% 20%, white 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, white 0%, transparent 50%)`,
        }} />

        {/* Glass display effect */}
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/[0.08] to-transparent" />

        <div className="relative p-8 text-center">
          {/* Trophy image */}
          <motion.div
            animate={{ rotateY: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4"
            style={{ perspective: 200 }}
          >
            <img
              src={trophy.image}
              alt={trophy.name}
              className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            />
          </motion.div>

          {/* Count */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="text-5xl md:text-7xl font-serif font-bold text-gradient-gold mb-2"
          >
            {trophy.count}
          </motion.div>

          {/* Trophy name */}
          <h3 className="text-sm md:text-base font-semibold text-primary-foreground tracking-wide">{trophy.name}</h3>

          {/* View details */}
          <div className="mt-4 flex items-center justify-center gap-1 text-secondary/70 group-hover:text-secondary transition-colors">
            <span className="text-[10px] uppercase tracking-wider font-bold">Explore History</span>
            <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Bottom light reflection */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
      </div>
    </motion.div>
  );
};

const TrophyDetail = ({ trophy, onClose }: { trophy: TrophyData; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-primary/70 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="relative w-full max-w-4xl mx-4 my-8 md:my-16 bg-card rounded-3xl premium-shadow-lg overflow-hidden border border-border/50"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-primary/80 glass-effect flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-all"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-madrid-navy p-8 text-center">
          <img
            src={trophy.image}
            alt={trophy.name}
            className="w-16 h-16 mx-auto mb-4 object-contain"
          />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground">{trophy.name}</h2>
          <p className="text-5xl font-serif font-bold text-gradient-gold mt-2">{trophy.count} Titles</p>
        </div>

        {/* History timeline */}
        <div className="p-6 md:p-8">
          <h3 className="text-lg font-serif font-bold text-foreground mb-6">Notable Wins</h3>
          <div className="space-y-4">
            {trophy.history.map((entry, i) => (
              <motion.div
                key={entry.year}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 items-start"
              >
                <div className="flex-shrink-0 w-16 text-center">
                  <span className="text-xl font-serif font-bold text-gradient-gold">{entry.year}</span>
                </div>
                <div className="flex-1 bg-muted rounded-xl p-4 border border-border/30">
                  <div className="flex items-center gap-3 flex-wrap">
                    {entry.opponent && (
                      <span className="font-semibold text-foreground text-sm">vs {entry.opponent}</span>
                    )}
                    {entry.score && (
                      <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded-lg">{entry.score}</span>
                    )}
                    {entry.venue && (
                      <span className="text-xs text-muted-foreground">📍 {entry.venue}</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{entry.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const TrophyRoom = () => {
  const [selectedTrophy, setSelectedTrophy] = useState<TrophyData | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {trophyMuseum.map((trophy, i) => (
          <TrophyCard
            key={trophy.id}
            trophy={trophy}
            index={i}
            onClick={() => setSelectedTrophy(trophy)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedTrophy && (
          <TrophyDetail trophy={selectedTrophy} onClose={() => setSelectedTrophy(null)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default TrophyRoom;
