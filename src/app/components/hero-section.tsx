import { motion } from "motion/react";
import { Button } from "@/app/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useState } from "react";

export function HeroSection() {
  const [nodes, setNodes] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Generate random nodes for the background animation
    const generatedNodes = Array.from({ length: 20 }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      id: i,
    }));
    setNodes(generatedNodes);
    
    // Track mouse position for parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-2 sm:px-4 md:px-6">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#020617]">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        {/* Animated Nodes */}
        <svg className="absolute inset-0 w-full h-full">
          {nodes.map((node, i) => (
            <g key={node.id}>
              {/* Connecting Lines */}
              {nodes.slice(i + 1).map((targetNode, j) => {
                const distance = Math.sqrt(
                  Math.pow(targetNode.x - node.x, 2) + Math.pow(targetNode.y - node.y, 2)
                );
                if (distance < 20) {
                  return (
                    <motion.line
                      key={`${node.id}-${j}`}
                      x1={`${node.x}%`}
                      y1={`${node.y}%`}
                      x2={`${targetNode.x}%`}
                      y2={`${targetNode.y}%`}
                      stroke="url(#gradient)"
                      strokeWidth="1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.1, 0.3, 0.1] }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.1 }}
                    />
                  );
                }
                return null;
              })}
              
              {/* Node Circle */}
              <motion.circle
                cx={`${node.x}%`}
                cy={`${node.y}%`}
                r="3"
                fill="#00d4ff"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0.3, 0.8, 0.3],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: i * 0.15 
                }}
              />
            </g>
          ))}
          
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        {/* Code Snippet Animation (bottom right) */}
        <div className="absolute bottom-20 right-10 opacity-20">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 0.2, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-mono text-sm text-[#00d4ff]"
          >
            <div className="space-y-1">
              <div>import tensorflow as tf</div>
              <div>from numpy import array</div>
              <div className="text-[#a855f7]">model = tf.keras.Sequential()</div>
              <div>model.compile(optimizer='adam')</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-2 sm:px-4 md:px-6 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 sm:mb-6">
            <span className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] text-xs sm:text-sm backdrop-blur-sm">
              Full-Stack AI Engineer
            </span>
          </div>
          
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-[#00d4ff] to-[#a855f7] bg-clip-text text-transparent leading-tight break-words">
            Architecting Intelligent Systems:
            <br />
            From Advanced Automation to Deep Learning
          </h1>
          
          <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-2xl sm:max-w-4xl mx-auto">
            I build scalable AI solutions. Bridging the gap between complex n8n workflows and custom Python-based Machine Learning models.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full max-w-md mx-auto">
            <Button
              size="lg"
              className="group bg-[#00d4ff] hover:bg-[#00d4ff]/90 text-[#020617] px-6 py-4 sm:px-8 sm:py-6 text-base sm:text-lg"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Engineering Projects
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="group border-[#a855f7] text-[#a855f7] hover:bg-[#a855f7]/10 px-6 py-4 sm:px-8 sm:py-6 text-base sm:text-lg relative overflow-hidden"
              onClick={() => document.getElementById('automations')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Play className="mr-2 h-5 w-5" />
              <span className="transition-colors group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#00d4ff] group-hover:to-[#a855f7]">
                Watch Automations
              </span>
            </Button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-[#00d4ff]/50 rounded-full flex justify-center p-1">
            <motion.div
              className="w-1 h-1 bg-[#00d4ff] rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}