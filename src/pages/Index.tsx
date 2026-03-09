import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Trophy, Users, BarChart3, BookOpen, Swords } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { upcomingMatches } from "@/data/mockData";
import CountdownTimer from "@/components/home/CountdownTimer";
import AnimatedCounter from "@/components/home/AnimatedCounter";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const sections = [
  { icon: Users, title: "Squad", desc: "Tactical formation view with 3D player cards", path: "/squad", gradient: "from-green-900/40 to-primary" },
  { icon: Swords, title: "Coaches & Tactics", desc: "Tactical analysis and coaching philosophy", path: "/coaches", gradient: "from-blue-900/40 to-primary" },
  { icon: BarChart3, title: "Player Analytics", desc: "Professional scouting data & performance charts", path: "/analytics", gradient: "from-purple-900/40 to-primary" },
  { icon: Trophy, title: "Trophy Museum", desc: "Immersive 4D journey through history", path: "/trophy-museum", gradient: "from-secondary/30 to-primary" },
  { icon: BookOpen, title: "Club History", desc: "122 years of glory and legacy", path: "/history", gradient: "from-red-900/40 to-primary" },
];

const Index = () => {
  const nextMatch = upcomingMatches[0];

  return (
    <Layout>
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1920&h=1080&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />

        {/* Stadium light beams */}
        <div className="absolute top-0 left-1/4 w-1/3 h-full bg-gradient-to-b from-secondary/[0.06] via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-1/3 w-1/4 h-full bg-gradient-to-b from-white/[0.03] via-transparent to-transparent pointer-events-none" />

        {/* Pitch pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative container mx-auto px-4 z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-2xl">
            <motion.div variants={fadeInUp} custom={0} className="mb-6">
              <img src="/images/real-madrid-crest.png" alt="Real Madrid" className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-[0_0_30px_rgba(212,175,55,0.4)] mb-4" />
            </motion.div>
            <motion.span
              variants={fadeInUp} custom={1}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary/90 text-secondary-foreground text-xs font-bold uppercase tracking-widest rounded-full mb-6 shadow-lg"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-foreground animate-pulse" />
              Next Match
            </motion.span>
            <motion.h1 variants={fadeInUp} custom={2} className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary-foreground mb-3 leading-[0.95]">
              Real Madrid
              <span className="block text-gradient-gold mt-2">vs {nextMatch.opponent}</span>
            </motion.h1>
            <motion.p variants={fadeInUp} custom={3} className="text-primary-foreground/50 text-sm md:text-base mb-8 tracking-wide">
              {nextMatch.competition} • {nextMatch.stadium}
            </motion.p>
            <motion.div variants={fadeInUp} custom={4}>
              <CountdownTimer targetDate={nextMatch.date} />
            </motion.div>
            <motion.div variants={fadeInUp} custom={5} className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold shadow-lg hover:shadow-xl transition-all rounded-xl px-8">
                <Link to="/trophy-museum"><span className="material-icons-round mr-2">emoji_events</span> Trophy Museum</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 rounded-xl px-8">
                <Link to="/squad"><span className="material-icons-round mr-2">sports_soccer</span> Explore Squad</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/20 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-secondary"
            />
          </div>
        </motion.div>
      </section>

      {/* Experience Sections */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">Digital Museum</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">Explore The Experience</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm">
              Immerse yourself in the world's greatest football club — from tactical analysis to trophy history
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Link to={section.path}>
                  <Card className="overflow-hidden border-0 premium-shadow hover:premium-shadow-lg hover:gold-glow transition-all duration-500 rounded-2xl group h-full">
                    <div className={`relative h-48 bg-gradient-to-br ${section.gradient} overflow-hidden`}>
                      <div className="absolute inset-0 opacity-[0.05]" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                        backgroundSize: '30px 30px'
                      }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center backdrop-blur-sm border border-secondary/30"
                        >
                          <section.icon size={28} className="text-secondary" />
                        </motion.div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-secondary transition-colors">{section.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2">{section.desc}</p>
                      <div className="mt-4 flex items-center gap-1 text-secondary text-xs font-semibold">
                        Enter <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Club Legacy Stats */}
      <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/[0.02] to-transparent" />
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Since 1902</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground">Club Legacy</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <AnimatedCounter end={15} label="Champions League" icon={<span className="material-icons-round">emoji_events</span>} />
            <AnimatedCounter end={36} label="La Liga Titles" icon={<span className="material-icons-round">military_tech</span>} />
            <AnimatedCounter end={1902} label="Founded" icon={<span className="material-icons-round">sports_soccer</span>} />
            <AnimatedCounter end={81044} label="Stadium Capacity" icon={<span className="material-icons-round">stadium</span>} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
