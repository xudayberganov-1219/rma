import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import FormationPitch from "@/components/squad/FormationPitch";
import PlayerProfile from "@/components/squad/PlayerProfile";
import { playersExtended, nachoData, type PlayerExtended } from "@/data/extendedData";
import { Card } from "@/components/ui/card";

const positions = ["All", "Goalkeeper", "Defender", "Midfielder", "Forward"];
const formationOptions = ["4-3-3", "4-4-2"];

const Squad = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerExtended | null>(null);
  const [formation, setFormation] = useState("4-3-3");
  const [viewMode, setViewMode] = useState<"formation" | "grid">("formation");
  const [filter, setFilter] = useState("All");

  const allPlayers = [...playersExtended, nachoData];
  const filtered = filter === "All" ? allPlayers : allPlayers.filter((p) => p.position === filter);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">The Team</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">First Team Squad</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>

          {/* View toggle & Formation selector */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={viewMode === "formation" ? "default" : "outline"}
                onClick={() => setViewMode("formation")}
                className={`rounded-xl text-xs ${viewMode === "formation" ? "bg-secondary text-secondary-foreground hover:bg-secondary/90" : "border-primary-foreground/20 text-primary-foreground/60 hover:text-primary-foreground"}`}
              >
                <span className="material-icons-round text-sm mr-1">stadium</span> Formation View
              </Button>
              <Button
                size="sm"
                variant={viewMode === "grid" ? "default" : "outline"}
                onClick={() => setViewMode("grid")}
                className={`rounded-xl text-xs ${viewMode === "grid" ? "bg-secondary text-secondary-foreground hover:bg-secondary/90" : "border-primary-foreground/20 text-primary-foreground/60 hover:text-primary-foreground"}`}
              >
                <span className="material-icons-round text-sm mr-1">grid_view</span> Grid View
              </Button>
            </div>

            {viewMode === "formation" && (
              <div className="flex gap-2">
                {formationOptions.map((f) => (
                  <Button
                    key={f}
                    size="sm"
                    variant={formation === f ? "default" : "outline"}
                    onClick={() => setFormation(f)}
                    className={`rounded-xl text-xs ${formation === f ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90" : "border-primary-foreground/20 text-primary-foreground/60 hover:text-primary-foreground"}`}
                  >
                    {f}
                  </Button>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Formation View */}
      {viewMode === "formation" && (
        <section className="py-14 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <FormationPitch
              formation={formation}
              onPlayerClick={(player) => setSelectedPlayer(player)}
            />
            <p className="text-center text-xs text-muted-foreground mt-6">Click on a player to view their full scouting profile</p>
          </div>
        </section>
      )}

      {/* Grid View */}
      {viewMode === "grid" && (
        <section className="py-14 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex gap-2 mb-10 flex-wrap">
              {positions.map((pos) => (
                <Button
                  key={pos}
                  variant={filter === pos ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(pos)}
                  className={`rounded-xl transition-all duration-300 ${filter === pos ? "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md" : "hover:border-secondary/50"}`}
                >
                  {pos === "All" ? "All Positions" : `${pos}s`}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
              <AnimatePresence mode="wait">
                {filtered.map((player, i) => (
                  <motion.div
                    key={player.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Card
                      className="overflow-hidden border-0 premium-shadow hover:premium-shadow-lg transition-all duration-500 cursor-pointer group rounded-2xl"
                      onClick={() => setSelectedPlayer(player)}
                    >
                      <div className="relative h-64 md:h-72 overflow-hidden bg-gradient-to-b from-muted to-muted/60">
                        <img
                          src={player.image}
                          alt={player.name}
                          className="w-full h-full object-contain object-bottom group-hover:scale-110 transition-transform duration-700 ease-out pt-4"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <span className="text-4xl font-serif font-bold text-gradient-gold">#{player.number}</span>
                          <h3 className="text-sm font-semibold text-primary-foreground mt-1">{player.name}</h3>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/50 mt-0.5">{player.position}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* Player Profile Modal */}
      <AnimatePresence>
        {selectedPlayer && (
          <PlayerProfile player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Squad;
