import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    company: "Brimy AI Labs",
    role: "Founder",
    period: "2026 — Present",
    description: "Founded and leads an AI consultancy delivering enterprise-grade AI solutions across industries. Designs scalable LLM architectures, intelligent agentic workflows, and automated RAG systems for clients spanning finance, healthcare, and retail.",
    tech: ["Generative AI", "LLMs", "LangChain", "Cloud Architecture"]
  },
  {
    company: "Ziti Group",
    role: "Senior AI Engineer",
    period: "2025 — Present",
    description: "Spearheads the development of production-ready machine learning models and conversational AI assistants. Architects and deploys end-to-end MLOps pipelines, significantly reducing model deployment cycle times.",
    tech: ["Python", "FastAPI", "Docker", "Azure ML", "Flowise"]
  },
  {
    company: "10Alytics",
    role: "AI Engineer / Data Scientist",
    period: "2023 — 2025",
    description: "Designed robust machine learning models for classification and regression tasks. Implemented CI/CD pipelines for machine learning models and automated data validation checks for production reliability.",
    tech: ["Machine Learning", "Data Engineering", "CI/CD", "PostgreSQL"]
  },
  {
    company: "SimplifiedIQ",
    role: "MLOps / Data Scientist",
    period: "2020 — 2022",
    description: "Developed predictive analytics engines and customer behavioral models. Built data engineering pipelines processing millions of records for real-time dashboards and business intelligence reporting.",
    tech: ["Scikit-Learn", "Pandas", "SQL", "Tableau", "TensorFlow"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-display"
          >
            Professional Trajectory
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            A history of building and scaling data-driven products.
          </motion.p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-border"></div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-8px] md:left-1/2 md:transform md:-translate-x-1/2 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 shadow-[0_0_0_4px_var(--background)]"></div>
                
                {/* Content Box */}
                <div className={`w-full pl-8 md:pl-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <Card className="bg-card hover:border-primary/30 transition-colors shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                        <h3 className="text-xl font-bold font-display text-foreground">{exp.role}</h3>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-md w-fit">
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground mb-4 font-medium">
                        <Briefcase className="h-4 w-4" />
                        {exp.company}
                      </div>
                      
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map(t => (
                          <span key={t} className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground border border-border/50">
                            {t}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
