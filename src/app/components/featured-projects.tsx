import { motion } from "motion/react";
import { ExternalLink, Code2, Mic, FileText, Bot } from "lucide-react";
import { Button } from "@/app/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Free AI Voice Factory",
    subtitle: "Unlimited AI Voice Generation",
    description: "A complete pipeline for unlimited AI voice generation using n8n and Coqui XTTS. Capable of cloning voices and generating high-quality audio for content creation at scale.",
    tech: ["n8n", "Coqui XTTS", "Python", "FastAPI", "Docker"],
    videoId: "Q2MPxgNd2c4",
    gradient: "from-[#a855f7] to-[#a855f7]/50",
    icon: Mic,
    category: "Content Systems"
  },
  {
    id: 2,
    title: "AI Content Factory",
    subtitle: "Automated Script Writing",
    description: "End-to-end automation that takes competitor data and transforms it into full audio drama scripts. Streamlines the content creation process from ideation to script generation.",
    tech: ["n8n", "OpenAI GPT-4", "Web Scraping", "Data Analysis"],
    videoId: "PIumezV9cIU",
    gradient: "from-[#ff6b35] to-[#ff6b35]/50",
    icon: FileText,
    category: "Content Systems"
  },
  {
    id: 3,
    title: "Multi-Tool AI Agent",
    subtitle: "RAG & Booking System",
    description: "Advanced AI agent for hotel bookings integrating RAG for knowledge retrieval and tool calling for executing bookings. Powered by Gemini and Supabase.",
    tech: ["n8n", "Gemini Pro", "Supabase", "RAG", "Function Calling"],
    videoId: "nHtTmIKbu00",
    gradient: "from-[#3b82f6] to-[#3b82f6]/50",
    icon: Bot,
    category: "AI Agents"
  }
];

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#020617] relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#ff6b35]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#a855f7]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-[#ff6b35]/10 border border-[#ff6b35]/30">
            <Code2 className="w-4 h-4 text-[#ff6b35]" />
            <span className="text-[#ff6b35] text-sm font-mono">DEEP TECH SHOWCASE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Featured AI Engineering Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Production-ready systems combining RAG, vector search, and custom ML models
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Glassmorphism Card */}
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-[#0f172a]/80 to-[#0f172a]/40 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500">
                {/* Gradient Border Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                <div className="relative p-8 grid md:grid-cols-2 gap-8 items-center">
                  {/* Video Section */}
                  <div className="relative">
                    <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                    <div className="relative aspect-video bg-[#020617] rounded-xl border border-white/10 overflow-hidden">
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${project.videoId}`}
                        title={project.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>

                  {/* Details Section */}
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <project.icon className={`w-5 h-5 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent' }} />
                          <span className={`text-xs font-mono uppercase tracking-wider bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                            {project.category}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {project.title}
                        </h3>
                        <p className="text-[#00d4ff] text-sm font-mono">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-mono hover:border-[#00d4ff]/50 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      className="group/btn border-[#00d4ff]/50 text-[#00d4ff] hover:bg-[#00d4ff]/10"
                    >
                      View Case Study
                      <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}