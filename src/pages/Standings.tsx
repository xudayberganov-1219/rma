import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { standings } from "@/data/mockData";

const Standings = () => {
  return (
    <Layout>
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">2025-26 Season</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">La Liga Standings</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl border premium-shadow overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary/5 hover:bg-primary/5">
                  <TableHead className="w-14 text-center font-bold text-xs uppercase tracking-wider">#</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider">Club</TableHead>
                  <TableHead className="text-center font-bold text-xs uppercase tracking-wider">P</TableHead>
                  <TableHead className="text-center font-bold text-xs uppercase tracking-wider">W</TableHead>
                  <TableHead className="text-center font-bold text-xs uppercase tracking-wider">D</TableHead>
                  <TableHead className="text-center font-bold text-xs uppercase tracking-wider">L</TableHead>
                  <TableHead className="text-center font-bold text-xs uppercase tracking-wider">GD</TableHead>
                  <TableHead className="text-center font-bold text-xs uppercase tracking-wider">Pts</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {standings.map((team, i) => (
                  <motion.tr
                    key={team.team}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`border-b transition-all duration-300 ${
                      team.isHighlighted
                        ? "bg-secondary/8 font-semibold border-l-4 border-l-secondary hover:bg-secondary/12"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <TableCell className="text-center font-bold text-sm">{team.position}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[9px] font-bold ${
                          team.isHighlighted ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
                        }`}>
                          {team.team.substring(0, 2).toUpperCase()}
                        </div>
                        <span className={team.isHighlighted ? "text-foreground font-bold" : "text-foreground"}>
                          {team.team}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-sm">{team.played}</TableCell>
                    <TableCell className="text-center text-sm">{team.won}</TableCell>
                    <TableCell className="text-center text-sm">{team.drawn}</TableCell>
                    <TableCell className="text-center text-sm">{team.lost}</TableCell>
                    <TableCell className={`text-center text-sm font-medium ${team.gd > 0 ? 'text-green-600' : team.gd < 0 ? 'text-destructive' : ''}`}>
                      {team.gd > 0 ? `+${team.gd}` : team.gd}
                    </TableCell>
                    <TableCell className="text-center font-bold text-sm">{team.points}</TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Standings;
