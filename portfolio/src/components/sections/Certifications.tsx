import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certs = [
  {
    title: "LangChain Essentials",
    subtitle: "AI Engineering",
    issuer: "LangChain Academy",
    initials: "LC",
    year: "2024"
  },
  {
    title: "Full Stack Data Science",
    subtitle: "Certification Programme",
    issuer: "10Alytics Canada",
    initials: "10A",
    year: "2023"
  },
  {
    title: "SQL for Database Management",
    subtitle: "Professional Course",
    issuer: "Udemy",
    initials: "SQL",
    year: "2022"
  },
  {
    title: "Google Data Analytics",
    subtitle: "Professional Certificate",
    issuer: "Google",
    initials: "G",
    year: "2022"
  },
  {
    title: "Business Analysis",
    subtitle: "Industry Training",
    issuer: "Brainnest Germany",
    initials: "BN",
    year: "2021"
  }
];

export function Certifications() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-14 gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-mono uppercase tracking-widest mb-2"
              style={{ color: '#B8860B' }}
            >
              Credentials
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold font-display"
            >
              Certifications
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-muted-foreground max-w-xs text-right hidden md:block text-sm"
          >
            Validated expertise across AI engineering and data science.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div
                className="relative h-full rounded-xl border overflow-hidden"
                style={{
                  borderColor: 'rgba(184,134,11,0.25)',
                  background: 'linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(184,134,11,0.04) 100%)',
                }}
              >
                {/* Subtle corner glow */}
                <div
                  className="absolute -top-8 -right-8 w-28 h-28 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)' }}
                />

                <div className="relative p-6 flex flex-col h-full">
                  {/* Badge */}
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-sm font-bold mb-4 shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                      color: '#fff',
                    }}
                  >
                    {cert.initials}
                  </div>

                  {/* Year */}
                  <span
                    className="absolute top-5 right-5 text-[10px] font-mono px-2 py-0.5 rounded-full border"
                    style={{ color: '#B8860B', borderColor: 'rgba(184,134,11,0.3)', background: 'rgba(212,175,55,0.08)' }}
                  >
                    {cert.year}
                  </span>

                  <h3 className="font-bold text-foreground text-sm leading-snug mb-1">{cert.title}</h3>
                  <p className="text-xs text-muted-foreground mb-5">{cert.subtitle}</p>

                  <div className="mt-auto flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 shrink-0" style={{ color: '#B8860B' }} />
                    <span className="text-xs font-semibold text-muted-foreground">{cert.issuer}</span>
                  </div>
                </div>

                {/* Bottom gold bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ background: 'linear-gradient(90deg, #D4AF37, #B8860B)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
