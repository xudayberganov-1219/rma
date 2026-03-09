import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, MessageSquare, Share2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { polls } from "@/data/mockData";

const FanZone = () => {
  const [votedPolls, setVotedPolls] = useState<Set<number>>(new Set());
  const [comments] = useState([
    { id: 1, user: "Madridista_93", text: "¡Hala Madrid! Best team in the world 🤍", likes: 45, time: "2h ago" },
    { id: 2, user: "CampoBlanco", text: "Mbappé is on another level this season 🔥", likes: 32, time: "4h ago" },
    { id: 3, user: "RM_Forever", text: "Can't wait for El Clásico! We're going to dominate!", likes: 28, time: "6h ago" },
    { id: 4, user: "Bernabeu_Nights", text: "The atmosphere at the new Bernabéu is absolutely incredible 🏟️", likes: 51, time: "8h ago" },
  ]);

  const handleVote = (pollId: number) => {
    setVotedPolls((prev) => new Set([...prev, pollId]));
  };

  return (
    <Layout>
      <section className="pt-28 pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary/80 mb-2 block">Community</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-3">Fan Zone</h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Polls */}
            <div>
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-1 block">Vote Now</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Polls</h2>
              </div>
              <div className="space-y-6">
                {polls.map((poll, pollIndex) => (
                  <motion.div
                    key={poll.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: pollIndex * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <Card className="border-0 premium-shadow rounded-2xl hover:premium-shadow-lg transition-all duration-500">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-foreground mb-5 text-lg">{poll.question}</h3>
                        <div className="space-y-3">
                          {poll.options.map((option) => {
                            const percentage = Math.round((option.votes / poll.totalVotes) * 100);
                            return (
                              <motion.button
                                key={option.text}
                                whileHover={{ scale: votedPolls.has(poll.id) ? 1 : 1.01 }}
                                whileTap={{ scale: votedPolls.has(poll.id) ? 1 : 0.99 }}
                                onClick={() => handleVote(poll.id)}
                                disabled={votedPolls.has(poll.id)}
                                className="w-full text-left p-3 rounded-xl hover:bg-muted/50 transition-colors"
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-foreground">{option.text}</span>
                                  {votedPolls.has(poll.id) && (
                                    <span className="text-xs font-bold text-secondary">{percentage}%</span>
                                  )}
                                </div>
                                <Progress
                                  value={votedPolls.has(poll.id) ? percentage : 0}
                                  className="h-2 rounded-full"
                                />
                              </motion.button>
                            );
                          })}
                        </div>
                        <p className="text-xs text-muted-foreground mt-4 font-medium">
                          {poll.totalVotes.toLocaleString()} votes
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div>
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary mb-1 block">Discuss</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Fan Comments</h2>
              </div>
              <div className="space-y-4">
                {comments.map((comment, i) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <Card className="border-0 premium-shadow rounded-2xl hover:premium-shadow-lg transition-all duration-500">
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center font-bold text-secondary text-xs">
                              {comment.user.charAt(0)}
                            </div>
                            <span className="font-semibold text-sm text-foreground">{comment.user}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="text-sm text-foreground mb-4 leading-relaxed">{comment.text}</p>
                        <div className="flex items-center gap-5">
                          {[
                            { icon: ThumbsUp, label: comment.likes.toString() },
                            { icon: MessageSquare, label: "Reply" },
                            { icon: Share2, label: "Share" },
                          ].map(({ icon: Icon, label }) => (
                            <button key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-secondary transition-colors duration-300">
                              <Icon size={14} /> {label}
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
                <Card className="border-dashed border-2 border-border premium-shadow-none rounded-2xl">
                  <CardContent className="p-8 text-center">
                    <p className="text-sm text-muted-foreground mb-4">Sign in to join the conversation</p>
                    <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-xl px-6 shadow-md" size="sm">
                      Sign In
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FanZone;
