import { motion } from "motion/react";
import { Brain, Code, Zap, TrendingUp } from "lucide-react";

export function AboutSection() {
  const stats = [
    { icon: Zap, label: "Automations Deployed", value: "70+" },
    { icon: Brain, label: "AI Models Built", value: "50+" },
    { icon: Code, label: "Tech Stack", value: "5+" },
    { icon: TrendingUp, label: "Years Experience", value: "1+" }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-gradient-to-b from-[#0f172a] to-[#020617] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#00d4ff]/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#a855f7]/5 rounded-full blur-3xl animate-pulse delay-700" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/30">
            <Brain className="w-4 h-4 text-[#a855f7]" />
            <span className="text-[#a855f7] text-sm font-mono">THE JOURNEY</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            About Me
          </h2>
        </motion.div>

        {/* Main Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="backdrop-blur-xl bg-gradient-to-br from-[#0f172a]/80 to-[#0f172a]/40 border border-white/10 rounded-2xl p-8 md:p-12 mb-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p className="text-lg">
                  I started by <span className="text-[#10b981] font-semibold">automating the web</span>—building complex scrapers and intelligent agents using n8n. From lead generation to content pipelines, I've deployed 30+ production-grade workflows that handle millions of data points.
                </p>
                
                <p className="text-lg">
                  Now, I'm going <span className="text-[#10b981] font-semibold">deeper</span>. Currently mastering <span className="text-[#10b981] font-semibold">NumPy, Pandas, and TensorFlow</span> to build the models that drive the automation. The transition from automation engineer to AI engineer isn't just about tools—it's about understanding the mathematics and architecture behind intelligent systems.
                </p>
                
                <p className="text-lg">
                  My unique value? I bridge the gap. I can architect a <span className="text-[#10b981] font-semibold">RAG system</span> with vector embeddings AND deploy it through robust n8n workflows. I turn <span className="text-[#10b981] font-semibold">data into action</span>.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10">
                <h4 className="text-sm font-mono text-gray-400 mb-4 uppercase tracking-wider">
                  Current Focus
                </h4>
                <div className="space-y-3">
                  {[
                    { skill: "Deep Learning with TensorFlow", progress: 75, gradient: "linear-gradient(90deg, #ff6b35 80%, #ff6b3533 100%)" },
                    { skill: "Vector Databases & RAG", progress: 85, gradient: "linear-gradient(90deg, #a855f7 80%, #a855f733 100%)" },
                    { skill: "Python Data Science Stack", progress: 80, gradient: "linear-gradient(90deg, #00d4ff 80%, #00d4ff33 100%)" }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white">{item.skill}</span>
                        <span className="text-gray-400 font-mono">{item.progress}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: item.gradient }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.progress}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative rounded-xl p-6 border transition-all duration-300 overflow-hidden bg-gradient-to-br from-[#020617]/80 to-[#020617]/40 border-white/10 hover:border-opacity-100 hover:border-[#00d4ff]/80"
                  style={{}}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#a855f7] mix-blend-lighten" />
                  <div className="pointer-events-none absolute inset-0 group-hover:opacity-100 opacity-0 transition-opacity duration-300 rounded-xl bg-[#111827]/80" />
                  <div className="relative z-10 flex flex-col items-start">
                    <stat.icon className="w-8 h-8 text-[#00d4ff] mb-4 transition-all group-hover:text-white group-hover:scale-110" />
                    <div className="text-3xl font-bold text-white mb-2 transition-colors group-hover:text-white">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 transition-colors group-hover:text-white">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <blockquote className="text-2xl md:text-3xl font-light text-gray-300 italic leading-relaxed">
            "From <span className="text-[#00d4ff] not-italic font-semibold">automation workflows</span> to <span className="text-[#a855f7] not-italic font-semibold">neural networks</span>—
            <br className="hidden md:block" />
            building the future of intelligent systems."
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
