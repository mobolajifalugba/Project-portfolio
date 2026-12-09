import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Github, GitCommit, Star, GitBranch } from 'lucide-react';

interface GitHubStats {
  public_repos: number;
  followers: number;
  following: number;
  login: string;
  html_url: string;
}

export function GitHubActivity() {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/mobolajifalugba')
      .then(res => res.json())
      .then(data => {
        if (!data.message) {
          setStats(data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-24 bg-muted/20 border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-6"
        >
          <div className="p-4 bg-background rounded-full border border-border shadow-sm">
            <Github className="h-10 w-10 text-foreground" />
          </div>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold mb-4 font-display"
        >
          Open Source Contributions
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg mb-10"
        >
          Active contributor to the AI and data science ecosystem. Check out my latest repositories, experiments, and model deployments.
        </motion.p>

        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : stats ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            <Card className="bg-background">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                <GitCommit className="h-6 w-6 text-primary mb-2" />
                <div className="text-3xl font-bold font-mono">{stats.public_repos}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Repositories</div>
              </CardContent>
            </Card>
            <Card className="bg-background">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                <Star className="h-6 w-6 text-primary mb-2" />
                <div className="text-3xl font-bold font-mono">{stats.followers}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Followers</div>
              </CardContent>
            </Card>
            <Card className="bg-background">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                <GitBranch className="h-6 w-6 text-primary mb-2" />
                <div className="text-3xl font-bold font-mono">200+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Commits this year</div>
              </CardContent>
            </Card>
            <a href={stats.html_url} target="_blank" rel="noopener noreferrer" className="block h-full">
              <Card className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors h-full flex items-center justify-center cursor-pointer border-transparent">
                <CardContent className="p-6 flex flex-col items-center justify-center text-center w-full">
                  <Github className="h-8 w-8 mb-2" />
                  <div className="font-bold">Follow on GitHub</div>
                </CardContent>
              </Card>
            </a>
          </motion.div>
        ) : (
          <div className="text-muted-foreground">Unable to fetch GitHub stats at the moment.</div>
        )}
      </div>
    </section>
  );
}
