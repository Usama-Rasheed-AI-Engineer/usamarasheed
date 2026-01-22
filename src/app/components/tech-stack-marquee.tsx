import { motion } from "motion/react";

const engineeringStack = [
  "Python", "NumPy", "Pandas", "TensorFlow", "Supabase", 
  "SQL", "OpenAI API", "Pinecone", "RAG", "LangChain"
];

const automationStack = [
  "n8n", "Firecrawl", "Jina AI", "Docker", "REST APIs", 
  "Crawl4AI", "Kling AI", "GPT-4", "Make.com", "Zapier"
];

export function TechStackMarquee() {
  return (
    <section className="py-16 border-y border-[#00d4ff]/20 bg-gradient-to-r from-[#020617] via-[#0f172a] to-[#020617]">
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-wider text-[#00d4ff] text-center mb-2">
          Technology Stack
        </h3>
      </div>
      
      {/* Engineering & Data Science Stack */}
      <div className="mb-6 overflow-hidden">
        <div className="flex flex-col items-center mb-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#ff6b35]" />
            <span className="text-lg md:text-xl text-[#ff6b35] font-mono uppercase tracking-wider font-semibold">
              Engineering & Data Science
            </span>
          </div>
        </div>
        <div className="relative">
          <motion.div
            className="flex gap-6"
            animate={{ x: [0, -1000] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...engineeringStack, ...engineeringStack, ...engineeringStack].map((tech, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-6 py-3 bg-gradient-to-r from-[#ff6b35]/10 to-[#ff6b35]/5 border border-[#ff6b35]/30 rounded-lg backdrop-blur-sm"
              >
                <span className="text-white font-mono">{tech}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Automation & Ops Stack */}
      <div className="overflow-hidden">
        <div className="flex flex-col items-center mb-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#00d4ff]" />
            <span className="text-lg md:text-xl text-[#00d4ff] font-mono uppercase tracking-wider font-semibold">
              Automation & Operations
            </span>
          </div>
        </div>
        <div className="relative">
          <motion.div
            className="flex gap-6"
            animate={{ x: [-1000, 0] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...automationStack, ...automationStack, ...automationStack].map((tech, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-6 py-3 bg-gradient-to-r from-[#00d4ff]/10 to-[#00d4ff]/5 border border-[#00d4ff]/30 rounded-lg backdrop-blur-sm"
              >
                <span className="text-white font-mono">{tech}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
