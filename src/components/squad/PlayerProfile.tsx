import { motion } from "framer-motion";
import { X, MapPin, Calendar, Ruler, Weight, Target, Star } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import type { PlayerExtended } from "@/data/extendedData";

interface PlayerProfileProps {
  player: PlayerExtended;
  onClose: () => void;
}

const PlayerProfile = ({ player, onClose }: PlayerProfileProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-primary/60 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="relative w-full max-w-5xl mx-4 my-8 md:my-16 bg-card rounded-3xl premium-shadow-lg overflow-hidden border border-border/50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-primary/80 glass-effect flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-all"
        >
          <X size={18} />
        </button>

        {/* Hero section */}
        <div className="relative h-72 md:h-80 bg-gradient-to-br from-primary via-primary to-madrid-navy overflow-hidden">
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '30px 30px'
          }} />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

          <div className="relative h-full container mx-auto px-6 flex items-end pb-6">
            <div className="flex items-end gap-6 w-full">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-3 border-secondary/40 premium-shadow-lg flex-shrink-0"
              >
                <img src={player.image} alt={player.name} className="w-full h-full object-cover object-top" />
              </motion.div>
              <div className="flex-1 pb-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-5xl md:text-7xl font-serif font-bold text-gradient-gold">#{player.number}</span>
                  <span className="text-3xl">{player.flag}</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary-foreground leading-tight">{player.name}</h2>
                <p className="text-sm text-primary-foreground/50 mt-1">{player.position} • {player.nationality}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Bio */}
          <p className="text-muted-foreground leading-relaxed max-w-3xl">{player.bio}</p>

          {/* Basic info grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Calendar, label: "Age", value: player.age },
              { icon: Ruler, label: "Height", value: player.height },
              { icon: Weight, label: "Weight", value: player.weight },
              { icon: MapPin, label: "Nationality", value: player.nationality },
            ].map((item) => (
              <div key={item.label} className="bg-muted rounded-xl p-4 text-center">
                <item.icon size={16} className="mx-auto text-secondary mb-1" />
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                <p className="text-lg font-bold font-serif text-foreground mt-1">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Stats grid */}
          <div>
            <h3 className="text-lg font-serif font-bold text-foreground mb-4 flex items-center gap-2">
              <Target size={18} className="text-secondary" /> Season Statistics
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { label: "Appearances", value: player.appearances },
                { label: "Goals", value: player.goals },
                { label: "Assists", value: player.assists },
                { label: "Minutes", value: player.minutesPlayed.toLocaleString() },
                { label: "Pass Acc.", value: `${player.passAccuracy}%` },
                { label: "xG", value: player.xG.toFixed(1) },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-3 bg-muted rounded-xl">
                  <span className="text-xl md:text-2xl font-bold font-serif text-gradient-gold">{stat.value}</span>
                  <p className="text-[9px] uppercase tracking-[0.15em] text-muted-foreground mt-1 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Radar Chart */}
            <div className="bg-muted rounded-2xl p-5">
              <h3 className="text-sm font-serif font-bold text-foreground mb-3 flex items-center gap-2">
                <Star size={14} className="text-secondary" /> Performance Radar
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={player.radarStats}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="label"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  />
                  <Radar
                    dataKey="value"
                    stroke="hsl(var(--secondary))"
                    fill="hsl(var(--secondary))"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Season Goals Chart */}
            <div className="bg-muted rounded-2xl p-5">
              <h3 className="text-sm font-serif font-bold text-foreground mb-3">Goals & Assists by Season</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={player.seasonStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="season" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="goals" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Goals" />
                  <Bar dataKey="assists" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Assists" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Career Timeline */}
          <div>
            <h3 className="text-lg font-serif font-bold text-foreground mb-4">Career Timeline</h3>
            <div className="relative pl-6 border-l-2 border-secondary/30 space-y-4">
              {player.careerHistory.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-secondary border-2 border-card" />
                  <div className="bg-muted rounded-xl p-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <p className="font-semibold text-foreground text-sm">{entry.club}</p>
                        <p className="text-xs text-muted-foreground">{entry.period}</p>
                      </div>
                      {entry.fee && (
                        <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-1 rounded-lg">{entry.fee}</span>
                      )}
                    </div>
                    {entry.trophies && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {entry.trophies.map((t) => (
                          <span key={t} className="text-[9px] bg-card px-2 py-0.5 rounded-full text-muted-foreground border border-border/50"><span className="material-icons-round text-[10px]">emoji_events</span> {t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PlayerProfile;
