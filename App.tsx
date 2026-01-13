
import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Database, 
  Cpu, 
  GraduationCap, 
  MapPin,
  ChevronRight,
  Phone,
  Layout,
  Sparkles,
  Award,
  Menu,
  X,
  MessageSquare,
  Send,
  Loader2,
  Bot
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILLS } from './constants.ts';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: "Hi! I'm Harsh's AI assistant. Ask me anything about his projects, skills, or experience!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    // Prioritize environment variable for local or hosted platforms
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
      setMessages(prev => [...prev, { role: 'ai', text: "API Key is missing. If you're running locally, ensure VITE_API_KEY is set in your .env." }]);
      return;
    }

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey });
      const context = `
        You are a professional AI assistant for Harsh Pratap Singh's portfolio.
        Context about Harsh:
        Name: ${PERSONAL_INFO.name}
        Title: ${PERSONAL_INFO.title}
        Education: ${PERSONAL_INFO.education.degree} from ${PERSONAL_INFO.education.institution}, GPA ${PERSONAL_INFO.education.cgpa}
        Experience: ${EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.period})`).join(', ')}
        Projects: ${PROJECTS.map(p => `${p.title}: ${p.description}`).join(', ')}
        Skills: ${SKILLS.map(s => `${s.name}: ${s.skills.join(', ')}`).join('; ')}
        
        Answer questions concisely and professionally. Be helpful and encouraging.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: context,
        },
      });

      const aiText = response.text || "I'm sorry, I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "I'm having trouble thinking right now. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-slate-900 border border-slate-800 w-80 md:w-96 h-[500px] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in">
          <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                <Bot size={18} className="text-white" />
              </div>
              <span className="font-bold text-white text-sm">Harsh's Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-2xl rounded-tl-none">
                  <Loader2 size={16} className="text-indigo-400 animate-spin" />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-800 bg-slate-900/50">
            <div className="flex items-center space-x-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about my skills..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:border-indigo-500 outline-none transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="p-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white disabled:opacity-50 transition-all"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-indigo-600 hover:bg-indigo-700 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white transition-all transform hover:scale-110 active:scale-95 group"
        >
          <MessageSquare className="group-hover:hidden" size={24} />
          <Sparkles className="hidden group-hover:block" size={24} />
        </button>
      )}
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
            HPS.
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20"
            >
              Contact Me
            </a>
          </div>

          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-slate-300">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[100] bg-slate-950 transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center mb-12">
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">HPS.</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300">
              <X size={32} />
            </button>
          </div>
          <div className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-bold text-slate-300 hover:text-indigo-400"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto flex flex-col space-y-6">
            <a href={`mailto:${PERSONAL_INFO.contact.email}`} className="text-xl text-indigo-400 font-medium">{PERSONAL_INFO.contact.email}</a>
            <div className="flex space-x-6">
              <a href={PERSONAL_INFO.contact.github} className="text-slate-400" target="_blank" rel="noreferrer"><Github size={24} /></a>
              <a href={PERSONAL_INFO.contact.linkedin} className="text-slate-400" target="_blank" rel="noreferrer"><Linkedin size={24} /></a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-cyan-600/20 rounded-full blur-[120px] -z-10 animate-pulse delay-700" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-slate-400">Available for Opportunities</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-[0.9]">
            Architecting <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-cyan-400">Robust</span> Digital Solutions.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
            I'm <span className="text-white font-semibold">Harsh Pratap Singh</span>, a Full-Stack Developer at <span className="text-indigo-400">IIIT Ranchi</span> specializing in high-performance web applications.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="group px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center transition-all hover:bg-indigo-700 hover:-translate-y-1 shadow-xl shadow-indigo-500/20"
            >
              Explore My Work
              <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="flex items-center space-x-3">
              <a href={PERSONAL_INFO.contact.github} target="_blank" rel="noreferrer" className="p-4 bg-slate-900 border border-slate-800 rounded-2xl hover:border-slate-600 text-slate-300 hover:text-white transition-all">
                <Github size={24} />
              </a>
              <a href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noreferrer" className="p-4 bg-slate-900 border border-slate-800 rounded-2xl hover:border-slate-600 text-slate-300 hover:text-white transition-all">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ExperienceCard: React.FC<{ exp: typeof EXPERIENCES[0] }> = ({ exp }) => (
  <div className="relative pl-8 pb-12 last:pb-0 group">
    <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-800 group-last:bg-transparent"></div>
    <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-slate-950 group-hover:scale-125 transition-transform"></div>
    
    <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-[32px] p-8 hover:border-slate-700 hover:bg-slate-900/60 transition-all duration-300">
      <span className="text-xs font-mono text-indigo-500 font-bold uppercase tracking-widest">{exp.period}</span>
      <h3 className="text-2xl font-bold text-white mt-1">{exp.role}</h3>
      <p className="text-slate-300 font-medium flex items-center mt-1 mb-6">
        {exp.company} <span className="mx-2 text-slate-700">•</span> <span className="text-slate-500 text-sm flex items-center font-normal"><MapPin size={12} className="mr-1" /> {exp.location}</span>
      </p>
      <ul className="space-y-4">
        {exp.achievements.map((item, i) => (
          <li key={i} className="flex items-start text-slate-400 leading-relaxed text-sm">
            <span className="mt-2.5 mr-3 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const ProjectCard: React.FC<{ project: typeof PROJECTS[0] }> = ({ project }) => (
  <div className="group bg-slate-900/30 border border-slate-800 rounded-[32px] overflow-hidden hover:border-indigo-500/40 hover:bg-slate-900/50 transition-all duration-500 flex flex-col h-full hover:-translate-y-3 hover:scale-[1.01] hover:shadow-2xl hover:shadow-indigo-500/10">
    <div className="aspect-[16/10] relative overflow-hidden bg-slate-800">
      <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
         <Layout size={80} className="text-indigo-400" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
      <div className="absolute bottom-4 left-6 flex flex-wrap gap-2">
        {project.technologies.slice(0, 3).map((tech) => (
          <span key={tech} className="px-3 py-1 text-[10px] font-bold rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white">
            {tech}
          </span>
        ))}
      </div>
    </div>
    <div className="p-8 flex-grow flex flex-col">
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">{project.title}</h3>
      <p className="text-slate-400 text-sm mb-8 leading-relaxed italic">
        "{project.description}"
      </p>
      <div className="mt-auto flex justify-between items-center">
        <a href="#" className="text-sm font-bold text-white flex items-center hover:text-indigo-400 transition-colors">
          View Details <ExternalLink size={14} className="ml-2" />
        </a>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      <section id="about" className="py-24 border-y border-slate-900">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">Background</div>
              <h2 className="text-4xl font-bold text-white mb-8 tracking-tighter">Bridging design aesthetics with functional engineering.</h2>
              <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                <p>
                  Specializing in the <span className="text-indigo-400 font-medium">MERN stack</span> and modern frontend optimization, I build applications that prioritize scalability and user-centric design.
                </p>
                <p>
                  From developing LMS architectures for global EdTech platforms to crafting high-performance UI systems, my work centers on clean code and robust architecture.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
               <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800">
                  <GraduationCap className="text-indigo-400 mb-4" />
                  <h4 className="text-white font-bold mb-1">IIIT Ranchi</h4>
                  <p className="text-xs text-slate-500">B.Tech (CSE)</p>
                  <p className="text-xs text-indigo-400 mt-2 font-mono">GPA: {PERSONAL_INFO.education.cgpa}</p>
               </div>
               <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800">
                  <Award className="text-cyan-400 mb-4" />
                  <h4 className="text-white font-bold mb-1">Specialist</h4>
                  <p className="text-xs text-slate-500">Full-Stack Dev</p>
                  <p className="text-xs text-cyan-400 mt-2 font-mono">MERN / Next.js</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-32">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-16 tracking-tighter">Professional <span className="text-indigo-500">Exp.</span></h2>
          <div className="max-w-4xl mx-auto">
            {EXPERIENCES.map((exp, idx) => (
              <ExperienceCard key={idx} exp={exp} />
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-32 bg-slate-900/20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-16 tracking-tighter">Featured <span className="text-cyan-400">Works</span></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PROJECTS.map((project, idx) => (
              <ProjectCard key={idx} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-32">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-16 tracking-tighter text-center">Core <span className="text-indigo-500">Competencies</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {SKILLS.map((cat) => (
              <div key={cat.name} className="text-center group">
                <h3 className="text-white font-bold text-lg mb-6 group-hover:text-indigo-400 transition-colors">{cat.name}</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-indigo-500 transition-all cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="py-24 border-t border-slate-900 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-black text-white mb-12 tracking-tighter">Let's build <br/> something <span className="text-indigo-500 underline decoration-indigo-500/20">epic</span>.</h2>
          <div className="flex justify-center space-x-6 mb-12">
            <a href={`mailto:${PERSONAL_INFO.contact.email}`} className="p-4 bg-slate-900 rounded-2xl hover:bg-indigo-600 transition-colors"><Mail /></a>
            <a href={PERSONAL_INFO.contact.github} target="_blank" rel="noreferrer" className="p-4 bg-slate-900 rounded-2xl hover:bg-indigo-600 transition-colors"><Github /></a>
            <a href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noreferrer" className="p-4 bg-slate-900 rounded-2xl hover:bg-indigo-600 transition-colors"><Linkedin /></a>
          </div>
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Harsh Pratap Singh. All rights reserved.</p>
        </div>
      </footer>
      
      <AIAssistant />
    </div>
  );
};

export default App;
