import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin, Github, Send, Download, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);
    try {
      const response = await fetch('https://formsubmit.co/ajax/Akannifalugba@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `Portfolio Contact: ${formData.subject}`,
          _template: 'table',
        }),
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-muted/20 -z-10 hidden lg:block"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 font-display">Let's build something <span className="text-primary">intelligent.</span></h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-lg">
              Whether you need an enterprise AI solution, a predictive ML model, or technical leadership for your data team.
            </p>
            
            <div className="space-y-6 mb-12">
              <a href="mailto:Akannifalugba@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-mono">Email</div>
                  <div className="text-lg font-medium group-hover:text-primary transition-colors">Akannifalugba@gmail.com</div>
                </div>
              </a>
              
              <a href="https://www.linkedin.com/in/mobolaji-falugba" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-mono">LinkedIn</div>
                  <div className="text-lg font-medium group-hover:text-primary transition-colors">mobolaji-falugba</div>
                </div>
              </a>
              
              <a href="https://github.com/mobolajifalugba" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-mono">GitHub</div>
                  <div className="text-lg font-medium group-hover:text-primary transition-colors">@mobolajifalugba</div>
                </div>
              </a>
            </div>
            
            <Button size="lg" className="w-fit gap-2" asChild>
              <a href={`${import.meta.env.BASE_URL}Mobolaji_Falugba_Resume.pdf`} download="Mobolaji_Falugba_Resume.pdf">
                <Download className="h-4 w-4" />
                Download Full Resume
              </a>
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <Card className="bg-card shadow-2xl border-border/50">
              <CardContent className="p-8 md:p-10">
                <h3 className="text-2xl font-bold mb-6 font-display">Send a message</h3>
                
                {submitted ? (
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">Message Sent</h4>
                    <p className="text-muted-foreground">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                    <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>Send Another</Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        Something went wrong. Please try emailing directly at Akannifalugba@gmail.com
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">Name</label>
                        <input 
                          type="text" 
                          id="name" 
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full h-11 px-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow" 
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                        <input 
                          type="email" 
                          id="email" 
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full h-11 px-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow" 
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                      <input 
                        type="text" 
                        id="subject" 
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full h-11 px-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow" 
                        placeholder="Opportunity / Collaboration"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">Message</label>
                      <textarea 
                        id="message" 
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full p-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-none" 
                        placeholder="Tell me about your project..."
                      ></textarea>
                    </div>
                    
                    <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>Sending...</>
                      ) : (
                        <>Send Message <Send className="h-4 w-4" /></>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
