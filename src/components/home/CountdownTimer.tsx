import { useState, useEffect } from "react";

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex gap-3 md:gap-5">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="text-center">
          <div className="bg-primary-foreground/8 glass-effect border border-primary-foreground/10 rounded-2xl px-4 py-3 md:px-6 md:py-4 min-w-[64px]">
            <span className="text-3xl md:text-5xl font-bold text-primary-foreground font-sans tabular-nums">
              {String(value).padStart(2, "0")}
            </span>
          </div>
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-primary-foreground/40 mt-2 block font-medium">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
