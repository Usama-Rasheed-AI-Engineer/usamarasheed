import { Github, Linkedin, Mail, ExternalLink, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
import { XBrandIcon } from "./ui/x-brand-icon";
import { Button } from "./ui/button";

export function Footer() {
  const socialLinks = [
    { 
      icon: Github, 
      label: "GitHub", 
      href: "https://github.com/Usama-Rasheed-AI-Engineer", 
      color: "hover:text-white" 
    },
    { 
      icon: Linkedin, 
      label: "LinkedIn", 
      href: "https://www.linkedin.com/in/usama-rasheed-ai-automation-engineer", 
      color: "hover:text-[#0077b5]" 
    },
    {
      icon: XBrandIcon,
      label: "X",
      href: "https://x.com/AIAutomatrUsama",
      color: "hover:text-white"
    },
    {
      icon: Facebook,
      label: "Facebook",
      href: "https://www.facebook.com/people/AI-Automations-by-Usama",
      color: "hover:text-[#1877f3]"
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/ai_automations_by_usama/",
      color: "hover:text-[#e1306c]"
    },
    {
      icon: Youtube,
      label: "YouTube",
      href: "https://www.youtube.com/@AI_Automations_By_Usama",
      color: "hover:text-[#ff0000]"
    },
    // TikTok icon removed as lucide-react does not provide it
  ];

  const quickLinks = [
    { label: "Projects", href: "#projects" },
    { label: "Automations", href: "#automations" },
    { label: "Certifications", href: "#certifications" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <footer className="relative bg-[#020617] border-t border-[#00d4ff]/20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/50 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#a855f7] bg-clip-text text-transparent">
              Usama Rasheed
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Full-Stack AI Engineer specializing in automation workflows, RAG systems, and deep learning applications.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-gray-400">Available for projects</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <div className="w-1 h-4 bg-[#00d4ff] rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#00d4ff] transition-colors flex items-center gap-2 group"
                  >
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <div className="w-1 h-4 bg-[#a855f7] rounded-full" />
              Let's Connect
            </h4>
            <p className="text-gray-400 mb-4">
              Interested in collaborating on AI projects or automation solutions?
            </p>
            <Button
              className="w-full bg-gradient-to-r from-[#00d4ff] to-[#a855f7] hover:opacity-90 text-white"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <Mail className="mr-2 w-4 h-4" />
              Get in Touch
            </Button>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <div className="flex gap-4 mb-6 md:mb-0">
            {socialLinks.map((social, i) => (
              <div key={i} className="flex flex-col items-center">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative w-12 h-12 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-xl bg-white/5 transition-all duration-300 ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400 group-hover:scale-110 transition-transform" />
                  {/* Hover Effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d4ff]/20 to-[#a855f7]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                {/* WhatsApp number display removed: not present in socialLinks */}
              </div>
            ))}
          </div>

          <div className="text-center md:text-right space-y-2">
            <p className="text-gray-500 text-sm font-mono">
              © {new Date().getFullYear()} Usama Rasheed. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs">
              Built with React, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>

        {/* Tech Badge */}
        <div className="mt-8 pt-8 border-t border-white/5 flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#00d4ff]/10 to-[#a855f7]/10 border border-white/10">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
              <div className="w-2 h-2 rounded-full bg-[#a855f7] animate-pulse delay-150" />
              <div className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse delay-300" />
            </div>
            <span className="text-xs text-gray-400 font-mono">
              Powered by AI & Automation
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
