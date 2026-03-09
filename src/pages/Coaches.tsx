import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Card } from "@/components/ui/card";
import { coaches, type Coach } from "@/data/extendedData";
import { X, Trophy, Target, Shield, Zap, Users } from "lucide-react";

const CoachDetail = ({ coach, onClose }: { coach: Coach; onClose: () => void }) => (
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
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="relative w-full max-w-5xl mx-4 my-8 md:my-16 bg-card rounded-3xl premium-shadow-lg overflow-hidden border border-border/50"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-primary/80 glass-effect flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-all"
      >
        <X size={18} />
      </button>

      {/* Hero */}
      <div className="relative h-64 md:h-72 bg-gradient-to-br from-primary via-primary to-madrid-navy overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }} />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <div className="relative h-full container mx-auto px-6 flex items-end pb-6">
          <div className="flex items-end gap-6">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden border-2 border-secondary/40 premium-shadow-lg flex-shrink-0">
              <img src={coach.image} alt={coach.name} className="w-full h-full object-cover object-top" />
            </div>
            <div className="pb-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{coach.flag}</span>
                <span className="text-xs text-secondary font-bold uppercase tracking-wider">{coach.period}</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary-foreground">{coach.name}</h2>
              <p className="text-sm text-primary-foreground/50 mt-1">{coach.nationality}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 space-y-8">
        <p className="text-muted-foreground leading-relaxed">{coach.bio}</p>

        {/* Trophies at RM */}
        <div>
          <h3 className="text-lg font-serif font-bold text-foreground mb-4 flex items-center gap-2">
            <Trophy size={18} className="text-secondary" /> Real Madrid Trophies
          </h3>
          <div className="flex flex-wrap gap-3">
            {coach.trophies.map((t) => (
              <div key={t.name} className="bg-muted rounded-xl p-4 text-center min-w-[120px]">
                <span className="text-2xl font-bold font-serif text-gradient-gold">{t.count}</span>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{t.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy */}
        <div className="bg-gradient-to-br from-muted to-muted/60 rounded-2xl p-6">
          <h3 className="text-lg font-serif font-bold text-foreground mb-3">Coaching Philosophy</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{coach.philosophy}</p>
        </div>

        {/* Tactical Analysis */}
        <div>
          <h3 className="text-lg font-serif font-bold text-foreground mb-4 flex items-center gap-2">
            <Target size={18} className="text-secondary" /> Tactical Analysis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Users, label: "Preferred Formation", value: coach.preferredFormation, color: "text-secondary" },
              { icon: Zap, label: "Attacking Style", value: coach.attackingStyle, color: "text-green-500" },
              { icon: Shield, label: "Defensive Shape", value: coach.defensiveStyle, color: "text-blue-500" },
              { icon: Target, label: "Build-Up Play", value: coach.buildUpStyle, color: "text-purple-500" },
            ].map((item) => (
              <div key={item.label} className="bg-muted rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <item.icon size={14} className={item.color} />
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">{item.label}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Career timeline */}
        <div>
          <h3 className="text-lg font-serif font-bold text-foreground mb-4">Career Path</h3>
          <div className="relative pl-6 border-l-2 border-secondary/30 space-y-3">
            {coach.careerClubs.map((entry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="relative"
              >
                <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-secondary border-2 border-card" />
                <div className="bg-muted/60 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground text-sm">{entry.club}</span>
                    <span className="text-xs text-muted-foreground">{entry.period}</span>
                  </div>
                  {entry.trophies && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {entry.trophies.map((t) => (
                        <span key={t} className="text-[8px] bg-card px-1.5 py-0.5 rounded-full text-muted-foreground border border-border/50"><span className="material-icons-round text-[10px]">emoji_events</span> {t}</span>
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

const Coaches = () => {
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Tactical Intelligence</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">Coaches & Tactics</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Coach Cards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coaches.map((coach, i) => (
              <motion.div
                key={coach.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card
                  className="overflow-hidden border-0 premium-shadow hover:premium-shadow-lg transition-all duration-500 cursor-pointer group rounded-2xl"
                  onClick={() => setSelectedCoach(coach)}
                >
                  <div className="relative h-72 overflow-hidden bg-gradient-to-b from-primary to-primary/80">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-xs font-bold text-secondary uppercase tracking-wider">{coach.period}</span>
                      <h3 className="text-2xl font-serif font-bold text-primary-foreground mt-1">{coach.name}</h3>
                      <p className="text-xs text-primary-foreground/50 mt-1">{coach.nationality} {coach.flag}</p>
                      <div className="flex gap-2 mt-3">
                        {coach.trophies.slice(0, 3).map((t) => (
                          <span key={t.name} className="text-[9px] bg-secondary/20 text-secondary px-2 py-0.5 rounded-full font-bold">
                            {t.count}x {t.name.split(" ").slice(0, 2).join(" ")}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tactical Overview */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">Analysis</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">Real Madrid DNA</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "⚔️", title: "Attacking Identity", desc: "Wide play with explosive wingers, midfield creativity, and clinical finishing. Real Madrid has always been about beautiful, attacking football." },
              { icon: "🛡️", title: "Defensive Steel", desc: "From Hierro to Ramos to Alaba — Real Madrid's defensive leaders combine toughness with technical excellence." },
              { icon: "🧠", title: "Tactical Flexibility", desc: "The ability to adapt formations and styles mid-game. From possession-based control to devastating counter-attacks." },
              { icon: "❤️", title: "Winning Mentality", desc: "Never-say-die attitude. The greatest comebacks in football history happen at the Santiago Bernabéu." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 premium-shadow border border-border/50 text-center"
              >
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="font-serif font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coach Detail Modal */}
      <AnimatePresence>
        {selectedCoach && (
          <CoachDetail coach={selectedCoach} onClose={() => setSelectedCoach(null)} />
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Coaches;
