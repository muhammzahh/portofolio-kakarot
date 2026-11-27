"use client";

import { useState, useEffect, useRef } from "react";
import { motion, Variants, useInView } from "framer-motion";
import Lenis from "lenis";
import ParticlesBackground from "./components/ParticlesBackground"; 

import { 
  SiHtml5, SiCss, SiReact, SiNextdotjs, SiTailwindcss, 
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiNestjs, 
  SiGit, SiGithub, SiFigma, SiDocker, SiVercel 
} from "react-icons/si";
import { FaWhatsapp, FaEnvelope, FaGithub, FaInstagram } from "react-icons/fa"; 

// --- CONTACT CONFIGURATION ---
const WA_NUMBER = "6281234567890"; // Ganti dengan nomor asli
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=Halo%20Hamzah,%20saya%20tertarik%20untuk%20bekerja%20sama!`;
const EMAIL_ADDRESS = "hamzah@example.com"; // Ganti dengan email asli
const EMAIL_LINK = `mailto:${EMAIL_ADDRESS}`;
const GITHUB_LINK = "https://github.com/hamzah"; // Ganti dengan link GitHub asli
const IG_LINK = "https://instagram.com/hamzah"; // Ganti dengan link IG asli

// --- ANIMATION CONFIGURATION ---
const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

// --- TYPING EFFECT COMPONENT ---
const TypingText = ({ text, delay = 100, className = "", startTyping = true, onComplete }: { text: string; delay?: number; className?: string; startTyping?: boolean; onComplete?: () => void; }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!startTyping) return;
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText((prevText) => prevText + text[currentIndex]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      const timer = setTimeout(() => onComplete(), 100);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, delay, text, startTyping, onComplete]);

  return <span className={className}>{currentText}</span>;
};

// --- MOVING ROW COMPONENT ---
const MovingRow = ({ direction = "left", speed = 25, icons }: { direction?: "left" | "right", speed?: number, icons: React.ReactNode[] }) => {
  const x = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];
  
  return (
    <div className="flex overflow-hidden w-full relative py-4 mask-image-fade">
      <motion.div
        className="flex gap-6 md:gap-10 whitespace-nowrap"
        animate={{ x }}
        transition={{ repeat: Infinity, ease: "linear", duration: speed }}
      >
        {[...icons, ...icons, ...icons].map((Icon, index) => (
          <div 
            key={index} 
            className="flex items-center justify-center p-5 md:p-8 bg-[#0a0a0a] rounded-3xl border border-gray-800 hover:border-purple-500/50 hover:bg-[#111] transition-all duration-300 group cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          >
            <div className="text-4xl md:text-6xl text-gray-500 group-hover:text-purple-500 group-hover:scale-110 transition-all duration-300 drop-shadow-md">
              {Icon}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function Home() {
  const [typingStep, setTypingStep] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [showContent, setShowContent] = useState(false);

  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: true, amount: 0.3 });
  const [aboutTypingStep, setAboutTypingStep] = useState(0);

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    if (typingStep === 3) {
      const timer = setTimeout(() => {
        setTypingStep(0);
        setResetKey(prev => prev + 1);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [typingStep]);

  useEffect(() => {
    const sections = ["home", "about", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const iconsRow1 = [
    <SiHtml5 key="html" />, <SiCss key="css" />, <SiReact key="react" />, 
    <SiNextdotjs key="next" />, <SiTailwindcss key="tailwind" />, <SiNodedotjs key="node" />, <SiExpress key="express" />
  ];
  
  const iconsRow2 = [
    <SiMongodb key="mongo" />, <SiPostgresql key="postgres" />, <SiNestjs key="nest" />, 
    <SiGit key="git" />, <SiGithub key="github" />, <SiFigma key="figma" />, <SiDocker key="docker" />, <SiVercel key="vercel" />
  ];

  // UPDATED PROJECTS: Hanya 4 project, deskripsi bahasa Inggris
  const projects = [
    {
      title: "Noir Coffee",
      desc: "A profile and catalog website for a specialty coffee shop. Showcasing a curated coffee menu, brewing rituals, and a tranquil spatial experience with an elegant and minimalist visual aesthetic.",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion", "UI/UX"],
      image: "/images/noir-coffe.png",
      link: "https://noircofee.vercel.app/#coffee"
    },
    {
      title: "Rasa Nusantara",
      desc: "An interactive Indonesian culinary atlas. Explore the rich gastronomy from Sabang to Merauke, complete with an interactive map, iconic recipes, and the stories behind each dish.",
      tags: ["Next.js", "Tailwind CSS", "React Leaflet", "TypeScript"],
      image: "/images/masakan-nusantara.png",
      link: "https://nusantarafood.vercel.app/"
    },
    {
      title: "Kopi Senja",
      desc: "A landing page for a coffee shop with a warm sunset ambiance. Designed to showcase signature menus, the story behind a cup of coffee, and location information with a soothing design.",
      tags: ["Next.js", "Tailwind CSS", "HTML/CSS", "UI/UX"],
      image: "/images/kopi-senja.jpeg",
      link: "#" 
    },
    {
      title: "Rumah Baru",
      desc: "A property and interior design platform. Showcasing a catalog of modern homes, interior photo galleries, and building specification details with a clean and elegant interface.",
      tags: ["React", "Tailwind CSS", "UI/UX", "Web Design"],
      image: "/images/rumah-baru.jpeg",
      link: "#" 
    }
  ];

  return (
    <main className="min-h-screen bg-transparent text-white selection:bg-purple-500 selection:text-white relative">
      
      <ParticlesBackground />

      {/* --- FLOATING WHATSAPP BUTTON --- */}
      <a 
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[200] bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_4px_25px_rgba(37,211,102,0.6)] transition-all duration-300 group flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={32} className="group-hover:rotate-12 transition-transform duration-300" />
      </a>

      {/* --- NAVBAR --- */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full z-[100] bg-black/60 backdrop-blur-md border-b border-gray-800"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold italic text-purple-500 cursor-pointer">
            <a href="#home">kakarot</a>
          </div>
          
          <ul className="hidden md:flex space-x-6 text-sm">
            <li><a href="#home" className={`transition-colors duration-300 ${activeSection === "home" ? "text-purple-500 font-bold" : "text-gray-300 hover:text-purple-500"}`}>Home</a></li>
            <li><a href="#about" className={`transition-colors duration-300 ${activeSection === "about" ? "text-purple-500 font-bold" : "text-gray-300 hover:text-purple-500"}`}>About</a></li>
            <li><a href="#projects" className={`transition-colors duration-300 ${activeSection === "projects" ? "text-purple-500 font-bold" : "text-gray-300 hover:text-purple-500"}`}>Projects</a></li>
            <li><a href="#contact" className={`transition-colors duration-300 ${activeSection === "contact" ? "text-purple-500 font-bold" : "text-gray-300 hover:text-purple-500"}`}>Contact</a></li>
          </ul>
        </div>
      </motion.nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative z-10 pt-32 pb-20 px-6 flex flex-col items-center text-center max-w-4xl mx-auto min-h-screen justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900/80 border border-purple-500/30 text-purple-400 text-xs py-1.5 px-4 rounded-full mb-6"
        >
          Available for new Projects
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4 relative h-[60px] md:h-[90px]">
          <span className="inline-block">
            <TypingText key={`text1-${resetKey}`} text="Hey!, I am " delay={80} onComplete={() => setTypingStep(1)} />
          </span>
          <span className="inline-block text-purple-500">
            <TypingText key={`text2-${resetKey}`} text="Hamzah" delay={100} startTyping={typingStep >= 1} onComplete={() => setTypingStep(2)} />
          </span>
          {(typingStep === 0 || typingStep === 1) && <span className="animate-pulse text-purple-500 font-light ml-1">|</span>}
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold mb-6 h-[40px]">
          <span className="inline-block">
            <TypingText key={`text3-${resetKey}`} text="Web Developer" delay={80} startTyping={typingStep >= 2} onComplete={() => { setTypingStep(3); setShowContent(true); }} />
          </span>
          {typingStep === 2 && <span className="animate-pulse text-purple-500 font-light ml-1">|</span>}
        </h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg md:text-xl font-medium tracking-wide">
            Turning Ideas Into Digital Experiences.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#projects" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]">
              View My Work
            </a>
            <a href="#contact" className="border border-purple-500 text-purple-500 hover:bg-purple-500/10 px-8 py-3 rounded-full font-medium transition">
              Get in Touch
            </a>
          </div>
        </motion.div>
      </section>

      {/* --- ABOUT ME --- */}
      <motion.section 
        id="about" 
        ref={aboutRef}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="sticky top-0 z-20 w-full min-h-screen bg-[#050505]/95 rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-gray-800/80 py-24 px-6 flex items-center"
      >
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUpVariant}>
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            
            <div className="text-gray-300 mb-4 leading-relaxed min-h-[150px]">
              <TypingText 
                text="I&apos;m a passionate Full-Stack Developer dedicated to turning ideas into functional, modern, and impactful digital solutions. I specialize in building responsive websites and web applications, focusing on both frontend and backend development to deliver seamless user experiences." 
                delay={15}
                startTyping={isAboutInView}
                onComplete={() => setAboutTypingStep(1)}
              />
            </div>

            <div className="text-gray-300 mb-4 leading-relaxed min-h-[150px]">
              <TypingText 
                text="I combine technical skills with a strong understanding of UI/UX design to create digital products that are not only visually appealing but also practical, efficient, and easy to use. I enjoy working with modern technologies and continuously improving my skills to deliver high-quality results." 
                delay={15}
                startTyping={isAboutInView && aboutTypingStep >= 1}
                onComplete={() => setAboutTypingStep(2)}
              />
            </div>

            <div className="text-gray-300 leading-relaxed min-h-[120px]">
              <TypingText 
                text="I&apos;m always open to new opportunities and collaborations. Whether you need a business website, a web application, or a custom digital solution, I&apos;m ready to help bring your ideas to life through clean code, thoughtful design, and a commitment to delivering the best possible results." 
                delay={15}
                startTyping={isAboutInView && aboutTypingStep >= 2}
              />
            </div>

          </motion.div>
          
          <motion.div variants={fadeUpVariant} className="flex justify-center items-center relative group">
            <div className="absolute inset-0 bg-purple-500/20 blur-[100px] rounded-full group-hover:bg-purple-500/30 transition-all duration-500 scale-75 z-0"></div>
            
            <img 
              src="/images/holo.png" 
              alt="Holo Avatar" 
              className="w-80 md:w-[450px] h-auto object-contain relative z-10 group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_0_25px_rgba(139,92,246,0.6)]"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* --- SKILLS & TECHNOLOGIES --- */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="sticky top-0 z-30 w-full min-h-screen bg-[#0a0a0a]/95 rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-gray-800/80 py-24 flex flex-col justify-center overflow-hidden"
      >
        <div className="max-w-6xl mx-auto w-full px-6 mb-12">
          <motion.h2 variants={fadeUpVariant} className="text-3xl font-bold">Skills & Technologies</motion.h2>
        </div>
        
        <MovingRow direction="left" speed={30} icons={iconsRow1} />
        <MovingRow direction="right" speed={35} icons={iconsRow2} />

        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10"></div>
      </motion.section>

      {/* --- PHILOSOPHY / QUOTE SECTION --- */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="sticky top-0 z-40 w-full min-h-screen bg-[#050505]/95 rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-gray-800/80 py-24 px-6 flex items-center justify-center"
      >
        <motion.div variants={fadeUpVariant} className="max-w-4xl mx-auto w-full text-center relative">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] md:text-[300px] text-gray-800/20 font-serif leading-none select-none z-0">
            &ldquo;
          </div>

          <div className="relative z-10">
            <h2 className="text-sm font-bold tracking-[0.3em] text-purple-500 uppercase mb-12">Philosophy</h2>
            
            <blockquote 
              className="text-3xl md:text-5xl lg:text-6xl font-medium leading-tight text-white mb-8"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              &quot;The best way to predict the future is to <span className="text-purple-500 italic">invent</span> it.&quot;
            </blockquote>
            
            <div className="w-16 h-1 bg-purple-500 mx-auto mb-6"></div>
            
            <p 
              className="text-lg md:text-xl text-gray-400 tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              — Alan Kay
            </p>
          </div>
        </motion.div>
      </motion.section>

      {/* --- PROJECTS --- */}
      <motion.section 
        id="projects" 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-50 w-full bg-[#0a0a0a]/95 rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-gray-800/80 pt-24 pb-32 px-6"
      >
        <div className="max-w-6xl mx-auto w-full">
          <motion.div variants={fadeUpVariant} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">My Projects</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A collection of projects I&apos;ve worked on, ranging from web applications to mobile apps and everything in between.
            </p>
          </motion.div>
          
          {/* Grid diubah menjadi md:grid-cols-2 agar 4 card tampil seimbang */}
          <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-8">
            {projects.map((proj, index) => (
              <motion.div 
                key={index} 
                variants={fadeUpVariant}
                className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden group hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:-translate-y-1 flex flex-col"
              >
                <div className="h-64 overflow-hidden shrink-0">
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    loading="lazy" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold mb-3">{proj.title}</h3>
                  <p className="text-gray-300 mb-6 flex-grow leading-relaxed">{proj.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.tags.map((tag, i) => (
                      <span key={i} className="border border-purple-500/30 text-purple-400 text-sm py-1.5 px-4 rounded-full bg-purple-500/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <a 
                      href={proj.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-medium transition shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]"
                    >
                      Visit Web
                    </a>
                    <div className="flex gap-3">
                      <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer hover:border-purple-500 transition-colors">
                        <span className="text-sm font-medium">GH</span>
                      </a>
                      <a href={proj.link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer hover:border-purple-500 transition-colors">
                        <span className="text-sm">🔗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* --- CONTACT --- */}
      <motion.section 
        id="contact" 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="sticky top-0 z-[60] w-full min-h-screen bg-[#050505]/95 rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-gray-800/80 py-24 px-6 flex flex-col justify-center items-center"
      >
        <div className="max-w-4xl mx-auto w-full text-center mb-12">
          <motion.h2 variants={fadeUpVariant} className="text-4xl font-bold mb-6">Let&apos;s Work Together</motion.h2>
          <motion.p variants={fadeUpVariant} className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            I&apos;m always open to discussing new opportunities, creative projects, or partnerships. Whether you have a specific project in mind or just want to explore possibilities, I&apos;d love to connect.
          </motion.p>
        </div>
        
        <motion.div variants={staggerContainer} className="max-w-4xl mx-auto w-full grid md:grid-cols-2 gap-6">
          
          <motion.a 
            variants={fadeUpVariant}
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111] border border-gray-800 p-8 rounded-3xl flex items-center gap-6 group hover:border-[#25D366]/50 hover:bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(37,211,102,0.1)] cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform duration-300">
              <FaWhatsapp size={32} />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#25D366] transition-colors">WhatsApp</h3>
              <p className="text-gray-400 text-sm">Chat with me directly</p>
            </div>
          </motion.a>

          <motion.a 
            variants={fadeUpVariant}
            href={EMAIL_LINK}
            className="bg-[#111] border border-gray-800 p-8 rounded-3xl flex items-center gap-6 group hover:border-purple-500/50 hover:bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform duration-300">
              <FaEnvelope size={32} />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-500 transition-colors">Email</h3>
              <p className="text-gray-400 text-sm">{EMAIL_ADDRESS}</p>
            </div>
          </motion.a>

          <motion.a 
            variants={fadeUpVariant}
            href={GITHUB_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111] border border-gray-800 p-8 rounded-3xl flex items-center gap-6 group hover:border-white/50 hover:bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)] cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
              <FaGithub size={32} />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-white transition-colors">GitHub</h3>
              <p className="text-gray-400 text-sm">Check out my repositories</p>
            </div>
          </motion.a>

          <motion.a 
            variants={fadeUpVariant}
            href={IG_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111] border border-gray-800 p-8 rounded-3xl flex items-center gap-6 group hover:border-pink-500/50 hover:bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(236,72,153,0.1)] cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform duration-300">
              <FaInstagram size={32} />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-pink-500 transition-colors">Instagram</h3>
              <p className="text-gray-400 text-sm">Follow my daily life</p>
            </div>
          </motion.a>

        </motion.div>
      </motion.section>

    </main>
  );
}