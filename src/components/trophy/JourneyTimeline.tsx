import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { journeyMoments, type JourneyMoment } from "@/data/extendedData";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";

const JourneyCard = ({ moment, isActive }: { moment: JourneyMoment; isActive: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      className={`relative flex-shrink-0 w-[85vw] md:w-[600px] lg:w-[700px] h-[450px] md:h-[500px] rounded-3xl overflow-hidden premium-shadow-lg transition-all duration-700 snap-center ${
        isActive ? "gold-glow" : ""
      }`}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${moment.backgroundGradient}`} />
      
      {/* Stadium pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
        backgroundSize: '50px 50px'
      }} />

      {/* Light beam effects */}
      <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-white/[0.08] via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-8 md:p-10">
        {/* Year */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <span className="text-7xl md:text-9xl font-serif font-bold text-gradient-gold opacity-30 absolute top-6 right-8">
            {moment.year}
          </span>
        </motion.div>

        <div className="relative z-10">
          {/* Icon */}
          <motion.span
            animate={isActive ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-4xl md:text-5xl block mb-4"
          >
            {moment.icon}
          </motion.span>

          {/* Year label */}
          <span className="text-secondary text-sm font-bold tracking-widest uppercase">{moment.year}</span>
          
          {/* Title */}
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mt-2 leading-tight">
            {moment.title}
          </h3>
          <p className="text-secondary/80 text-sm font-semibold mt-1">{moment.subtitle}</p>
          
          {/* Description */}
          <p className="text-primary-foreground/60 text-sm leading-relaxed mt-4 max-w-lg">
            {moment.description}
          </p>

          {/* Stats */}
          {moment.stats && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/20 rounded-full border border-secondary/30">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">{moment.stats}</span>
            </div>
          )}
        </div>
      </div>

      {/* Border glow */}
      <div className="absolute inset-0 rounded-3xl border border-secondary/20 pointer-events-none" />
    </motion.div>
  );
};

const JourneyTimeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.children[0]?.clientWidth || 600;
    const newIndex = direction === "left"
      ? Math.max(0, activeIndex - 1)
      : Math.min(journeyMoments.length - 1, activeIndex + 1);
    setActiveIndex(newIndex);
    scrollRef.current.scrollTo({
      left: newIndex * (cardWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Title */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">4D Experience</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground">
            Journey Through Glory
          </h2>
          <p className="text-primary-foreground/40 text-sm mt-3 max-w-xl mx-auto">
            Travel through time and relive the greatest moments in Real Madrid history
          </p>
        </motion.div>
      </div>

      {/* Timeline dots */}
      <div className="flex items-center justify-center gap-1 md:gap-2 mb-8 px-4 overflow-x-auto">
        {journeyMoments.map((moment, i) => (
          <button
            key={moment.year}
            onClick={() => {
              setActiveIndex(i);
              scrollRef.current?.scrollTo({
                left: i * ((scrollRef.current.children[0]?.clientWidth || 600) + 24),
                behavior: "smooth",
              });
            }}
            className={`flex flex-col items-center gap-1 transition-all duration-300 px-2 py-1 rounded-lg ${
              i === activeIndex ? "opacity-100" : "opacity-40 hover:opacity-70"
            }`}
          >
            <div className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === activeIndex ? "bg-secondary gold-glow scale-125" : "bg-primary-foreground/30"
            }`} />
            <span className="text-[9px] font-bold text-primary-foreground/70 whitespace-nowrap">{moment.year}</span>
          </button>
        ))}
      </div>

      {/* Scrollable cards */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 px-4 md:px-8 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        onScroll={() => {
          if (!scrollRef.current) return;
          const cardWidth = scrollRef.current.children[0]?.clientWidth || 600;
          const newIndex = Math.round(scrollRef.current.scrollLeft / (cardWidth + 24));
          if (newIndex !== activeIndex) setActiveIndex(newIndex);
        }}
      >
        {journeyMoments.map((moment, i) => (
          <JourneyCard key={moment.year} moment={moment} isActive={i === activeIndex} />
        ))}
      </div>

      {/* Navigation arrows */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          onClick={() => scroll("left")}
          disabled={activeIndex === 0}
          className="w-12 h-12 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 disabled:opacity-30 transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="text-sm font-serif text-primary-foreground/50">
          {activeIndex + 1} / {journeyMoments.length}
        </span>
        <button
          onClick={() => scroll("right")}
          disabled={activeIndex === journeyMoments.length - 1}
          className="w-12 h-12 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 disabled:opacity-30 transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default JourneyTimeline;
