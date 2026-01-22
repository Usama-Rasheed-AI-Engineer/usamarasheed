import { motion } from "motion/react";
import { Mail, MessageCircle } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "./ui/button";

export default function ContactSection() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    setStatus("sending");

    const formData = new FormData();
    formData.append("email", email);
    formData.append("message", message);
    formData.append("_subject", "New Contact Form Submission using Portfolio");
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    try {
      // Using the user's email address to ensure proper activation
      const response = await fetch("https://formsubmit.co/ajax/usamarasheed01111@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        setStatus("success");
        setMessage("");
        setEmail("");
        // Reset success message after 5 seconds
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-[#020617] to-[#0f172a] relative overflow-hidden">
      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30">
            <Mail className="w-4 h-4 text-[#00d4ff]" />
            <span className="text-[#00d4ff] text-sm font-mono">CONTACT</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Get in Touch
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Interested in collaborating, have a question, or just want to say hi? Fill out the form below or reach out directly via email or WhatsApp.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-[#0f172a]/80 border border-white/10 rounded-2xl p-8 space-y-6 shadow-xl"
          onSubmit={handleSubmit}
          ref={formRef}
        >
          {/* Status Messages */}
          {status === "success" && (
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-center">
              Message sent successfully! I'll get back to you soon.
            </div>
          )}
          {status === "error" && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-center">
              Something went wrong. Please try again or email directly.
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Your Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={status === "sending"}
              className="w-full px-4 py-3 rounded-lg bg-[#020617] border border-white/10 text-white focus:outline-none focus:border-[#00d4ff] disabled:opacity-50"
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              value={message}
              onChange={e => setMessage(e.target.value)}
              disabled={status === "sending"}
              className="w-full px-4 py-3 rounded-lg bg-[#020617] border border-white/10 text-white focus:outline-none focus:border-[#00d4ff] disabled:opacity-50"
              rows={5}
              placeholder="Type your message..."
            />
          </div>
          <Button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-gradient-to-r from-[#00d4ff] to-[#a855f7] hover:opacity-90 text-white py-4 text-lg disabled:opacity-70"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </Button>
          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-white/10" />
            <span className="mx-4 text-gray-400 font-semibold">OR</span>
            <div className="flex-grow h-px bg-white/10" />
          </div>
          <div className="flex justify-center gap-4">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=usamarasheed01111@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex items-center px-4 py-2 rounded-md bg-[#00d4ff]/10 text-[#00d4ff] font-semibold transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 mr-2" /> Email
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#00d4ff] transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="https://wa.me/923420001704"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex items-center px-4 py-2 rounded-md bg-[#25d366]/10 text-[#25d366] font-semibold transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#25d366] transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
