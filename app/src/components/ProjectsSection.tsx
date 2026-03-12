"use client";

import FadeInSection from "./FadeInSection";

const projects = [
  {
    id: "01",
    name: "GPS DENIED DRONE",
    tag: "Drones · AI · Autonomy",
    description:
      "AI-powered drone system for autonomous navigation in GPS-denied environments with real-time obstacle avoidance using computer vision.",
    specs: [
      { label: "Stack", value: "ROS" },
      { label: "Vision", value: "CV" },
      { label: "Lang", value: "Python" },
    ],
    status: "ACTIVE",
  },
  {
    id: "02",
    name: "VISUAL CLUES INDOOR DRONE",
    tag: "Drones · Deep Learning",
    description:
      "Drone capable of navigating complex indoor environments autonomously using visual markers and deep learning-based scene understanding.",
    specs: [
      { label: "Framework", value: "ROS2" },
      { label: "Model", value: "DL" },
      { label: "Lang", value: "Python" },
    ],
    status: "IN DEVELOPMENT",
  },
  {
    id: "03",
    name: "ENERGY EFFICIENT VTOL",
    tag: "Space Tech · Hybrid Airframe",
    description:
      "A hybrid fixed-wing VTOL platform engineered for extended endurance and efficient cruise flight, with custom PCB avionics.",
    specs: [
      { label: "Core", value: "Embedded C" },
      { label: "Hardware", value: "PCB" },
      { label: "Analysis", value: "Data" },
    ],
    status: "PROTOTYPE",
  },
  {
    id: "04",
    name: "SAR: SEARCH & RESCUE",
    tag: "AI · Computer Vision",
    description:
      "CNN-based drone system for automated human detection in disaster zones, reporting GPS coordinates in real time to rescue teams.",
    specs: [
      { label: "Framework", value: "YOLO" },
      { label: "ML", value: "PyTorch" },
      { label: "Training", value: "TF" },
    ],
    status: "ACTIVE",
  },
  {
    id: "05",
    name: "BEACH GARBAGE DRONE",
    tag: "Drones · Environment",
    description:
      "Autonomous drone system that detects and classifies coastal garbage using aerial imaging and real-time telemetry.",
    specs: [
      { label: "Control", value: "PID" },
      { label: "Sensor", value: "IMU" },
      { label: "Link", value: "Telemetry" },
    ],
    status: "COMPLETE",
  },
  {
    id: "06",
    name: "BUDGET ESP DRONE",
    tag: "Robotics · Embedded",
    description:
      "Affordable WiFi-controlled drone built on ESP microcontrollers — designed to democratise drone development in student teams.",
    specs: [
      { label: "Protocol", value: "ROS" },
      { label: "Nav", value: "SLAM" },
      { label: "Control", value: "WiFi" },
    ],
    status: "COMPLETE",
  },
];

const statusColor: Record<string, string> = {
  ACTIVE:           "text-green-400  border-green-400/40  bg-green-400/5",
  "IN DEVELOPMENT": "text-yellow-400 border-yellow-400/40 bg-yellow-400/5",
  PROTOTYPE:        "text-sky-400    border-sky-400/40    bg-sky-400/5",
  COMPLETE:         "text-gray-400   border-gray-400/40   bg-gray-400/5",
};

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 w-full pt-16 pb-12 px-4 sm:px-6 md:pt-32 md:pb-24 md:px-8 bg-[#050505]/95 backdrop-blur-sm pointer-events-auto border-t border-white/5"
    >
      <FadeInSection>
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="mb-10 md:mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              OUR PROJECTS
            </h2>
            <p className="text-gray-500 text-sm md:text-base font-light max-w-xs leading-relaxed text-left sm:text-right">
              7+ projects spanning drones, AI, robotics & space tech — all built in-house.
            </p>
          </div>

          {/* Stats row */}
          <FadeInSection>
            <div className="grid grid-cols-3 gap-4 md:gap-8 mb-14 md:mb-20">
              {[
                { value: "7+", label: "Projects" },
                { value: "10",  label: "Members" },
                { value: "3",  label: "Awards Won" },
              ].map((s) => (
                <div key={s.label} className="text-center p-4 md:p-6 rounded-xl border border-white/5 bg-white/[0.02]">
                  <p className="text-3xl md:text-5xl font-black text-white mb-1">{s.value}</p>
                  <p className="text-[10px] md:text-xs text-gray-500 tracking-widest uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeInSection>

          {/* Project cards */}
          <div className="flex flex-col gap-5 md:gap-6">
            {projects.map((project, i) => (
              <FadeInSection key={project.id}>
                <div
                  className="group relative rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-white/25 hover:bg-white/[0.05]"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Top glow on hover */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-5 md:gap-10 items-start">

                    {/* Index + status */}
                    <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-3 md:min-w-[80px]">
                      <span className="text-4xl md:text-5xl font-black text-white/8 select-none leading-none">
                        {project.id}
                      </span>
                      <span className={`text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full border ${statusColor[project.status] ?? "text-gray-400 border-gray-400/30"}`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Name + description */}
                    <div className="space-y-2">
                      <p className="text-xs tracking-widest text-gray-500 uppercase">{project.tag}</p>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
                        {project.name}
                      </h3>
                      <p className="text-gray-400 leading-relaxed text-sm md:text-base font-light max-w-2xl">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech specs */}
                    <div className="grid grid-cols-3 md:grid-cols-1 gap-4 md:gap-5 md:min-w-[110px]">
                      {project.specs.map((spec) => (
                        <div key={spec.label} className="flex flex-col gap-0.5">
                          <span className="text-[10px] text-gray-600 tracking-widest uppercase">{spec.label}</span>
                          <span className="text-sm md:text-base font-bold text-white tracking-tight">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          <p className="mt-14 md:mt-20 text-center text-gray-600 text-xs tracking-widest uppercase">
            🏆 CONVERGE 3.0 Winners — 1st Place · AEROVISION Project · ARC 2026
          </p>
        </div>
      </FadeInSection>
    </section>
  );
}
