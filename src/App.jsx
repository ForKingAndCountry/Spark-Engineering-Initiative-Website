import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Users, BookOpen, Wrench, Target, ArrowRight, Phone } from 'lucide-react';

const Spark = () => {

  const [currentSlide, setCurrentSlide] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % 3); // Cycles 0 → 1 → 2 → 0
  }, 6000); // Change every 6 seconds

  return () => clearInterval(timer);
}, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0f0f0f] text-[#f5f5f5] min-h-screen overflow-x-hidden">
      {/* Navbar */}
<nav className="fixed top-0 w-full z-50 bg-[#0f0f0f]/90 backdrop-blur-md border-b border-[#2a2a2a]">
  <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
    
    {/* Real Logo */}
    <div className="flex items-center">
      <img 
        src="/spark-logo.png" 
        alt="Spark Engineering Initiative" 
        className="h-15 w-auto" 
      />
    </div>

    <div className="hidden md:flex items-center gap-10 text-sm font-medium">
      <button onClick={() => scrollToSection('about')} className="hover:text-[#f59e0b] transition">About</button>
      <button onClick={() => scrollToSection('approach')} className="hover:text-[#f59e0b] transition">Approach</button>
      <button onClick={() => scrollToSection('programs')} className="hover:text-[#f59e0b] transition">Programs</button>
      <button onClick={() => scrollToSection('support')} className="hover:text-[#f59e0b] transition">Support</button>
      <button onClick={() => scrollToSection('contact')} className="hover:text-[#f59e0b] transition">Contact</button>
    </div>

    <button 
      onClick={() => scrollToSection('support')}
      className="bg-[#f59e0b] hover:bg-[#d97706] text-black px-6 py-2.5 rounded font-semibold transition flex items-center gap-2"
    >
      Get Involved
    </button>
  </div>
</nav>

    {/* Hero Section - 3 Slides with Custom Content per Slide */}
<section className="relative min-h-screen flex items-center overflow-hidden">

  {/* Slides */}
  <div className="absolute inset-0">
    
    {/* Slide 1: Dark Background */}
    <div 
      className={`absolute inset-0 bg-[#0f0f0f] spark-grain transition-opacity duration-1000 ${currentSlide === 0 ? 'opacity-100' : 'opacity-0'}`}
    />

    {/* Slide 2: Main Image */}
    <img 
      src="/hero-2.png" 
      alt="Spark Engineering" 
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${currentSlide === 1 ? 'opacity-100' : 'opacity-0'}`}
    />

    {/* Slide 3: Programs Banner - Darker Overlay for Readability */}
    <div className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === 2 ? 'opacity-100' : 'opacity-0'}`}>
      <img 
        src="/programs-banner.png" 
        alt="Current Programs" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark overlay to reduce image intensity and improve readability */}
      {/* <div className="absolute inset-0 bg-black/70"></div> */}
    </div>
  </div>

  {/* Content Overlay */}
  <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20 w-full">

    {/* ==================== SLIDE 1 ==================== */}
    {currentSlide === 0 && (
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <h1 className="text-7xl md:text-8xl font-bold leading-none tracking-tighter display-font mb-8">
          Building Engineers<br />
          <span className="text-[#f59e0b]">Who Can Build.</span>
        </h1>
        <p className="text-xl md:text-2xl text-[#a3a3a3] max-w-2xl mx-auto mb-12">
          The Spark Engineering Initiative — bridging the gap between classroom theory and real-world engineering in Liberia and across Africa.
        </p>
      </motion.div>
    )}

    {/* ==================== SLIDE 2 ==================== */}
    {currentSlide === 1 && (
      <div className="mb-12">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Hands-On Engineering</h2>
        <p className="text-xl text-[#f5f5f5]">Real skills. Real projects. Real future.</p>
      </div>
    )}

    {/* ==================== SLIDE 3 (Programs Banner) ==================== */}
    {currentSlide === 2 && (
      <div className="mb-12">
        {/* <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Current Programs</h2>
        <p className="text-xl text-[#f5f5f5] max-w-lg mx-auto">
          Join our hands-on workshops and build real engineering solutions
        </p> */}
      </div>
    )}

    {/* CTA Buttons - Only on Slide 1 and Slide 2 */}
    {(currentSlide === 0 || currentSlide === 1) && (
      <div className="flex flex-col sm:flex-row gap-5 justify-center">
        <button 
          onClick={() => scrollToSection('support')}
          className="bg-[#f59e0b] hover:bg-[#d97706] text-black px-10 py-4 rounded text-lg font-semibold flex items-center justify-center gap-3 group"
        >
          Get Involved <ArrowRight className="group-hover:translate-x-1 transition" />
        </button>
        <button 
          onClick={() => scrollToSection('about')}
          className="border border-[#f59e0b] text-[#f59e0b] hover:bg-white/10 px-10 py-4 rounded text-lg font-medium transition"
        >
          Learn More ↓
        </button>
      </div>
    )}
  </div>

  {/* Slide Indicators */}
  <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-4 z-20">
    <button onClick={() => setCurrentSlide(0)} className={`w-3 h-3 rounded-full transition-all ${currentSlide === 0 ? 'bg-[#f59e0b] scale-125' : 'bg-white/40 hover:bg-white/60'}`} />
    <button onClick={() => setCurrentSlide(1)} className={`w-3 h-3 rounded-full transition-all ${currentSlide === 1 ? 'bg-[#f59e0b] scale-125' : 'bg-white/40 hover:bg-white/60'}`} />
    <button onClick={() => setCurrentSlide(2)} className={`w-3 h-3 rounded-full transition-all ${currentSlide === 2 ? 'bg-[#f59e0b] scale-125' : 'bg-white/40 hover:bg-white/60'}`} />
  </div>

  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-3xl z-20 text-white/70">
    ↓
  </div>
</section>


      {/* The Challenge */}
      <section className="py-24 border-b border-[#2a2a2a]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#f59e0b] tracking-widest text-sm mb-4">THE CHALLENGE</p>
            <h2 className="text-5xl font-bold display-font">Theory Without Practice<br />Leaves Engineers Stuck</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "Complex Theory", desc: "Studied without application" },
              { icon: Wrench, title: "Zero Hands-On", desc: "Limited access to real systems" },
              { icon: Target, title: "Industry Gap", desc: "Struggle to transition to work" }
            ].map((item, i) => (
              <motion.div key={i} className="bg-[#1a1a1a] p-10 rounded border border-[#2a2a2a]" whileHover={{ y: -5 }}>
                <item.icon className="text-[#f59e0b] w-12 h-12 mb-6" />
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-[#a3a3a3]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Spark */}
<section id="about" className="py-24">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
    <div>
      <p className="text-[#f59e0b] tracking-widest text-sm mb-4">WHAT IS SPARK?</p>
      <h2 className="text-5xl font-bold display-font leading-tight mb-8">A Movement, Not Just a Program</h2>
      <p className="text-lg text-[#a3a3a3] leading-relaxed">
        Spark Engineering Initiative is a growing hands-on engineering learning movement. Created to help students actively engage with real-world systems, tools, and design challenges — Spark transforms how engineering is learned and applied.
      </p>
      <p className="text-lg text-[#a3a3a3] mt-6 leading-relaxed">
        Spark exists to change the story: from passive learners to confident builders.
      </p>
    </div>
    
    {/* Updated Image Section */}
    <div className="flex justify-center">
      <img 
        src="/spark-visual.png" 
        alt="Spark Engineering Initiative" 
        className="w-full max-w-md rounded-2xl border border-[#f59e0b]/20 shadow-2xl"
      />
    </div>
  </div>
</section>


      {/* Vision */}
      <section className="bg-[#f59e0b] text-black py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold display-font mb-12">Our Vision</h2>
          <p className="text-3xl leading-tight">
            To raise a generation of engineers who are not only academically trained — but practically equipped to build, innovate, and contribute meaningfully to national development.
          </p>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#f59e0b] tracking-widest text-sm">HOW WE DO IT</p>
            <h2 className="text-5xl font-bold display-font">A Practical, Systems-Based Learning Approach</h2>
          </div>

          <div className="space-y-12">
            {[
              "Study real-world systems",
              "Break them into components",
              "Understand the theories behind them",
              "Simulate and redesign them",
              "Build practical prototypes and solutions"
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-8">
                <div className="w-12 h-12 rounded-full bg-[#f59e0b] text-black flex items-center justify-center font-bold flex-shrink-0">{i+1}</div>
                <p className="text-2xl">{step}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 text-4xl font-bold text-[#f59e0b]">Abstract Theory → Practical Innovation</div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-24 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#f59e0b] tracking-widest text-sm">PROGRAMS & FOCUS AREAS</p>
            <h2 className="text-5xl font-bold display-font">Hands-On. Industry-Relevant. Built for the Real World.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Practical Electronics & Systems",
              "Engineering Design Thinking",
              "Problem Solving & Innovation",
              "Simulation & Design Workflows",
              "Real-World Engineering Exposure"
            ].map((program, i) => (
              <div key={i} className="bg-[#0f0f0f] border border-[#2a2a2a] p-10 rounded hover:border-[#f59e0b] transition group">
                <Zap className="text-[#f59e0b] w-10 h-10 mb-6 group-hover:scale-110 transition" />
                <h3 className="text-2xl font-semibold">{program}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#f59e0b] tracking-widest text-sm">WHO WE SERVE</p>
            <h2 className="text-5xl font-bold display-font">Built for Students. Relevant for All Engineers.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { emoji: "🎓", title: "Engineering Students", desc: "in colleges and universities" },
              { emoji: "📄", title: "Recent Graduates", desc: "with engineering backgrounds" },
              { emoji: "🔩", title: "Young Engineers", desc: "seeking practical, industry-relevant exposure" }
            ].map((item, i) => (
              <div key={i} className="bg-[#1a1a1a] p-10 rounded text-center">
                <div className="text-6xl mb-6">{item.emoji}</div>
                <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                <p className="text-[#a3a3a3]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support / Get Involved */}
      <section id="support" className="py-24 bg-[#1a1a1a]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#f59e0b] tracking-widest text-sm">GET INVOLVED</p>
            <h2 className="text-5xl font-bold display-font">Spark Needs People Like You</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-semibold mb-8">Who We Welcome</h3>
              <ul className="space-y-4 text-lg">
                <li>✓ Facilitators & Mentors</li>
                <li>✓ Industry Professionals</li>
                <li>✓ Schools & Institutions</li>
                <li>✓ Sponsors & Supporters</li>
                <li>✓ Internship & Industrial Exposure Partners</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-8">How You Can Help</h3>
              <ul className="space-y-4 text-lg">
                <li>✓ Training materials and equipment</li>
                <li>✓ Learning spaces</li>
                <li>✓ Mentorship</li>
                <li>✓ Internship pathways</li>
                <li>✓ Professional guidance</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-16">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-[#f59e0b] text-black px-12 py-5 rounded text-xl font-semibold hover:bg-[#d97706] transition"
            >
              Contact Us to Get Involved
            </button>
          </div>
        </div>
      </section>

      {/* Long-term Goal */}
      <section className="py-24 border-t border-b border-[#2a2a2a]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold display-font mb-10">The Bigger Picture</h2>
          <p className="text-2xl text-[#a3a3a3]">
            Spark aims to contribute to a stronger practical engineering culture in Liberia — building communities of engineers who can confidently design, build, and solve real problems for their communities and country.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-6xl font-bold display-font mb-10">Let's Build Together</h2>
          
          <div className="mb-12">
            <p className="text-2xl mb-4">📍 Monrovia, Liberia</p>
            <a href="https://wa.me/231773260121" target="_blank" className="text-3xl text-[#f59e0b] hover:underline flex items-center justify-center gap-3">
              <Phone className="inline" /> 0773 260 121
            </a>
          </div>

          <a 
            href="https://wa.me/231773260121"
            target="_blank"
            className="inline-block bg-[#f59e0b] text-black px-12 py-6 rounded text-2xl font-semibold hover:bg-white transition"
          >
            WhatsApp Us ⚡
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 text-center text-sm text-[#666]">
        © 2025 Spark Engineering Initiative · Monrovia, Liberia<br />
        Building Engineers Who Can Build ⚡
      </footer>
    </div>
  );
};

export default Spark;