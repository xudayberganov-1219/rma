import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { trophies, timelineEvents } from "@/data/mockData";

const History = () => {
  return (
    <Layout>
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Since 1902</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">Club History & Trophies</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Trophy Cabinet */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">Achievements</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">Trophy Cabinet</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {trophies.map((trophy, i) => (
              <motion.div
                key={trophy.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="text-center p-8 bg-card rounded-2xl premium-shadow hover:premium-shadow-lg transition-all duration-500 border border-border/50"
              >
                <span className="text-5xl mb-4 block">{trophy.icon}</span>
                <span className="text-5xl md:text-6xl font-bold font-serif text-gradient-gold">{trophy.count}</span>
                <h3 className="font-semibold text-foreground mt-3 text-sm">{trophy.name}</h3>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{trophy.years}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">Legacy</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">Historic Moments</h2>
          </motion.div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-secondary via-secondary/30 to-transparent transform md:-translate-x-1/2" />
            {timelineEvents.map((event, i) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                className={`relative flex items-start gap-8 mb-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-background transform -translate-x-1/2 mt-2 z-10 shadow-md gold-glow" />
                <div className="ml-14 md:ml-0 md:w-1/2 bg-card p-6 rounded-2xl premium-shadow border border-border/50 hover:premium-shadow-lg transition-all duration-500">
                  <span className="text-2xl font-bold font-serif text-gradient-gold">{event.year}</span>
                  <h3 className="font-semibold text-foreground mt-2 text-lg">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default History;
