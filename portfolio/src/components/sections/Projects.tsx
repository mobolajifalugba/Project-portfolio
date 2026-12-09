import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink, ChevronLeft, ChevronRight, CheckCircle2, X, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// --- DATA ---
const spotlightProjects = [
  {
    id: "p1",
    title: "AI-Powered HR Intel",
    category: "Enterprise AI Analytics Platform",
    overview: "HRIntel is an enterprise-grade HR analytics platform that transforms raw employee CSV and Excel data into actionable workforce intelligence. Auto-generates executive dashboards, predictive attrition insights, KPI tracking, workforce trends, and AI-style business recommendations directly in the browser without external APIs. Empowers HR leaders to make faster, data-driven workforce decisions while protecting sensitive employee data through client-side processing.",
    businessValue: ["Automated workforce analytics", "Predictive attrition insights", "Executive KPI dashboards", "AI-generated recommendations", "Zero external API dependency"],
    tech: ["React", "TypeScript", "Machine Learning", "Power BI principles", "CSV Processing"],
    github: "https://github.com/mobolajifalugba/Human-Resource-Insight",
    liveDemo: "https://crystalbankhrintel.replit.app",
    thumbnail: "https://raw.githubusercontent.com/mobolajifalugba/Crystal-Bank-HR-Intel/main/Screenshot%20%28811%29.png",
    screenshots: ["https://raw.githubusercontent.com/mobolajifalugba/Crystal-Bank-HR-Intel/main/Screenshot%20%28811%29.png"]
  },
  {
    id: "p2",
    title: "AI Customer Assistant",
    category: "Conversational AI",
    overview: "Designed and deployed an AI-powered customer support assistant using Flowise that delivers intelligent, context-aware conversations for businesses. Leverages LLM orchestration, conversational memory, FAQ retrieval, and product knowledge to answer customer inquiries, maintain context, enforce business rules and guardrails, and provide accurate responses grounded in company-specific information.",
    businessValue: ["Reduced repetitive support requests", "Consistent customer responses", "Context-aware conversations", "Retrieval-based QA", "Enterprise-ready conversational AI"],
    tech: ["Flowise", "LLM", "Conversational Memory", "Knowledge Base", "Prompt Engineering", "Agentic AI"],
    liveDemo: "https://cloud.flowiseai.com/chatbot/74b918c9-58b1-43ec-acdc-bae11fd8ec22",
    customButtonLabel: "Launch AI Assistant",
    thumbnail: "https://raw.githubusercontent.com/mobolajifalugba/brimy-essential-customer-support-agent/main/Screenshot%20%28798%29.png",
    screenshots: ["https://raw.githubusercontent.com/mobolajifalugba/brimy-essential-customer-support-agent/main/Screenshot%20%28798%29.png"]
  },
  {
    id: "p3",
    title: "AI Bank Marketing Email Automation",
    category: "AI Automation",
    overview: "Designed and deployed an AI-powered customer marketing automation workflow using n8n that combines machine learning, intelligent orchestration, and Generative AI to personalize bank marketing campaigns at scale. The workflow ingests customer data, performs behavioral segmentation using K-Means clustering, classifies customers into meaningful marketing groups, generates personalized campaign content with an LLM, and delivers customized emails through Gmail.",
    businessValue: ["Reduced manual campaign creation by 85%", "Improved marketing targeting", "Automated customer segmentation", "Personalized AI-generated content", "End-to-end AI workflow automation"],
    tech: ["n8n", "Python", "K-Means", "LLM", "CSV Processing", "Gmail"],
    github: "https://github.com/mobolajifalugba/N8N-Automation-kmeans-api",
    thumbnail: "https://raw.githubusercontent.com/mobolajifalugba/N8N-Automation-kmeans-api/main/Screenshot%20(796).png",
    screenshots: ["https://raw.githubusercontent.com/mobolajifalugba/N8N-Automation-kmeans-api/main/Screenshot%20(796).png"]
  }
];

const gridProjects = [
  {
    id: "p4",
    title: "Heart Disease Prediction",
    category: "Healthcare AI",
    overview: "Supervised ML solution predicting heart disease likelihood using Logistic Regression on clinical data. Analyzes health indicators (age, blood pressure, cholesterol, heart rate, ECG results) to support early diagnosis and clinical decision-making.",
    businessValue: ["Early disease detection", "Data-driven clinical decisions", "Interpretable healthcare AI", "Strong predictive performance"],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Logistic Regression"],
    github: "https://github.com/mobolajifalugba/Heart-Disease-Predictions-using-Supervised-Machine-Learning",
    thumbnail: "/thumbnails/heart-disease.jpg",
    screenshots: [
      "https://raw.githubusercontent.com/mobolajifalugba/Heart-Disease-Predictions-using-Supervised-Machine-Learning/main/Screenshot%20%28807%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Heart-Disease-Predictions-using-Supervised-Machine-Learning/main/Screenshot%20%28808%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Heart-Disease-Predictions-using-Supervised-Machine-Learning/main/Screenshot%20%28809%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Heart-Disease-Predictions-using-Supervised-Machine-Learning/main/Screenshot%20%28810%29.png"
    ]
  },
  {
    id: "p5",
    title: "Customer Churn Prediction",
    category: "Predictive Analytics",
    overview: "Supervised ML solution predicting customer churn by analyzing historical behavior and engagement patterns. Identifies high-risk customers to enable targeted retention strategies and improve long-term loyalty.",
    businessValue: ["Early churn identification", "Improved retention strategies", "Reduced acquisition costs", "Data-driven decisions"],
    tech: ["Python", "Scikit-learn", "Pandas", "Classification"],
    github: "https://github.com/mobolajifalugba/Customer-churn-prediction-using-Supervised-machine-learning",
    thumbnail: "/thumbnails/customer-churn.jpg",
    screenshots: [
      "https://raw.githubusercontent.com/mobolajifalugba/Customer-churn-prediction-using-Supervised-machine-learning/main/Screenshot%20%28804%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Customer-churn-prediction-using-Supervised-machine-learning/main/Screenshot%20%28805%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Customer-churn-prediction-using-Supervised-machine-learning/main/Screenshot%20%28806%29.png"
    ]
  },
  {
    id: "p6",
    title: "Flight Delay Prediction",
    category: "Predictive AI",
    overview: "Supervised ML model predicting flight delays using historical aviation and operational data. Analyzes delay-influencing patterns to help airlines improve scheduling efficiency, optimize resource allocation, and enhance passenger experience.",
    businessValue: ["Improved operational planning", "Enhanced scheduling efficiency", "Better passenger experience", "Predictive operational intelligence"],
    tech: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
    github: "https://github.com/mobolajifalugba/Flight-delay-Prediction-using-supervised-machine-learning",
    thumbnail: "/thumbnails/flight-delay.jpg",
    screenshots: [
      "https://raw.githubusercontent.com/mobolajifalugba/Flight-delay-Prediction-using-supervised-machine-learning/main/Screenshot%20%28799%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Flight-delay-Prediction-using-supervised-machine-learning/main/Screenshot%20%28800%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Flight-delay-Prediction-using-supervised-machine-learning/main/Screenshot%20%28801%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Flight-delay-Prediction-using-supervised-Machine-learning/main/Screenshot%20%28803%29.png"
    ]
  },
  {
    id: "p7",
    title: "Retail Store Return Analytics",
    category: "Business Intelligence",
    overview: "Interactive Tableau analytics solution exploring customer return behavior, product performance, and operational trends. Uncovers root causes of product returns to help retail businesses optimize inventory planning, improve customer satisfaction, and increase profitability.",
    businessValue: ["Reduced product returns", "Improved inventory management", "Better customer insights", "Executive decision support"],
    tech: ["Tableau", "SQL", "Analytics"],
    github: "https://github.com/mobolajifalugba/Retail-Store-Return-Analysis-with-Tableau",
    thumbnail: "/thumbnails/retail-analytics.jpg",
    screenshots: ["https://raw.githubusercontent.com/mobolajifalugba/Retail-Store-Return-Analysis-with-Tableau/main/Delur%20Return%20Dashboard.png"]
  },
  {
    id: "p8",
    title: "Web Scraping & Data Engineering Pipeline",
    category: "Data Engineering",
    overview: "Automated web scraping and data engineering pipeline extracting product information, images, pricing, and metadata from an online retail platform. Cleans, structures, and exports data to CSV/Excel while generating visual summaries for downstream analytics.",
    businessValue: ["Automated data collection", "Reduced manual effort", "Structured analytics-ready datasets", "Accelerated business reporting"],
    tech: ["Python", "BeautifulSoup", "Pandas", "CSV", "Data Engineering"],
    github: "https://github.com/mobolajifalugba/WebScraping-Veyfeed",
    thumbnail: "/thumbnails/web-scraping.jpg",
    screenshots: [
      "https://raw.githubusercontent.com/mobolajifalugba/WebScraping-Veyfeed/main/Screenshot%20%28814%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/WebScraping-Veyfeed/main/Screenshot%20%28813%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/WebScraping-Veyfeed/main/Screenshot%20%28812%29.png"
    ]
  },
  {
    id: "p9",
    title: "Bank Fraud Detection using SQL",
    category: "Fraud Analytics",
    overview: "SQL-based fraud detection solution analyzing transactional banking data to identify suspicious financial activities. Applies advanced SQL queries, anomaly detection techniques, and transaction monitoring logic to uncover potential fraud.",
    businessValue: ["Faster fraud detection", "Improved financial security", "Enhanced transaction monitoring", "Data-driven fraud investigation"],
    tech: ["SQL", "PostgreSQL", "Analytics"],
    github: "https://github.com/mobolajifalugba/Bank-fraud-detection-using-SQL",
    thumbnail: "/thumbnails/fraud-detection.jpg",
    screenshots: [
      "https://raw.githubusercontent.com/mobolajifalugba/Bank-fraud-detection-using-SQL/main/Screenshot%20%28815%29.png",
      "https://raw.githubusercontent.com/mobolajifalugba/Bank-fraud-detection-using-SQL/main/Screenshot%20%28816%29.png"
    ]
  }
];

type Project = (typeof spotlightProjects)[0] | (typeof gridProjects)[0];

// --- IMAGE GALLERY ---
const ImageGallery = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (!images || images.length === 0) return null;

  return (
    <div className="relative group flex flex-col items-center">
      <div className="relative w-full overflow-hidden rounded-lg bg-black/10 flex items-center justify-center min-h-[200px]">
        <img
          src={images[currentIndex]}
          alt={`Screenshot ${currentIndex + 1}`}
          className="w-full h-auto max-h-[50vh] object-contain"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={() => setCurrentIndex(c => (c > 0 ? c - 1 : images.length - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-primary text-white p-2 rounded-full transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setCurrentIndex(c => (c < images.length - 1 ? c + 1 : 0))}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-primary text-white p-2 rounded-full transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto p-1 w-full justify-center">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`flex-shrink-0 w-14 h-10 rounded overflow-hidden border-2 transition-all ${idx === currentIndex ? 'border-primary' : 'border-transparent opacity-50 hover:opacity-100'}`}
            >
              <img src={img} alt="Thumb" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// --- PROJECT DETAIL MODAL ---
const ProjectDetailModal = ({ project, open, onClose }: { project: Project | null; open: boolean; onClose: () => void }) => {
  if (!project) return null;
  return (
    <Dialog open={open} onOpenChange={v => !v && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-background border-border p-0">
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 pt-6 pb-4 bg-background border-b border-border/50">
          <div>
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 mb-2">{project.category}</Badge>
            <h2 className="text-2xl font-bold font-display">{project.title}</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors shrink-0 ml-4">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 pb-8 pt-6 space-y-8">
          {/* Screenshots */}
          <ImageGallery images={project.screenshots} />

          {/* Overview */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3">Overview</h3>
            <p className="text-foreground leading-relaxed">{project.overview}</p>
          </div>

          {/* Business Value */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3">Business Value</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.businessValue.map((val, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="text-xs font-mono bg-muted border border-border px-2 py-1 rounded-md">{t}</span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            {'liveDemo' in project && project.liveDemo && (
              <Button asChild className="gap-2">
                <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                  {'customButtonLabel' in project && project.customButtonLabel ? project.customButtonLabel : 'Live Demo'}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            )}
            {'github' in project && project.github && (
              <Button asChild variant="outline" className="gap-2">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" /> View Source
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// --- MAIN COMPONENT ---
export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-background">
      <ProjectDetailModal
        project={selectedProject}
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-display"
          >
            Featured Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl"
          >
            Production-grade systems driving real business outcomes. From intelligent HR platforms to predictive ML pipelines.
          </motion.p>
        </div>

        {/* SPOTLIGHT PROJECTS */}
        <div className="space-y-24 mb-24">
          {spotlightProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center`}
            >
              {/* Thumbnail — clickable to detail modal */}
              <div className="w-full lg:w-3/5 group cursor-pointer" onClick={() => setSelectedProject(project)}>
                <div className="relative rounded-2xl overflow-hidden border border-border/50 bg-muted/20 shadow-xl transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50">
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 backdrop-blur-sm">
                    <span className="flex items-center gap-2 text-white bg-primary/80 px-4 py-2 rounded-full text-sm font-medium">
                      <ArrowUpRight className="h-4 w-4" /> View Project Details
                    </span>
                  </div>
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-auto aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="w-full lg:w-2/5 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5">{project.category}</Badge>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold font-display mb-4">{project.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed line-clamp-4">
                  {project.overview}
                </p>

                <div className="mb-6 space-y-2">
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider font-mono">Business Value</h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {project.businessValue.slice(0, 3).map((val, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{val}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded-md border border-border">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button className="gap-2" onClick={() => setSelectedProject(project)}>
                    <ArrowUpRight className="h-4 w-4" /> View Details
                  </Button>
                  {'liveDemo' in project && project.liveDemo && (
                    <Button asChild variant="outline" className="gap-2">
                      <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                        {'customButtonLabel' in project && project.customButtonLabel ? project.customButtonLabel : 'Live Demo'}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  {'github' in project && project.github && (
                    <Button asChild variant="ghost" size="icon">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" title="Source Code">
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GRID PROJECTS */}
        <div className="mt-24">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-bold font-display">More Projects</h3>
            <div className="h-px bg-border flex-1 ml-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Card
                  className="h-full flex flex-col bg-card hover:bg-muted/20 transition-all border-border/50 group overflow-hidden cursor-pointer hover:border-primary/40 hover:shadow-lg"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="h-48 overflow-hidden relative border-b border-border/50 bg-muted">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="flex items-center gap-2 text-white bg-primary/80 px-3 py-1.5 rounded-full text-xs font-medium">
                        <ArrowUpRight className="h-3.5 w-3.5" /> View Details
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-6 flex-1 flex flex-col">
                    <Badge variant="secondary" className="w-fit mb-3 text-xs bg-primary/10 text-primary hover:bg-primary/20">{project.category}</Badge>
                    <h4 className="text-lg font-bold mb-2 font-display group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                      {project.overview}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.slice(0, 4).map(t => (
                        <span key={t} className="text-[10px] uppercase font-mono bg-background border border-border px-1.5 py-0.5 rounded text-muted-foreground">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 text-muted-foreground">+{project.tech.length - 4}</span>}
                    </div>

                    <div className="flex items-center gap-3 mt-auto pt-2 border-t border-border/50">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="text-sm flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Github className="h-4 w-4" /> Code
                        </a>
                      )}
                      <span className="text-sm flex items-center gap-1.5 text-primary font-medium ml-auto">
                        Details <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
