import { motion, AnimatePresence  } from 'framer-motion'
import NavBar from '../components/nav'
import React, { useState, useEffect } from "react";
import { section } from 'framer-motion/client';

// ASART Landing Page - Single-file React component
// Usage notes (put in your project root):
// 1. Install dependencies: npm i framer-motion
// 2. Tailwind must be configured in your project.
// 3. Add fonts (Poppins, Inter) in your index.html or tailwind config.

const stats = [
  { label: 'African Countries', value: '20+' },
  { label: 'Student Creatives', value: '10,000+' },
  { label: 'Award Categories', value: '6' },
  { label: 'Shared Vision', value: 'Empower Africa' },
]

// const testimonials = [
//   { quote: 'asart.online gave me visibility and helped me sell my first painting online.', author: 'Tari B., University of Lagos' },
//   { quote: "It's more than a festival — it’s a movement for Africa’s creative youth.", author: 'Nana A., University of Ghana' },
//   { quote: 'Being part of ASART Festival opened doors to collaborations and sponsorships.', author: 'Fatou S., University of Dakar' },
// ]
const testimonials = [
  {
    quote:
      "The ASART Festival gave me confidence to share my work with the world. It’s an amazing platform for students!",
    author: "Amara E.",
    image: "/Images/amara.png",
  },
  {
    quote:
      "I met so many talented creatives across Africa. The exposure and feedback were beyond what I expected.",
    author: "David O.",
    image: "/Images/david.png",
  },
  {
    quote:
      "This event is proof that creativity can connect people across borders and disciplines.",
    author: "Zainab K.",
    image: "/Images/zainab.png",
  },
  {
    quote:
      "It’s more than a festival — it’s a movement that inspires young artists to think globally.",
    author: "Chinedu L.",
    image: "/Images/chinedu.png",
  },
];

const fadeInVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
export default function ASARTLandingPage() {  
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section>
        <div className="font-sans text-gray-800 antialiased">
          <NavBar />
      <main className="min-h-screen">
        {/* HERO */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-white via-purple-50 to-white">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10 animate-gradient-move bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#6B21A8] via-[#C4B5FD] to-transparent opacity-20" />

      {/* Floating icons */}
      <motion.img
        src="/icons/mask.png"
        alt=""
        className="absolute w-18 top-20 left-10 opacity-40 sm:w-12 lg:w-20"
        animate={{ y: [0, 20, 0], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
       <motion.img
        src="/icons/eye.png"
        alt=""
        className="absolute w-18 top-90 left-[700px] opacity-40 sm:w-12 lg:w-20 sm:left-[200px] lg:left-[700px] sm:top-60 lg:totp-90"
        animate={{ y: [0, 20, 0], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      {/* <motion.img
        src="/icons/paint.png"
        alt=""
        className="absolute w-22 bottom-20 right-10 opacity-40"
        animate={{ y: [0, -15, 0], rotate: [0, -5, 5, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      /> */}

      <div className="container mx-auto px-6 sm:px-[0px] lg:px-12 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-[160%]">
          <div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-extrabold tracking-tight text-gray-900 leading-tight sm:max-w-[70%] lg:max-w-full sm:text-2xl lg:text-6xl"
            >
              Where Africa’s Next Generation of Creatives Take the Stage
            </motion.h1>

            <motion.p
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.5 }}
              className="mt-6 text-lg sm:text-[14px] lg:text-lg text-gray-700 max-w-2xl sm:max-w-[70%] lg:max-w-2xl"
            >
              The African Students Art (ASART) Festival 2026 — a Pan-African
              celebration of Africa’s vibrant student creativity, talent and
              cultural expression. Showcase your art. Connect with peers. Compete
              for recognition across the continent.
            </motion.p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#submit"
                className="inline-flex items-center gap-3 bg-[#6B21A8] hover:bg-[#5a1990] text-white px-5 py-3 rounded-2xl font-semibold shadow-lg"
              >
                🎨 Submit Your Artwork
              </a>
              <a
                href="#partners"
                className="inline-flex items-center gap-3 border-2 border-[#6B21A8] text-[#6B21A8] px-5 py-3 rounded-2xl font-semibold hover:bg-[#6B21A8] hover:text-white transition-all"
              >
                🤝 Become a Partner
              </a>
            </div>

            <p className="mt-4 text-sm text-gray-600 sm:w-[70%] lg:w-full">
              Join thousands of young artists shaping Africa’s creative future.
            </p>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-1 gap-12 lg:grid-cols-4 sm:pl-[10px] lg:pl-0">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/80 rounded-lg p-4 w-[120%] shadow-sm flex flex-col sm:w-[60%] lg:w-[120%] "
                >
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

        {/* ABOUT */}
        <section className="container mx-auto px-6 sm:px-2 lg:px-12 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <img className='rounded-lg shadow-lg' src="/Images/art3.png" alt="" />
            </div>
            <div>
              <h2 className="text-3xl font-bold sm:text-2xl lg:text-3xl">Empowering Young Creatives Across Africa</h2>
              <p className="mt-4 text-gray-700 leading-relaxed sm:text-sm lg:text-lg">ASART Festival 2026 is a platform celebrating the brilliance, diversity and innovation of Africa’s student creatives. From visual arts and photography to digital design and performance, the festival provides a space for students across the continent to tell their stories, showcase their work and gain global exposure.</p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="bg-[#6B21A8] text-white p-4 rounded-lg shadow-sm hover:bg-[#6B21D5]">
                    <div className="text-lg font-bold">{s.value}</div>
                    <div className="text-xs opacity-90 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-yellow-100 border-l-4 border-yellow-300 p-4 rounded">
                <div className="font-semibold">Mission:</div>
                <div className="text-sm mt-1">To empower African student artists through exposure, digital inclusion and opportunities for career growth and creative recognition.</div>
              </div>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="bg-white/60 py-12">
          <div className="container mx-auto px-6 lg:px-12">
            <h3 className="text-2xl font-bold">What to Expect at ASART Festival 2026</h3>
            <p className="mt-2 text-gray-600 max-w-2xl">From immersive virtual galleries to mentorship, awards and an art marketplace — here’s what the festival offers.</p>

            <div className="mt-8 grid lg:grid-cols-3 gap-6">
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/Virtual.png" alt="" />
                  <div className="text-lg font-semibold">Virtual Art Showcase</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Step into immersive online galleries where students display their creative works to a continental audience.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/Creative.png" alt="" />
                  <div className="text-lg font-semibold">Creative Awards</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Compete in multiple award categories judged by leading African creatives and industry experts.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/Mentorships.png" alt="" />
                  <div className="text-lg font-semibold">Masterclasses & Mentorships</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Learn from top artists, curators and creative entrepreneurs through virtual workshops.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/Marketplace.png" alt="" />
                  <div className="text-lg font-semibold">Art Marketplace</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Monetize your talent — sell physical or digital artwork directly to buyers and collectors.</div>
                </motion.div>
                 <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/Cultural.png" alt="" />
                  <div className="text-lg font-semibold">Cultural Exchange</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Collaborate with peers across Africa, celebrate diverse traditions and build lasting creative relationships.</div>
                </motion.div>
            </div>
          </div>
        </section>

        {/* SUBMIT */}
        <section id="submit" className="container mx-auto px-6 sm:px-[5px] lg:px-12 py-14">
          <div className="rounded-2xl bg-gradient-to-r from-[#6B21A8] to-[#8B5CF6] text-white p-10 shadow-xl sm:p-4 lg:p-10">
            <div className="grid lg:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-3xl font-bold sm:text-2xl lg:text-3xl">Showcase Your Art. Share Your Story. Be Discovered.</h3>
                <p className="mt-4 text-sm opacity-90">Are you a student artist, designer or performer between ages 16 and 35? This is your chance to shine on a Pan-African stage. Submit your best work and gain visibility, mentorship and awards that can launch your career.</p>
                <div className="mt-6 flex gap-4 sm:flex-col lg:flex-row">
                  <a href="/submit" className="inline-flex items-center gap-3 bg-white text-[#6B21A8] px-[10px] py-[10px] rounded-2xl font-semibold">🎨 Submit Your Artwork Now</a>
                  <div className="text-xs opacity-90 self-end mt-2">Entry submission opens April 2026.</div>
                </div>
              </div>

              <div className="bg-white/10 p-4 rounded-lg">
                <div className="text-sm">Quick entry checklist</div>
                <ul className="mt-3 text-sm space-y-2 opacity-95">
                  <li>• Student status (16–35 years)</li>
                  <li>• High-res images or digital files</li>
                  <li>• Short artist statement</li>
                  <li>• Category selection</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PARTNERS */}
        <section id="partner" className="container mx-auto px-6 sm:px-2 lg:px-12 py-14">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold">Empower the Next Generation of African Creatives</h3>
              <p className="mt-4 text-gray-700">ASART Festival 2026 welcomes forward-thinking organizations, brands and institutions that share our vision for a thriving creative Africa. As a sponsor or partner, your brand gains authentic engagement, meaningful visibility and access to Africa’s most promising young creators.</p>

              <ul className="mt-4 space-y-2 text-sm">
                <li>• Brand visibility across festival streams and digital galleries</li>
                <li>• Direct engagement with student talents and universities</li>
                <li>• Impact-driven partnership reports and creative analytics</li>
              </ul>

              <div className="mt-6">
                <a href="/sponsor" className="inline-flex items-center gap-3 border-2 border-[#6B21A8] text-[#6B21A8] px-5 py-3 rounded-2xl font-semibold hover:bg-[#6B21A8] hover:text-white transition">🤝 Become a Sponsor</a>
              </div>
            </div>

            <div>
              <div className="rounded-lg bg-gray-50 p-6 shadow">
                <div className="text-sm font-semibold mb-3">Trusted by (placeholder)</div>
                <div className="grid grid-cols-3 gap-4 opacity-80">
                    <img className='shadow-md rounded-lg' src="/icons/v logo.png" alt="" />
                    <img className='shadow-md rounded-lg' src="/icons/asart.png" alt="" />
                    <img className='shadow-md rounded-lg' src="/icons/paystack.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AWARDS */}
        <section className="bg-white/60 py-12">
          <div className="container mx-auto px-6 lg:px-12">
            <h3 className="text-2xl font-bold">Celebrating Creativity in All Forms</h3>
            <p className="mt-2 text-gray-600 max-w-2xl">Each category honors authenticity, creativity and cultural depth.</p>

            <div className="mt-6 grid sm:grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/art pre.png" alt="" />
                  <div className="text-lg font-semibold sm:text-center lg:text-left">Visual Arts Excellence</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Celebrating mastery in painting, drawing, sculpture, and mixed media that reflect creativity, technique, and a powerful visual message.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/photography.png" alt="" />
                  <div className="text-lg font-semibold sm:text-center lg:text-left">Photography & Digital Imaging</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Honoring striking compositions that capture emotion, perspective, and storytelling through the lens or digital design.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/performance.png" alt="" />
                  <div className="text-lg font-semibold sm:text-center lg:text-left">Performance & Expression</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Recognizing captivating stage performances, dance, spoken word, and dramatic art that move audiences through authentic emotion.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/heritage.png" alt="" />
                  <div className="text-lg font-semibold sm:text-center lg:text-left">Cultural Heritage Interpretation</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Showcasing creative works that preserve, reinterpret, and celebrate African traditions, values, and ancestral narratives through modern art forms.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/innovation.png" alt="" />
                  <div className="text-lg font-semibold">Creative Innovation</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Highlighting groundbreaking ideas that merge art, technology, and design to solve real-world challenges and inspire new perspectives.</div>
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="p-6 rounded-2xl border shadow-sm bg-white flex justify-center items-center flex-col">
                  <img  className="w-[15%]" src="/icons/Campus.png" alt="" />
                  <div className="text-lg font-semibold sm:text-center lg:text-left">Campus Art Influencer of the Year</div>
                  <div className="mt-3 text-sm text-gray-600 text-center">Rewarding dynamic student creators who use their artistic voice and online presence to shape trends, inspire peers, and amplify campus creativity.</div>
                </motion.div>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="container mx-auto px-6 sm:px-2 lg:px-12 py-14">
      <h3 className="text-2xl font-bold">ASART Festival 2026 — Key Dates</h3>

      {/* Timeline Grid */}
      <div className="mt-8 grid sm:grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Milestone 1 */}
        <motion.div
          variants={fadeInVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="p-6 rounded-2xl border bg-white"
        >
          <img className="w-[7%]" src="/icons/call.png" alt="" />
          <div className="font-semibold mt-2">Call for Submissions</div>
          <div className="text-sm text-gray-600 mt-2">
            Artists register and upload their works
          </div>
          <div className="mt-3 text-xs font-mono text-gray-500">
            Apr – Jun 2026
          </div>
        </motion.div>

        {/* Milestone 2 */}
        <motion.div
          variants={fadeInVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="p-6 rounded-2xl border bg-white"
        >
          <img className="w-[9%]" src="/icons/Voting.png" alt="" />
          <div className="font-semibold mt-2">Public Voting</div>
          <div className="text-sm text-gray-600 mt-2">
            Audience engagement and People's Choice voting
          </div>
          <div className="mt-3 text-xs font-mono text-gray-500">Jul 2026</div>
        </motion.div>

        {/* Milestone 3 */}
        <motion.div
          variants={fadeInVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="p-6 rounded-2xl border bg-white"
        >
          <img className="w-[8%]" src="/icons/Review.png" alt="" />
          <div className="font-semibold mt-2">Jury Review</div>
          <div className="text-sm text-gray-600 mt-2">
            Expert panel evaluates shortlisted entries
          </div>
          <div className="mt-3 text-xs font-mono text-gray-500">Aug 2026</div>
        </motion.div>

        {/* Milestone 4 */}
        <motion.div
          variants={fadeInVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="p-6 rounded-2xl border bg-white"
        >
          <img className="w-[8%]" src="/icons/Festival.png" alt="" />
          <div className="font-semibold mt-2">Festival Week</div>
          <div className="text-sm text-gray-600 mt-2">
            Live online exhibitions, workshops, and awards
          </div>
          <div className="mt-3 text-xs font-mono text-gray-500">Sept 2026</div>
        </motion.div>
      </div>

      {/* Button */}
      <div className="mt-6">
        <a
          className="inline-flex items-center gap-3 bg-[#FBBF24] px-4 py-2 rounded-md font-semibold sm:text-sm lg:text-md"
          href="/"
        >
          📅 Add to Calendar / Pre-register
        </a>
      </div>
    </section>
        {/* TESTIMONIALS */}
         <section id='testimony' className="bg-gradient-to-br from-purple-50 to-white py-16">
          <div  className="container mx-auto px-6 sm:px-2 lg:px-12 text-center">
            <h3 className="text-2xl font-bold">What Creatives Are Saying</h3>

            <div className="relative mt-10 h-40 sm:h-44 flex justify-center items-center sm:mt-[70px] sm:mb-[10px] lg:mt-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="max-w-xl mx-auto bg-gray-200 px-[20px] py-[20px] rounded-lg shadow-md"
                >
                  {current.image && (
                    <div className="flex justify-center mb-4">
                      <img
                        src={current.image}
                        alt={current.author}
                        className="w-14 h-14 rounded-full object-cover border-2 border-purple-200 shadow-sm"
                      />
                    </div>
                  )}
                  <p className="text-gray-700 text-base italic leading-relaxed">
                    “{current.quote}”
                  </p>
                  <div className="mt-3 text-sm font-semibold text-gray-600">
                    — {current.author}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <a
              href="/stories"
              className="mt-8 inline-flex items-center gap-2 text-purple-700 font-semibold hover:underline"
            >
              See More Stories →
            </a>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-14">
          <div className="container mx-auto px-6 sm:px-[10px] lg:px-6">
            <div className="rounded-3xl bg-[#6B21A8] text-white p-10 shadow-xl text-center sm:p-2 lg:p-10">
              <h3 className="text-3xl font-bold">Be Part of Africa’s Creative Renaissance</h3>
              <p className="mt-4 max-w-2xl mx-auto">Whether you’re an artist ready to showcase your work or a sponsor eager to make an impact — ASART Festival 2026 is your stage. Let’s celebrate Africa’s creative future together.</p>
              <div className="mt-6 flex flex-col sm:flex-col lg:flex-row justify-center gap-4">
                <a href="#submit" className="inline-flex items-center gap-3 bg-white text-[#6B21A8] px-6 py-3 rounded-2xl font-semibold">🎨 Register as an Artist</a>
                <a href="#" className="inline-flex items-center gap-3 border-2 border-white text-white px-6 py-3 rounded-2xl font-semibold sm:px-2 lg:px-6">💌 Subscribe for Festival Updates</a>
              </div>
              <div className="mt-6 opacity-80">#ASARTFESTIVAL2026 • #CelebrateAfricanCreativity</div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-50 border-t mt-8">
          <div className="container mx-auto px-6 lg:px-12 py-8">
            <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <div className="font-bold text-xl">ASART.ONLINE</div>
                <div className="text-sm text-gray-600 mt-2">African Students Art Festival 2026</div>
              </div>

              <div>
                <div className="font-semibold">Quick Links</div>
                <ul className="mt-3 text-sm space-y-2 text-gray-600">
                  <li><a href="#about" className="hover:underline">About</a></li>
                  <li><a href="#awards" className="hover:underline">Awards</a></li>
                  <li><a href="#submit" className="hover:underline">Submissions</a></li>
                  <li><a href="#partners" className="hover:underline">Sponsors</a></li>
                  <li><a href="/contact" className="hover:underline">Contact</a></li>
                </ul>
              </div>

              <div>
                <div className="font-semibold">Contact</div>
                <div className="text-sm text-gray-600 mt-3">📩 hello@asart.online</div>
                <div className="mt-4 flex gap-3 text-gray-600">
                    <img className='w-8 h-8' src="/icons/ig.png" alt="" />
                    <img className='w-8 h-8' src="/icons/yt.png" alt="" />
                    <img className='w-6 h-6 mt-[5px]' src="/icons/x.png" alt="" />
                </div>
              </div>
            </div>

            <div className="mt-6 text-xs text-gray-500">© 2025 African Students Art Network. All Rights Reserved.</div>
          </div>
        </footer>
      </main>
    </div>
    </section>
  )
}
