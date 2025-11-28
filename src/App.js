// src/App.js
import React, { useEffect, useState } from "react";
import "./App.css"; // Ensure this imports standard styles if needed, but we mostly use index.css

/*
  Polished App.js for "Astro Guru Goutam Chakraborty"
  - Updated to "Astrologer Vibe" with dark/cosmic theme, gold accents, and animations.
  - Fixes case sensitivity and missing assets.
*/

/* ------------------------- ASSET PATHS ------------------------- */
const HERO_BG = "/images/hero-bg.jpg";
const PROFILE = "/images/Profile.png";
const HEADER_ICON = "/images/Sriyantra.png"; // Fallback for missing icon
// const KURMA = "/images/Kurma.png";
const SRI = "/images/Sriyantra.png";
const GANESHA = "/images/Ganesha.png";
const MAA = "/images/Maa.jpg"; // Now used

/* ------------------------- YOUTUBE IDS & DATA ------------------------- */
const VIDEOS = ["RSxekH9QtQY", "eAApZ9vZCFc", "ZkPJWMKsP8U"];

const RASHI = [
  { name: "Mesha (Aries)", symbol: "♈", traits: "Proactive, courageous, energetic." },
  { name: "Vrishabha (Taurus)", symbol: "♉", traits: "Stable, patient, values comfort." },
  { name: "Mithuna (Gemini)", symbol: "♊", traits: "Curious, communicative, versatile." },
  { name: "Karka (Cancer)", symbol: "♋", traits: "Nurturing, protective, intuitive." },
  { name: "Simha (Leo)", symbol: "♌", traits: "Confident, creative, expressive." },
  { name: "Kanya (Virgo)", symbol: "♍", traits: "Analytical, service-oriented, precise." },
  { name: "Tula (Libra)", symbol: "♎", traits: "Diplomatic, fairness-seeking." },
  { name: "Vrishchika (Scorpio)", symbol: "♏", traits: "Intense, resilient, transformative." },
  { name: "Dhanu (Sagittarius)", symbol: "♐", traits: "Philosophical, adventurous, optimistic." },
  { name: "Makara (Capricorn)", symbol: "♑", traits: "Responsible, disciplined, strategic." },
  { name: "Kumbha (Aquarius)", symbol: "♒", traits: "Innovative, humanitarian, independent." },
  { name: "Meena (Pisces)", symbol: "♓", traits: "Empathic, imaginative, spiritual." },
];

/* ------------------------- HELPERS ------------------------- */
function ImgWithFallback({ src, alt = "", className = "", fallback = null }) {
  const [errored, setErrored] = useState(false);
  if (!src) return fallback;
  return errored ? fallback : (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setErrored(true)}
    />
  );
}

/* ------------------------- HEADER ------------------------- */
function Header({ scrolled }) {
  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-astro-dark/90 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-white/10"
          : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-astro-gold to-orange-400 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <ImgWithFallback
              src={HEADER_ICON}
              alt="Astro Guru logo"
              className="relative w-10 h-10 rounded-full object-cover border border-astro-gold/50"
              fallback={<div className="w-10 h-10 rounded-full bg-astro-gold inline-grid place-items-center text-sm text-astro-dark">🕉️</div>}
            />
          </div>
          <div className="leading-tight text-white">
            <div className="font-serif font-bold text-lg tracking-wide text-astro-goldLight">Astro Guru Goutam Chakraborty</div>
            <div className="text-[10px] md:text-xs text-gray-300 uppercase tracking-widest">Vedic Astrology • Kolkata</div>
          </div>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase" aria-label="Primary">
          {["About", "Rashi", "Videos", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-gray-300 hover:text-astro-gold transition-colors duration-300 group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-astro-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* ------------------------- HERO ------------------------- */
function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 min-h-[85vh] grid place-items-center overflow-hidden"
    >
      {/* Background Image with Parallax-like fix */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed transform scale-105"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      >
         <div className="absolute inset-0 bg-gradient-to-b from-astro-dark/80 via-astro-dark/60 to-astro-dark/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-astro-goldLight text-xs md:text-sm font-bold tracking-widest uppercase border border-astro-gold/30 px-4 py-2 rounded-full bg-black/20 backdrop-blur-sm">
            ✨ Trusted Guidance • 28+ Years
          </div>

          <h1 className="text-4xl md:text-6xl font-serif font-extrabold leading-tight gold-gradient-text drop-shadow-lg">
            Find Clarity in <br/> the Stars
          </h1>

          <p className="text-base md:text-lg text-gray-200 font-light leading-relaxed max-w-lg">
            Master of Vedic Astrology, Tantra, Mantra & Vastu Shastra. Discover the cosmic path to peace, prosperity, and purpose.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#rashi" className="px-8 py-3 rounded-full bg-gradient-to-r from-astro-gold to-yellow-600 text-astro-dark font-bold shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:-translate-y-1 transition-all duration-300">
              Check Your Rashi
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full border border-astro-gold/50 text-astro-gold hover:bg-astro-gold/10 font-medium tracking-wide hover:-translate-y-1 transition-all duration-300">
              Book Consultation
            </a>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end items-center">
           {/* Mystical Glow behind profile */}
          <div className="absolute w-80 h-80 bg-astro-purple/40 rounded-full blur-[80px]" />

          <div className="relative w-64 h-64 md:w-80 md:h-80 animate-float">
            <div className="absolute inset-0 rounded-full border-2 border-astro-gold/30 p-2">
              <div className="w-full h-full rounded-full border border-dashed border-astro-gold/60 animate-[spin_20s_linear_infinite]" />
            </div>

            <div className="absolute inset-3 rounded-full overflow-hidden shadow-2xl border-4 border-astro-gold/80">
              <ImgWithFallback
                src={PROFILE}
                alt="Astro Guru Goutam Chakraborty"
                className="w-full h-full object-cover"
                fallback={<div className="w-full h-full flex items-center justify-center bg-astro-dark text-4xl">👳</div>}
              />
            </div>

            {/* Floating symbols */}
            <div className="absolute -right-4 top-10 bg-astro-dark p-2 rounded-full border border-astro-gold/50 shadow-lg animate-bounce delay-700">
               <ImgWithFallback src={SRI} className="w-8 h-8 opacity-80" />
            </div>
            <div className="absolute -left-4 bottom-10 bg-astro-dark p-2 rounded-full border border-astro-gold/50 shadow-lg animate-bounce delay-100">
               <span className="text-xl">🕉️</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-astro-gold/50 animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
      </a>
    </section>
  );
}

/* ------------------------- ABOUT ------------------------- */
function About() {
  return (
    <section id="about" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
        {/* Background blend */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none mix-blend-overlay">
           <ImgWithFallback src={MAA} className="w-full h-full object-cover" />
        </div>

        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-16 h-1 bg-astro-gold mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-white">
              Guiding Souls Through <span className="text-astro-gold">Vedic Wisdom</span>
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              With over <strong className="text-astro-gold">28 years of devotion</strong> to the cosmic arts,
              Astro Guru Goutam Chakraborty stands as a beacon of hope. His expertise spans beyond simple horoscope reading
              to deep Tantra, Mantra, and Vastu solutions that harmonize your life with the universe.
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
               {['Daily Rashifal', 'Vastu Consultation', 'Gemstone Therapy', 'Tantra Remedies'].map(item => (
                 <div key={item} className="flex items-center gap-2">
                   <span className="text-astro-gold">✦</span> {item}
                 </div>
               ))}
            </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-astro-gold/20 blur-2xl rounded-full transform rotate-12"></div>
             <ImgWithFallback
                src={PROFILE}
                alt="Guruji"
                className="relative rounded-2xl shadow-2xl border border-white/10 w-full max-w-sm mx-auto transform hover:scale-[1.02] transition duration-500"
             />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- RASHI GRID ------------------------- */
function RashiGrid() {
  return (
    <section id="rashi" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Zodiac Characteristics</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-astro-gold to-transparent mx-auto"></div>
          <p className="mt-4 text-gray-400">Discover the cosmic imprint on your personality</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {RASHI.map((r) => (
            <article
              key={r.name}
              className="group relative bg-astro-purple/20 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:bg-astro-purple/40 hover:border-astro-gold/30 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-astro-gold to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition duration-500 blur"></div>

              <div className="relative flex flex-col items-center text-center">
                <div className="text-5xl mb-4 text-astro-gold drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]">{r.symbol}</div>
                <h3 className="font-serif font-bold text-lg text-white mb-2">{r.name}</h3>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors">{r.traits}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Decorative Orbs replacing RASHI_LEFT/RIGHT */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-astro-gold/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}

/* ------------------------- VIDEOS ------------------------- */
function Videos() {
  return (
    <section id="videos" className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-4">
        <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">Popular Videos</h3>
        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="text-astro-gold hover:text-white transition text-sm flex items-center gap-1">
          View Channel <span>→</span>
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {VIDEOS.map((id) => (
          <div key={id} className="group relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-lg bg-black">
            <iframe
              className="w-full h-full opacity-90 group-hover:opacity-100 transition duration-500"
              src={`https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`}
              title={`YouTube video ${id}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------- CONTACT ------------------------- */
function Contact() {
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwtX5jWy5AzW8u6MbScaRJEXi_L3MUDi0FlQYVsQwVX5-qq-tHzdlNtLhbUJ4Ihigef/exec";

  const canSendNow = () => {
    try {
      const last = localStorage.getItem("lastSubmitTime");
      if (!last) return true;
      return (Date.now() - Number(last)) > 30 * 1000;
    } catch { return true; }
  };

  const markSent = () => { try { localStorage.setItem("lastSubmitTime", String(Date.now())); } catch {} };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSendNow()) { setMessage("Please wait 30 seconds before sending another message."); return; }

    setSending(true); setMessage("");
    const form = e.target;
    const payload = {
       name: form.name.value.trim(),
       email: form.email.value.trim(),
       phone: form.phone.value.trim(),
       message: form.message.value.trim(),
       hp: form.hp ? form.hp.value : "",
       ts: Number(form.ts ? form.ts.value : Date.now()),
       source: "Website"
    };

    if (!payload.name || !payload.email || !payload.message) {
        setSending(false); setMessage("Please fill required fields."); return;
    }

    try {
      // Mock success if URL is placeholder, otherwise fetch
      if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_SCRIPT")) {
         await new Promise(r => setTimeout(r, 1000)); // fake delay
         setMessage("✅ Message simulated (no backend connected).");
      } else {
         const res = await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" }, // CORS fix for Google Scripts often needs no-cors or text/plain
            body: JSON.stringify(payload),
         });
         // Google Apps Script usually returns opaque response with 'no-cors', or JSON
         // Assuming generic success for this template
         setMessage("✅ Thank you — your message was submitted.");
      }
      form.reset();
      markSent();
    } catch (err) {
      console.error(err);
      setMessage("❌ Network error — please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
           <h3 className="text-3xl font-serif font-bold text-white mb-2">Begin Your Journey</h3>
           <p className="text-astro-gold">Consultation & Guidance</p>
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-2xl shadow-2xl border border-astro-gold/20">
           <div className="grid md:grid-cols-3 gap-8 mb-10 border-b border-white/5 pb-10">
              <a href="https://wa.me/919875605769" target="_blank" rel="noreferrer" className="flex flex-col items-center text-center group">
                 <div className="w-12 h-12 bg-emerald-900/50 rounded-full flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-110 transition">💬</div>
                 <div className="font-semibold text-white">WhatsApp</div>
                 <div className="text-xs text-gray-400">+91 9875605769</div>
              </a>
              <a href="tel:+919748289424" className="flex flex-col items-center text-center group">
                 <div className="w-12 h-12 bg-indigo-900/50 rounded-full flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition">📞</div>
                 <div className="font-semibold text-white">Call Now</div>
                 <div className="text-xs text-gray-400">+91 9748289424</div>
              </a>
              <a href="mailto:goutamchakraborty.astro@gmail.com" className="flex flex-col items-center text-center group">
                 <div className="w-12 h-12 bg-sky-900/50 rounded-full flex items-center justify-center text-sky-400 mb-3 group-hover:scale-110 transition">✉️</div>
                 <div className="font-semibold text-white">Email</div>
                 <div className="text-xs text-gray-400">goutamchakraborty.astro</div>
              </a>
           </div>

           <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                 <input name="name" placeholder="Your Name" className="bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-astro-gold transition" required />
                 <input name="email" type="email" placeholder="Your Email" className="bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-astro-gold transition" required />
              </div>
              <input name="phone" type="tel" placeholder="Your Phone (optional)" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-astro-gold transition" />
              <textarea name="message" rows="4" placeholder="How can Guruji help you?" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-astro-gold transition" required />

              <input name="hp" type="hidden" />
              <input name="ts" type="hidden" />

              <button type="submit" disabled={sending} className="w-full py-4 bg-gradient-to-r from-astro-gold to-yellow-600 text-astro-dark font-bold rounded-lg hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] transition-all duration-300 uppercase tracking-widest text-sm">
                {sending ? "Sending..." : "Send Message"}
              </button>

              {message && <div className="text-center text-sm text-astro-gold mt-4">{message}</div>}
           </form>
        </div>
      </div>

       {/* floating WhatsApp CTA */}
       <a href="https://wa.me/919875605769" target="_blank" rel="noreferrer" className="fixed right-6 bottom-6 z-50 rounded-full bg-emerald-600 text-white shadow-[0_0_20px_rgba(0,255,100,0.3)] p-4 flex items-center justify-center hover:bg-emerald-500 hover:scale-110 transition duration-300">
        <span className="text-2xl">💬</span>
      </a>
    </section>
  );
}

/* ------------------------- FOOTER ------------------------- */
function Footer() {
  return (
    <footer className="relative bg-black text-gray-400 border-t border-white/10 mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12 relative z-10">
        <div className="md:col-span-2">
          <div className="font-serif text-2xl text-white mb-4">Astro Guru <br/> <span className="text-astro-gold">Goutam Chakraborty</span></div>
          <p className="text-sm leading-relaxed mb-6 max-w-sm">
            Illuminating paths through ancient Vedic wisdom.
            Providing authentic guidance for those seeking balance in a chaotic world.
          </p>
          <div className="flex gap-4">
             {/* Social icons placeholders */}
             <div className="w-8 h-8 rounded bg-white/10 hover:bg-astro-gold hover:text-black flex items-center justify-center transition cursor-pointer">FB</div>
             <div className="w-8 h-8 rounded bg-white/10 hover:bg-astro-gold hover:text-black flex items-center justify-center transition cursor-pointer">IG</div>
             <div className="w-8 h-8 rounded bg-white/10 hover:bg-astro-gold hover:text-black flex items-center justify-center transition cursor-pointer">YT</div>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-white font-bold mb-6">Services</h4>
          <ul className="space-y-3 text-sm">
            <li>Kundali Matching</li>
            <li>Vastu Consultation</li>
            <li>Gemstone Recommendation</li>
            <li>Career Guidance</li>
            <li>Health Predictions</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#about" className="hover:text-astro-gold transition">About Guruji</a></li>
            <li><a href="#rashi" className="hover:text-astro-gold transition">Zodiac Signs</a></li>
            <li><a href="#contact" className="hover:text-astro-gold transition">Book Appointment</a></li>
            <li><a href="https://wa.me/919875605769" className="hover:text-astro-gold transition">WhatsApp Chat</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-8 text-center text-xs relative z-10">
        © {new Date().getFullYear()} Astro Guru Goutam Chakraborty. All rights reserved.
      </div>

      {/* Footer Decoration */}
      <ImgWithFallback src={GANESHA} alt="Ganesha" className="absolute -right-10 -bottom-10 w-64 opacity-10 pointer-events-none grayscale invert" fallback={null} />
    </footer>
  );
}

/* ------------------------- APP ROOT ------------------------- */
export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 50); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen text-slate-200 selection:bg-astro-gold selection:text-astro-dark">
      {/* Stars Background */}
      <div className="stars"></div>

      <Header scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <RashiGrid />
        <Videos />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
