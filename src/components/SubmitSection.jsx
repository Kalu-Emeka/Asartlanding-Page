// import React from "react";

// const SubmitSection = () => {
//   const handleScrollToRegister = (e) => {
//     e.preventDefault();
//     const target = document.getElementById("register");
//     if (target) {
//       target.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <section
//       id="submit"
//       className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
//     >
//       {/* Background Art / Splash */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('/assets/images/art-splash-bg.jpg')", // Replace with your asset path
//         }}
//       ></div>

//       {/* Optional animated overlay */}
//       <div className="absolute inset-0 bg-gradient-to-br from-[#6B21A8]/80 via-[#8B5CF6]/70 to-[#E9D5FF]/70 mix-blend-multiply"></div>

//       {/* Content Block */}
//       <div className="relative z-10 text-center text-white max-w-3xl px-6">
//         <h2 className="text-4xl md:text-5xl font-bold leading-tight">
//           Showcase Your Art. Share Your Story. Be Discovered.
//         </h2>

//         <p className="mt-4 text-sm md:text-base opacity-90">
//           Are you a student artist, designer, or performer between ages 16 and
//           35? This is your chance to shine on a Pan-African stage. Submit your
//           best work and gain visibility, mentorship, and awards that can launch
//           your career.
//         </p>

//         <div className="mt-8 flex flex-col items-center gap-2">
//           <a
//             href="#register"
//             onClick={handleScrollToRegister}
//             className="inline-flex items-center gap-2 bg-white text-[#6B21A8] px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-[#6B21A8] hover:to-[#FFD700] hover:text-white shadow-lg"
//           >
//             🎨 Submit Your Artwork Now
//           </a>
//           <div className="text-xs opacity-80">
//             Entry submission opens <span className="font-semibold">April 2026</span>.
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SubmitSection;
import React from "react";
import { motion } from "framer-motion";

const floatingVariants = {
  float: {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const SubmitSection = () => {
  const handleScrollToRegister = (e) => {
    e.preventDefault();
    const target = document.getElementById("register");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="submit"
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/images/artboard-bg.jpg')", // replace with your actual image
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6B21A8]/80 via-[#8B5CF6]/70 to-[#FFD700]/50 mix-blend-multiply"></div>

      {/* Floating Art Icons */}
      <motion.img
        src="/icons/mask.png"
        alt="brush"
        className="absolute top-20 left-10 w-10 opacity-80"
        variants={floatingVariants}
        animate="float"
      />
      <motion.img
        src="/icons/eye.png"
        alt="palette"
        className="absolute bottom-20 right-10 w-12 opacity-80"
        variants={floatingVariants}
        animate="float"
        transition={{ delay: 1 }}
      />
      <motion.img
        src="/icons/paint.png"
        alt="splash"
        className="absolute top-1/3 right-1/4 w-20 opacity-70"
        variants={floatingVariants}
        animate="float"
        transition={{ delay: 2 }}
      />

      {/* Main Text Content */}
      <div className="relative z-10 text-center text-white max-w-3xl px-6">
        {/* Below your SubmitSection in LandingPage.jsx */}
      <div id="register" className="pt-20 scroll-mt-24">
        {/* 👇 Replace this with your real submission form component */}
        <div className="container mx-auto px-6 py-20">
          <h3 className="text-3xl font-bold text-center text-[#6B21A8] mb-6">
            Submit Your Artwork
          </h3>
          <p className="text-center text-gray-600 max-w-xl mx-auto mb-10">
            Fill in your details, upload your artwork, and join the movement to showcase young African creativity.
          </p>

          {/* Example placeholder form */}
          <form className="max-w-xl mx-auto bg-white rounded-2xl shadow p-8 space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
            <input
              type="file"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#6B21A8] to-[#FFD700] text-white font-semibold py-2 rounded-lg hover:opacity-90 transition"
            >
              Submit Artwork
            </button>
          </form>
        </div>
      </div>

      </div>
    </section>
  );
};

export default SubmitSection;
