import { motion } from "motion/react";
import { Award, Trophy, GraduationCap, Cloud } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  category: "deep-learning" | "data-science" | "generative-ai" | "cloud";
  year?: string;
  highlight?: boolean;
  link?: string;
}

const certifications: Certification[] = [
  // Deep Learning
  {
    title: "Build Deep Learning Models with TensorFlow",
    issuer: "Codecademy",
    category: "deep-learning",
    year: "2025",
    highlight: true,
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },
  {
    title: "Kaggle Python Certificate",
    issuer: "Kaggle",
    category: "deep-learning",
    year: "2025",
    highlight: true,
    link: "https://www.kaggle.com/mrusamarasheed"
  },

  // Data Science (All from LinkedIn Learning, all data added on LinkedIn)
  {
    title: "A Day in the Life of a Data Scientist",
    issuer: "LinkedIn Learning",
    category: "data-science",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },
  {
    title: "Statistics Foundations",
    issuer: "LinkedIn Learning",
    category: "data-science",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },
  {
    title: "Data Literacy",
    issuer: "LinkedIn Learning",
    category: "data-science",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },
  // All Data Science certifications are from LinkedIn Learning and are added to my LinkedIn profile.

  // Generative AI
  {
    title: "Generative AI for Everyone",
    issuer: "IBM",
    category: "generative-ai",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },
  {
    title: "Advanced Prompt Engineering",
    issuer: "Learn Prompting",
    category: "generative-ai",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },
  {
    title: "Prompt Hacking & Security",
    issuer: "Learn Prompting",
    category: "generative-ai",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },

  // Cloud & Google
  {
    title: "Intro to AI/ML on Google Cloud",
    issuer: "Google Cloud",
    category: "cloud",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  },
  {
    title: "Building Virtual Agents",
    issuer: "Google Cloud",
    category: "cloud",
    year: "2025",
    link: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer/details/certifications/"
  }
];

const categoryConfig = {
  "deep-learning": {
    title: "Deep Learning",
    icon: Trophy,
    color: "from-[#ff6b35] to-[#ff6b35]/50",
    borderColor: "border-[#ff6b35]/30"
  },
  "data-science": {
    title: "Data Science",
    icon: GraduationCap,
    color: "from-[#00d4ff] to-[#00d4ff]/50",
    borderColor: "border-[#00d4ff]/30"
  },
  "generative-ai": {
    title: "Generative AI",
    icon: Award,
    color: "from-[#a855f7] to-[#a855f7]/50",
    borderColor: "border-[#a855f7]/30"
  },
  "cloud": {
    title: "Cloud & Infrastructure",
    icon: Cloud,
    color: "from-[#10b981] to-[#10b981]/50",
    borderColor: "border-[#10b981]/30"
  }
};

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 bg-[#0f172a] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,212,255,0.05),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30">
            <Trophy className="w-4 h-4 text-[#00d4ff]" />
            <span className="text-[#00d4ff] text-sm font-mono">CREDENTIALS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Certifications & Education
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Continuous learning journey from automation to data science and ML engineering
          </p>
        </motion.div>

        {/* Certification Grid by Category */}
        <div className="space-y-12">
          {Object.entries(categoryConfig).map(([category, config]) => {
            const categoryCerts = certifications.filter(c => c.category === category);
            const Icon = config.icon;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${config.color} bg-opacity-10`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{config.title}</h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryCerts.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="group relative"
                    >
                      <div
                        className={`relative group rounded-xl p-6 hover:border-opacity-100 transition-all duration-300 ${cert.highlight ? 'ring-2 ring-offset-2 ring-offset-[#0f172a] ring-white/20' : ''}`}
                        onClick={() => cert.link && window.open(cert.link, '_blank')}
                        style={{
                          cursor: cert.link ? 'pointer' : 'default',
                          background: cert.category === 'data-science'
                            ? 'linear-gradient(135deg, #021e2c 80%, #00d4ff22 100%)'
                            : cert.category === 'deep-learning'
                              ? 'linear-gradient(135deg, #2c1202 80%, #ff6b3522 100%)'
                              : cert.category === 'generative-ai'
                                ? 'linear-gradient(135deg, #1a0a2c 80%, #a855f722 100%)'
                                : cert.category === 'cloud'
                                  ? 'linear-gradient(135deg, #022c1a 80%, #10b98122 100%)'
                                  : 'linear-gradient(135deg, #0f172a 80%, #ffffff11 100%)',
                          border: cert.category === 'data-science'
                            ? '1.5px solid #00d4ff44'
                            : cert.category === 'deep-learning'
                              ? '1.5px solid #ff6b3544'
                              : cert.category === 'generative-ai'
                                ? '1.5px solid #a855f744'
                                : cert.category === 'cloud'
                                  ? '1.5px solid #10b98144'
                                  : '1.5px solid #ffffff22',
                        }}
                      >
                        <div className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl bg-gradient-to-r ${cert.category === 'data-science' ? 'from-[#00d4ff] to-[#00d4ff]/60' :
                          cert.category === 'deep-learning' ? 'from-[#ff6b35] to-[#ff6b35]/60' :
                            cert.category === 'generative-ai' ? 'from-[#a855f7] to-[#a855f7]/60' :
                              cert.category === 'cloud' ? 'from-[#10b981] to-[#10b981]/60' :
                                'from-white to-gray-400'
                          } mix-blend-lighten`} />
                        {cert.highlight && (
                          <div className="absolute -top-3 -right-3">
                            <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${config.color} text-white text-xs font-bold`}>
                              Featured
                            </div>
                          </div>
                        )}

                        <div className="flex items-start justify-between mb-3 relative z-10">
                          <Award className="w-8 h-8 text-white/60 group-hover:text-white transition-colors" />
                          {cert.year && (
                            <span className="text-xs text-gray-500 font-mono">{cert.year}</span>
                          )}
                        </div>

                        <h4 className="font-semibold text-white mb-2 leading-snug relative z-10 group">
                          {cert.title}
                          <div
                            className={`w-0 group-hover:w-full h-0.5 transition-all duration-300 mt-1 bg-gradient-to-r ${cert.category === 'data-science' ? 'from-[#00d4ff] to-[#00d4ff]/60' :
                              cert.category === 'deep-learning' ? 'from-[#ff6b35] to-[#ff6b35]/60' :
                                cert.category === 'generative-ai' ? 'from-[#a855f7] to-[#a855f7]/60' :
                                  cert.category === 'cloud' ? 'from-[#10b981] to-[#10b981]/60' :
                                    'from-white to-gray-400'
                              }`}
                          />
                        </h4>
                        <p
                          className="text-sm font-mono relative z-10 transition-colors duration-300 text-gray-400 group-hover:text-white"
                        >
                          {cert.issuer}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline Visual */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-white/10"
        >
          <div className="text-center">
            <p className="text-gray-400 italic mb-4">
              "Learning from YouTube channel Keith Galli"
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
              <span className="text-sm text-[#00d4ff] font-mono">actively learning numpy, pandas, and scikit-learn libs of Python</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
