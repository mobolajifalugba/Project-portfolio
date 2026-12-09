import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Code2, Server, Database } from 'lucide-react';

const specialties = [
  { icon: Code2, title: "LLM Applications", desc: "Building RAG systems, agents, and conversational interfaces" },
  { icon: Server, title: "MLOps & Cloud AI", desc: "Deploying and scaling models on Azure, Vertex AI, and AWS" },
  { icon: Database, title: "Data & BI", desc: "Transforming raw data into predictive dashboards and insights" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-blue-400/20 rounded-2xl blur-2xl -z-10"></div>
              <div className="bg-card border border-border p-8 rounded-2xl relative z-10 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <span className="text-2xl font-bold font-mono text-primary">MF</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-display">Mobolaji Falugba</h3>
                    <p className="text-primary font-mono text-sm">Senior AI Engineer</p>
                  </div>
                </div>
                
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I am a Senior AI Engineer and Solutions Architect with a track record of transforming complex technical challenges into production-ready enterprise solutions. I don't just train models—I build complete, intelligent systems that drive business value.
                  </p>
                  <p>
                    Currently serving as a Senior AI Engineer at Ziti Group and Founder of Brimy AI Labs, I specialize in Generative AI, LLMs, AI Agents, and MLOps. My expertise bridges the gap between raw data and actionable intelligence, whether through predictive analytics, autonomous workflows, or client-side AI processing.
                  </p>
                  <p>
                    I design architectures that scale, using tools like FastAPI, LangChain, Flowise, n8n, and Cloud AI platforms to deliver precise, robust, and secure applications.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2 space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Engineering Intelligence. <br/><span className="text-primary">Delivering Value.</span></h2>
              <p className="text-muted-foreground text-lg">My approach combines rigorous machine learning fundamentals with modern software engineering practices.</p>
            </div>

            <div className="grid gap-4">
              {specialties.map((spec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card className="bg-background border-border/50 hover:border-primary/50 transition-colors">
                    <CardContent className="p-4 flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary">
                        <spec.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{spec.title}</h4>
                        <p className="text-sm text-muted-foreground">{spec.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                "Generative AI", "RAG Systems", "Workflow Automation", "Predictive Analytics"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
