import { motion } from "motion/react";
import { useState } from "react";
import { Play, X, Database, FileText, MessageSquare, Wrench } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: "scrapers" | "content" | "agents" | "integrations";
}

const videos: Video[] = [
  // Scrapers
  {
    id: "cQZyKcOKeUk",
    title: "Automate YouTube Research",
    description: "Scrape Channels, Analyze Metrics & Find Outliers with n8n",
    thumbnail: "https://img.youtube.com/vi/cQZyKcOKeUk/maxresdefault.jpg",
    category: "scrapers"
  },

  // Content Systems
  {
    id: "Q2MPxgNd2c4",
    title: "Free AI Voice Factory",
    description: "Unlimited AI voice generation using n8n and Coqui XTTS",
    thumbnail: "https://img.youtube.com/vi/Q2MPxgNd2c4/maxresdefault.jpg",
    category: "content"
  },
  {
    id: "PIumezV9cIU",
    title: "AI Content Factory",
    description: "From Competitor Data to Full Audio Drama Scripts Automation",
    thumbnail: "https://img.youtube.com/vi/PIumezV9cIU/maxresdefault.jpg",
    category: "content"
  },
  {
    id: "VJrQ5_IaSf4",
    title: "Unlimited AI Voice Generator",
    description: "Script to Speech Tutorial with n8n",
    thumbnail: "https://img.youtube.com/vi/VJrQ5_IaSf4/maxresdefault.jpg",
    category: "content"
  },

  // Agents
  {
    id: "nHtTmIKbu00",
    title: "Multi-Tool AI Agent",
    description: "Hotel Bookings Agent with n8n, Gemini & Supabase",
    thumbnail: "https://img.youtube.com/vi/nHtTmIKbu00/maxresdefault.jpg",
    category: "agents"
  },
  {
    id: "8TvcUCuN63w",
    title: "WhatsApp AI Assistant",
    description: "Book appointments in Google Calendar via WhatsApp",
    thumbnail: "https://img.youtube.com/vi/8TvcUCuN63w/maxresdefault.jpg",
    category: "agents"
  }
];

const categoryIcons = {
  scrapers: Database,
  content: FileText,
  agents: MessageSquare,
  integrations: Wrench
};

const categoryLabels = {
  scrapers: "Web Scrapers",
  content: "Content Systems",
  agents: "AI Agents",
  integrations: "Integrations"
};

export function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("scrapers");

  const filteredVideos = videos.filter(v => v.category === activeCategory);

  return (
    <section id="automations" className="py-24 px-6 bg-gradient-to-b from-[#020617] to-[#0f172a] relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/30">
            <Play className="w-4 h-4 text-[#a855f7]" />
            <span className="text-[#a855f7] text-sm font-mono">PROOF OF WORK</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Production-Grade Automations
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of 30+ complex workflows deployed for content generation, scraping, and business logic
          </p>
        </motion.div>

        {/* Category Tabs */}
        <Tabs defaultValue="scrapers" className="w-full" onValueChange={setActiveCategory}>
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12 bg-[#0f172a]/50 border border-white/10">
            {Object.entries(categoryLabels).map(([key, label]) => {
              const Icon = categoryIcons[key as keyof typeof categoryIcons];
              return (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="data-[state=active]:bg-[#a855f7]/20 data-[state=active]:text-[#a855f7] flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {Object.keys(categoryLabels).map((category) => (
            <TabsContent key={category} value={category} className="mt-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedVideo(video.id)}
                  >
                    <div className="relative backdrop-blur-xl bg-gradient-to-br from-[#0f172a]/80 to-[#0f172a]/40 border border-white/10 rounded-xl overflow-hidden hover:border-[#a855f7]/50 transition-all duration-300">
                      {/* Thumbnail */}
                      <div className="relative aspect-video bg-[#020617] overflow-hidden">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-60" />

                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-[#a855f7]/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-6 h-6 text-white ml-1" fill="white" />
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <h3 className="font-semibold text-white mb-2 group-hover:text-[#a855f7] transition-colors">
                          {video.title}
                        </h3>
                        <p className="text-sm text-gray-400">
                          {video.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Video Modal */}
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/10"
              onClick={() => setSelectedVideo(null)}
            >
              <X className="w-6 h-6" />
            </Button>

            <div
              className="w-full max-w-5xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                className="w-full h-full rounded-xl"
                src={`https://www.youtube.com/embed/${selectedVideo}`}
                title="Video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}