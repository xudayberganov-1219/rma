import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { playersExtended, nachoData, type PlayerExtended } from "@/data/extendedData";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, Legend,
} from "recharts";
import { TrendingUp, Target, Zap, Award } from "lucide-react";

const allPlayers = [...playersExtended, nachoData];

const PlayerAnalytics = () => {
  const [selectedId, setSelectedId] = useState(9); // Mbappé default
  const player = allPlayers.find((p) => p.id === selectedId) || allPlayers[0];

  // Top scorers data
  const topScorers = [...allPlayers]
    .filter(p => p.position !== "Goalkeeper")
    .sort((a, b) => b.goals - a.goals)
    .slice(0, 6);

  // Comparison data
  const comparisonPlayers = allPlayers.filter(p =>
    ["Forward", "Midfielder"].includes(p.position) && p.id !== 1
  );

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Data & Intelligence</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">Player Analytics</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Player selector */}
      <section className="py-6 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {allPlayers.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl whitespace-nowrap text-sm transition-all flex-shrink-0 ${
                  selectedId === p.id
                    ? "bg-secondary text-secondary-foreground font-bold shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <img src={p.image} alt="" className="w-6 h-6 rounded-full object-cover object-top" />
                {p.name.split(" ").pop()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main analytics content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 space-y-8">
          {/* Player header */}
          <div className="flex items-center gap-4">
            <img src={player.image} alt={player.name} className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-secondary/30" />
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground">{player.name}</h2>
              <p className="text-sm text-muted-foreground">{player.position} • #{player.number} • {player.flag}</p>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Target, label: "Goals", value: player.goals, color: "text-secondary" },
              { icon: Zap, label: "Assists", value: player.assists, color: "text-green-500" },
              { icon: TrendingUp, label: "xG", value: player.xG.toFixed(1), color: "text-blue-500" },
              { icon: Award, label: "Pass Acc.", value: `${player.passAccuracy}%`, color: "text-purple-500" },
            ].map((kpi) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-2xl p-5 premium-shadow border border-border/50"
              >
                <kpi.icon size={18} className={kpi.color} />
                <p className="text-3xl font-serif font-bold text-gradient-gold mt-2">{kpi.value}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{kpi.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Radar */}
            <div className="bg-card rounded-2xl p-6 premium-shadow border border-border/50">
              <h3 className="font-serif font-bold text-foreground mb-4">Performance Radar</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={player.radarStats}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="label" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Radar dataKey="value" stroke="hsl(var(--secondary))" fill="hsl(var(--secondary))" fillOpacity={0.25} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Season trend line */}
            <div className="bg-card rounded-2xl p-6 premium-shadow border border-border/50">
              <h3 className="font-serif font-bold text-foreground mb-4">Season Performance Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={player.seasonStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="season" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px" }} />
                  <Legend />
                  <Line type="monotone" dataKey="goals" stroke="hsl(var(--secondary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--secondary))" }} name="Goals" />
                  <Line type="monotone" dataKey="assists" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} name="Assists" />
                  <Line type="monotone" dataKey="appearances" stroke="hsl(var(--muted-foreground))" strokeWidth={1} strokeDasharray="5 5" dot={false} name="Apps" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Scorers */}
          <div className="bg-card rounded-2xl p-6 premium-shadow border border-border/50">
            <h3 className="font-serif font-bold text-foreground mb-4">Top Scorers This Season</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topScorers.map(p => ({ name: p.name.split(" ").pop(), goals: p.goals, assists: p.assists }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px" }} />
                <Bar dataKey="goals" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Goals" />
                <Bar dataKey="assists" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Assists" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Career Timeline */}
          <div className="bg-card rounded-2xl p-6 premium-shadow border border-border/50">
            <h3 className="font-serif font-bold text-foreground mb-4">Career Path</h3>
            <div className="relative pl-6 border-l-2 border-secondary/30 space-y-3">
              {player.careerHistory.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-secondary border-2 border-card" />
                  <div className="bg-muted rounded-xl p-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-semibold text-foreground text-sm">{entry.club}</span>
                      <span className="text-xs text-muted-foreground">{entry.period}</span>
                    </div>
                    {entry.fee && <span className="text-[10px] text-secondary font-bold">{entry.fee}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PlayerAnalytics;
