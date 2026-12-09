import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, Network, LayoutTemplate, Database } from 'lucide-react';
import {
  SiPython, SiTensorflow, SiPytorch, SiDocker, SiFastapi, SiPostgresql, 
  SiGooglecloud, SiPandas, SiScikitlearn, SiMongodb, SiNumpy, SiGithubactions
} from 'react-icons/si';

const skillCategories = [
  {
    title: "AI Engineering",
    icon: BrainCircuit,
    skills: ["Python", "LangChain", "LlamaIndex", "Flowise", "OpenAI", "Gemini", "Azure AI Foundry", "Prompt Engineering", "RAG", "AI Agents", "MCP", "Copilot Studio"]
  },
  {
    title: "Machine Learning",
    icon: Network,
    skills: ["Scikit-learn", "TensorFlow", "PyTorch", "Feature Engineering", "Model Deployment", "K-Means", "Logistic Regression", "Classification", "Regression", "Model Evaluation"]
  },
  {
    title: "MLOps",
    icon: LayoutTemplate,
    skills: ["Docker", "FastAPI", "GitHub Actions", "CI/CD", "Azure ML", "Vertex AI", "REST APIs", "Cloud Deployment"]
  },
  {
    title: "Data Engineering & BI",
    icon: Database,
    skills: ["SQL", "Power BI", "Tableau", "Pandas", "NumPy", "PostgreSQL", "MongoDB", "BigQuery"]
  }
];

const techLogos = [
  { Icon: SiPython, name: "Python" },
  { Icon: SiTensorflow, name: "TensorFlow" },
  { Icon: SiPytorch, name: "PyTorch" },
  { Icon: SiDocker, name: "Docker" },
  { Icon: SiFastapi, name: "FastAPI" },
  { Icon: SiScikitlearn, name: "Scikit-Learn" },
  { Icon: SiPandas, name: "Pandas" },
  { Icon: SiPostgresql, name: "PostgreSQL" },
  { Icon: SiGooglecloud, name: "Vertex AI" },
  { Icon: SiMongodb, name: "MongoDB" },
  { Icon: SiNumpy, name: "NumPy" },
  { Icon: SiGithubactions, name: "CI/CD" },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-display"
          >
            Technical Expertise
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Comprehensive expertise across the entire AI lifecycle—from data engineering and model training to scalable deployment and conversational agents.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="glass-card h-full border-border/50">
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <category.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-secondary/50 hover:bg-secondary/80 text-sm font-normal py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tech Marquee */}
        <div className="w-full overflow-hidden relative flex flex-col items-center">
          <p className="text-sm font-mono text-muted-foreground mb-8 uppercase tracking-widest">Technologies & Frameworks</p>
          
          <div className="relative flex w-full max-w-6xl overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-background before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-20 after:bg-gradient-to-l after:from-background after:to-transparent">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
              className="flex gap-12 md:gap-20 items-center whitespace-nowrap px-4"
            >
              {/* Double the array for seamless looping */}
              {[...techLogos, ...techLogos].map((tech, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 group opacity-50 hover:opacity-100 transition-opacity">
                  <tech.Icon className="h-10 w-10 md:h-12 md:w-12 text-foreground group-hover:text-primary transition-colors" />
                  <span className="text-xs font-mono">{tech.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
