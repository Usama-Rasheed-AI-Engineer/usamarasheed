import { useEffect, Suspense, lazy } from "react";
import { LoadingScreen } from "./components/loading-screen";
import { Navigation } from "./components/navigation";
import { HeroSection } from "./components/hero-section";
import { TechStackMarquee } from "./components/tech-stack-marquee";
import { ScrollToTop } from "./components/scroll-to-top";

// Lazy load non-critical components
const FeaturedProjects = lazy(() => import("./components/featured-projects").then(module => ({ default: module.FeaturedProjects })));
const VideoGallery = lazy(() => import("./components/video-gallery").then(module => ({ default: module.VideoGallery })));
const Certifications = lazy(() => import("./components/certifications").then(module => ({ default: module.Certifications })));
const AboutSection = lazy(() => import("./components/about-section").then(module => ({ default: module.AboutSection })));
const ContactSection = lazy(() => import("./components/contact-section"));
const Footer = lazy(() => import("./components/footer").then(module => ({ default: module.Footer })));

/**
 * CUSTOMIZATION GUIDE
 * -------------------
 * 
 * 1. VIDEO IDS:
 *    - Update video IDs in /src/app/components/featured-projects.tsx (line 12, 22)
 *    - Update video IDs in /src/app/components/video-gallery.tsx (line 17-64)
 *    - Replace "dQw4w9WgXcQ" with your actual YouTube video IDs
 * 
 * 2. CONTACT INFORMATION:
 *    - Update email in /src/app/components/footer.tsx
 *    - Update social links (GitHub, LinkedIn, Twitter) in /src/app/components/footer.tsx (line 8-25)
 *    - Update WhatsApp number in /src/app/components/floating-contact.tsx (line 18)
 * 
 * 3. TECH STACK:
 *    - Customize technologies in /src/app/components/tech-stack-marquee.tsx (line 3-13)
 * 
 * 4. CERTIFICATIONS:
 *    - Add/edit certifications in /src/app/components/certifications.tsx (line 14-69)
 * 
 * 5. ABOUT SECTION:
 *    - Edit bio text in /src/app/components/about-section.tsx (line 26-38)
 *    - Update skill progress bars in /src/app/components/about-section.tsx (line 44-48)
 * 
 * 6. COLORS:
 *    - Neon Blue: #00d4ff (Automation)
 *    - Neon Purple: #a855f7 (AI/ML)
 *    - Neon Orange: #ff6b35 (Data Science)
 *    - Update in /src/styles/theme.css if you want different colors
 */

export default function App() {
  useEffect(() => {
    // Force dark mode
    document.documentElement.classList.add("dark");

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";

    // Set Inter font
    document.body.style.fontFamily = "'Inter', sans-serif";
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white antialiased">
      <LoadingScreen />
      <Navigation />

      <main>
        <HeroSection />
        <TechStackMarquee />
        <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#00d4ff] border-t-transparent rounded-full animate-spin" /></div>}>
          <FeaturedProjects />
          <VideoGallery />
          <Certifications />
          <AboutSection />
          <ContactSection />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <ScrollToTop />
    </div>
  );
}