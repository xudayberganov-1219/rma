import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image, Video } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { mediaGallery } from "@/data/mockData";

const Media = () => {
  const [filter, setFilter] = useState<"all" | "photo" | "video">("all");
  const [selectedMedia, setSelectedMedia] = useState<typeof mediaGallery[0] | null>(null);

  const filtered = filter === "all" ? mediaGallery : mediaGallery.filter((m) => m.type === filter);

  return (
    <Layout>
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Gallery</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">Media Gallery</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 mb-10">
            {[
              { key: "all" as const, label: "All", icon: null },
              { key: "photo" as const, label: "Photos", icon: Image },
              { key: "video" as const, label: "Videos", icon: Video },
            ].map(({ key, label, icon: Icon }) => (
              <Button
                key={key}
                variant={filter === key ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(key)}
                className={`rounded-xl transition-all duration-300 ${filter === key ? "bg-secondary text-secondary-foreground shadow-md" : "hover:border-secondary/50"}`}
              >
                {Icon && <Icon size={14} className="mr-1.5" />}
                {label}
              </Button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card
                    className="overflow-hidden border-0 premium-shadow hover:premium-shadow-lg cursor-pointer group rounded-2xl"
                    onClick={() => setSelectedMedia(item)}
                  >
                    <div className="relative h-60 overflow-hidden">
                      <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      {item.type === "video" && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-14 h-14 rounded-full bg-secondary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 shadow-lg"
                          >
                            <Video size={22} className="text-secondary-foreground ml-0.5" />
                          </motion.div>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.season} • {item.competition}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-2xl">
          {selectedMedia && (
            <img src={selectedMedia.url} alt={selectedMedia.title} className="w-full h-auto" />
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Media;
