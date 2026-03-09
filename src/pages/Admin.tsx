import { motion } from "framer-motion";
import { FileText, Calendar, Users, Image, BarChart3, Settings, Lock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const adminModules = [
  { title: "News Manager", description: "Create, edit, and publish articles", icon: FileText, count: "24 articles" },
  { title: "Match Scheduler", description: "Add matches and enter results", icon: Calendar, count: "12 upcoming" },
  { title: "Player Database", description: "Manage player profiles and stats", icon: Users, count: "25 players" },
  { title: "Media Uploader", description: "Upload photos and videos", icon: Image, count: "156 files" },
  { title: "Analytics", description: "View site traffic and engagement", icon: BarChart3, count: "12.4K visits" },
  { title: "Settings", description: "Platform configuration", icon: Settings, count: "" },
];

const Admin = () => {
  return (
    <Layout>
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Management</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">Admin Dashboard</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
            <p className="text-primary-foreground/50 text-sm mt-4">Content Management System</p>
          </motion.div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminModules.map((module, i) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="border-0 premium-shadow hover:premium-shadow-lg transition-all duration-500 cursor-pointer group rounded-2xl">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: 3 }}
                        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary/15 to-secondary/5 flex items-center justify-center group-hover:from-secondary/25 group-hover:to-secondary/10 transition-all duration-500"
                      >
                        <module.icon size={24} className="text-secondary" />
                      </motion.div>
                      {module.count && (
                        <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full font-medium">{module.count}</span>
                      )}
                    </div>
                    <CardTitle className="font-serif text-lg mt-4">{module.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10 p-8 bg-muted/50 rounded-2xl border border-border/50 text-center"
          >
            <Lock size={24} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">
              This area requires admin authentication. Backend integration coming with Lovable Cloud.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Admin;
