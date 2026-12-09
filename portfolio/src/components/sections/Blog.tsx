import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const posts = [
  {
    title: "Architecting Enterprise RAG Systems: Beyond the Basics",
    excerpt: "Exploring advanced retrieval strategies, semantic routing, and chunking optimization for production LLM applications.",
    date: "Coming Soon",
    category: "LLM Architecture"
  },
  {
    title: "Deploying FastAPI Models on Vertex AI",
    excerpt: "A comprehensive guide to containerizing and deploying high-performance machine learning APIs on Google Cloud.",
    date: "Coming Soon",
    category: "MLOps"
  }
];

export function Blog() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-4 font-display flex items-center gap-3"
            >
              <BookOpen className="h-8 w-8 text-primary" /> AI Insights & Research
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg max-w-2xl"
            >
              Thoughts on machine learning engineering, agentic systems, and building AI products.
            </motion.p>
          </div>
          <Button variant="outline" className="shrink-0" disabled>
            View All Posts
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="h-full bg-muted/10 border-border/50 hover:bg-muted/30 transition-colors group cursor-not-allowed">
                <CardContent className="p-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">
                      {post.date}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center text-sm font-medium text-muted-foreground">
                    Read Article <ArrowRight className="h-4 w-4 ml-1 opacity-50" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
