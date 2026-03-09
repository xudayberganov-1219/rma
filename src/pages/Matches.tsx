import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { upcomingMatches, pastMatches } from "@/data/mockData";

const competitionColors: Record<string, string> = {
  "La Liga": "bg-secondary text-secondary-foreground",
  "Champions League": "bg-primary text-primary-foreground",
  "Copa del Rey": "bg-destructive text-destructive-foreground",
};

const MatchCard = ({ match, isPast = false, index = 0 }: { match: any; isPast?: boolean; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ once: true }}
  >
    <Card className="overflow-hidden border-0 premium-shadow hover:premium-shadow-lg transition-all duration-500 rounded-2xl group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-5">
          <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${competitionColors[match.competition] || "bg-muted text-muted-foreground"}`}>
            {match.competition}
          </span>
          {match.isLive && (
            <span className="flex items-center gap-2 text-xs font-bold text-destructive">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-destructive" />
              </span>
              LIVE
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center font-serif font-bold text-secondary text-sm shadow-sm">
              RM
            </div>
            <span className="font-semibold text-foreground text-sm">Real Madrid</span>
          </div>

          {isPast ? (
            <div className="text-center px-6 py-2 bg-muted rounded-xl">
              <span className="text-2xl font-bold font-serif text-foreground">
                {match.scoreHome} - {match.scoreAway}
              </span>
            </div>
          ) : (
            <span className="text-xs font-bold text-muted-foreground px-4 py-2 bg-muted rounded-full uppercase tracking-wider">vs</span>
          )}

          <div className="flex items-center gap-3 flex-1 justify-end">
            <span className="font-semibold text-foreground text-sm text-right">{match.opponent}</span>
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center overflow-hidden shadow-sm">
              <img src={match.opponentLogo} alt={match.opponent} className="w-8 h-8 object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Calendar size={13} /> {new Date(match.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
          <span className="flex items-center gap-1.5"><Clock size={13} /> {new Date(match.date).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}</span>
          <span className="flex items-center gap-1.5"><MapPin size={13} /> {match.stadium}</span>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const Matches = () => {
  const [filter, setFilter] = useState("All");
  const competitions = ["All", "La Liga", "Champions League", "Copa del Rey"];

  const filterMatches = (matches: any[]) =>
    filter === "All" ? matches : matches.filter((m) => m.competition === filter);

  return (
    <Layout>
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Schedule</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">Matches & Results</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 mb-10 flex-wrap">
            {competitions.map((c) => (
              <Button
                key={c}
                variant={filter === c ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(c)}
                className={`rounded-xl transition-all duration-300 ${filter === c ? "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md" : "hover:border-secondary/50"}`}
              >
                {c}
              </Button>
            ))}
          </div>

          <Tabs defaultValue="upcoming">
            <TabsList className="mb-8 rounded-xl p-1">
              <TabsTrigger value="upcoming" className="rounded-lg">Upcoming</TabsTrigger>
              <TabsTrigger value="results" className="rounded-lg">Results</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              <div className="grid gap-5">
                {filterMatches(upcomingMatches).map((match, i) => (
                  <MatchCard key={match.id} match={match} index={i} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="results">
              <div className="grid gap-5">
                {filterMatches(pastMatches).map((match, i) => (
                  <MatchCard key={match.id} match={match} isPast index={i} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Matches;
