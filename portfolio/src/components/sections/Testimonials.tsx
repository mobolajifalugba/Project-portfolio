import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Mobolaji delivered exceptional data analytics and customer segmentation work that gave us clear, actionable insights into our community. His application of unsupervised machine learning transformed how we understand and serve our members. The depth of analysis was well beyond our expectations.",
    company: "Covenant Community Group (CCG)",
    initial: "C",
    engagement: "Data Analytics & Customer Segmentation"
  },
  {
    quote: "We brought Mobolaji in to lead AI training for our staff upskilling programme, and the results were outstanding. His ability to break down complex AI tools and ethics into practical, accessible knowledge left our team genuinely impressed. A rare combination of deep expertise and excellent communication.",
    company: "Shelf Drilling",
    initial: "S",
    engagement: "AI Tools & Ethics Training"
  },
  {
    quote: "Mobolaji facilitated a highly impactful workshop where our teams learned to go from ideas to working prototypes leveraging modern AI tools including Replit and Manus AI. The hands-on approach was exactly what we needed, and the energy in the room was electric. We've already seen staff applying what they learned.",
    company: "Sterling Bank Nigeria",
    initial: "SB",
    engagement: "AI Prototyping Workshop"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 font-display"
          >
            Client Endorsements
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            What organisations say about working with me.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full bg-background border-border/50 shadow-sm hover:shadow-md transition-shadow relative">
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="h-10 w-10 text-primary" />
                </div>
                <CardContent className="p-8 flex flex-col h-full">
                  <p className="text-muted-foreground italic mb-8 relative z-10 leading-relaxed flex-1">
                    "{test.quote}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                      {test.initial}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{test.company}</h4>
                      <p className="text-xs text-muted-foreground">{test.engagement}</p>
                    </div>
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
