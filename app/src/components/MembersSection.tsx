"use client";

import { motion } from "framer-motion";
import FadeInSection from "./FadeInSection";

const members = [
  {
    name: "Kenneth Almeida",
    role: "Aerospace & UAV Engineer",
    department: "UAV",
    bio: "Expert in autonomous systems and sensor fusion. Leads UAV aerodynamics, control system design, and flight-testing operations.",
    initials: "KA",
    index: "01",
  },
  {
    name: "Shreeharsh Patil",
    role: "AI & Computer Vision Lead",
    department: "AI / CV",
    bio: "Specialises in deep learning for computer vision and autonomous navigation systems. Core contributor to the GPS-denied and SAR drone projects.",
    initials: "SP",
    index: "02",
  },
  {
    name: "Ayush Shinde",
    role: "Robotics Lead",
    department: "EMBEDDED",
    bio: "Drives PCB design and embedded systems development across all ARC platforms. Ensures tight hardware-software integration on every build.",
    initials: "AS",
    index: "03",
  },
  {
    name: "Abhishek Paste",
    role: "Software Engineer",
    department: "SOFTWARE",
    bio: "Full-stack development and system integration. Builds the ground-control interfaces and data pipelines supporting ARC's drone fleet.",
    initials: "AP",
    index: "04",
  },
  {
    name: "Kori Hrushikesh",
    role: "Aerospace & UAV Engineer",
    department: "UAV",
    bio: "Drives sensor fusion and flight dynamics across ARC's UAV platforms, from control-system design through flight testing.",
    initials: "KH",
    index: "05",
  },
];

const deptColor: Record<string, string> = {
  "AI / CV":  "text-sky-400     border-sky-400/30     bg-sky-400/5",
  UAV:        "text-white        border-white/30        bg-white/5",
  EMBEDDED:   "text-yellow-400  border-yellow-400/30  bg-yellow-400/5",
  SOFTWARE:   "text-green-400   border-green-400/30   bg-green-400/5",
};

export default function MembersSection() {
  return (
    <section
      id="members"
      className="relative z-10 w-full pt-16 pb-12 px-4 sm:px-6 md:pt-32 md:pb-24 md:px-8 md:min-h-screen bg-[#050505]/95 backdrop-blur-sm pointer-events-auto border-t border-white/5"
    >
      <FadeInSection>
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="mb-10 md:mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              THE TEAM
            </h2>
            <p className="text-gray-500 text-sm md:text-base font-light max-w-xs leading-relaxed text-left sm:text-right">
              Engineers, programmers & innovators — building from napkin sketch to maiden flight.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 md:gap-6">
            {members.map((m, i) => (
              <motion.div
                key={m.index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden hover:border-white/25 hover:bg-white/[0.06] transition-all duration-500"
              >
                {/* Top glow line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex flex-col flex-1 p-6 md:p-7 gap-5">

                  {/* Avatar + index */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors duration-300">
                      <span className="text-sm font-black tracking-tight text-white/70 select-none">
                        {m.initials}
                      </span>
                    </div>
                    <span className="text-4xl font-black text-white/8 select-none leading-none">
                      {m.index}
                    </span>
                  </div>

                  {/* Department badge */}
                  <span className={`self-start text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full border ${deptColor[m.department] ?? "text-gray-400 border-gray-400/30"}`}>
                    {m.department}
                  </span>

                  {/* Name + role */}
                  <div className="space-y-1">
                    <h3 className="text-base md:text-lg font-bold tracking-tight text-white leading-snug">
                      {m.name}
                    </h3>
                    <p className="text-[11px] text-gray-500 tracking-wider uppercase">
                      {m.role}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="text-gray-500 text-sm leading-relaxed font-light flex-1">
                    {m.bio}
                  </p>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </motion.div>
            ))}
          </div>

          {/* Footer tag */}
          <p className="mt-14 md:mt-20 text-center text-gray-600 text-xs tracking-widest uppercase">
            Recruiting · Join ARC
          </p>
        </div>
      </FadeInSection>
    </section>
  );
}
