import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import TrophyRoom from "@/components/trophy/TrophyRoom";
import JourneyTimeline from "@/components/trophy/JourneyTimeline";

const TrophyMuseum = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        {/* Marble texture simulation */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, white 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, white 0%, transparent 60%)`,
        }} />
        {/* Stadium light beams */}
        <div className="absolute top-0 left-1/4 w-1/3 h-full bg-gradient-to-b from-secondary/[0.05] via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-1/3 h-full bg-gradient-to-b from-secondary/[0.03] via-transparent to-transparent pointer-events-none" />

        <div className="relative container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">The Museum</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-foreground mb-3">
              Trophy Museum
            </h1>
            <p className="text-primary-foreground/40 text-sm md:text-base max-w-xl mx-auto">
              Walk through the greatest trophy collection in football history
            </p>
            <div className="w-20 h-1 bg-secondary rounded-full mx-auto mt-4" />
          </motion.div>
        </div>
      </section>

      {/* Trophy Room */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">Achievements</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">The Cabinet</h2>
          </motion.div>
          <TrophyRoom />
        </div>
      </section>

      {/* 4D Journey */}
      <section className="py-20 bg-primary relative overflow-hidden">
        {/* Stadium atmosphere */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/[0.02] to-transparent" />

        <div className="relative container mx-auto px-0 md:px-4">
          <JourneyTimeline />
        </div>
      </section>

      {/* Stats Summary */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">By The Numbers</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">All-Time Records</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "15", label: "Champions League Titles", icon: <span className="material-icons-round">emoji_events</span> },
              { value: "36", label: "La Liga Titles", icon: <span className="material-icons-round">military_tech</span> },
              { value: "20", label: "Copa del Rey", icon: <span className="material-icons-round">workspace_premium</span> },
              { value: "99+", label: "Total Major Trophies", icon: <span className="material-icons-round">star</span> },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-muted rounded-2xl premium-shadow"
              >
                <span className="text-3xl block mb-2">{stat.icon}</span>
                <span className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold">{stat.value}</span>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TrophyMuseum;
