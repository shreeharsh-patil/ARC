"use client";

import FadeInSection from "./FadeInSection";

const projects = [
  {
    id: "01",
    name: "ARC — RAVEN",
    tag: "Surveillance · Recon",
    description:
      "A long-endurance fixed-wing hybrid designed for extended aerial surveillance missions. Equipped with a multi-spectral imaging payload and autonomous waypoint navigation.",
    specs: [
      { label: "Endurance", value: "4 HRS" },
      { label: "Range", value: "12 KM" },
      { label: "Payload", value: "800 G" },
    ],
    status: "IN DEVELOPMENT",
    accent: "from-white/10 to-transparent",
    borderAccent: "border-white/20",
  },
  {
    id: "02",
    name: "ARC — SPECTRE",
    tag: "Racing · FPV",
    description:
      "A sub-250g featherweight FPV racer engineered with carbon-fibre monocoque arms and a custom 4-in-1 ESC stack. Built for speed without compromise.",
    specs: [
      { label: "Top Speed", value: "180 KMH" },
      { label: "Weight", value: "210 G" },
      { label: "Response", value: "< 2 MS" },
    ],
    status: "PROTOTYPE",
    accent: "from-white/10 to-transparent",
    borderAccent: "border-white/20",
  },
  {
    id: "03",
    name: "ARC — TITAN",
    tag: "Logistics · Heavy Lift",
    description:
      "A hexacopter platform rated for 15 kg payload capacity, with redundant motor pairs and a quick-release cargo pod system. Built for last-mile delivery pipelines.",
    specs: [
      { label: "Lift Capacity", value: "15 KG" },
      { label: "Endurance", value: "22 MIN" },
      { label: "Motors", value: "6×" },
    ],
    status: "CONCEPT",
    accent: "from-white/10 to-transparent",
    borderAccent: "border-white/20",
  },
];

const statusColor: Record<string, string> = {
  "IN DEVELOPMENT": "text-green-400 border-green-400/40 bg-green-400/5",
  PROTOTYPE: "text-yellow-400 border-yellow-400/40 bg-yellow-400/5",
  CONCEPT: "text-sky-400 border-sky-400/40 bg-sky-400/5",
};

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 w-full min-h-screen pt-24 pb-16 px-4 sm:px-6 md:pt-32 md:pb-24 md:px-8 bg-[#050505]/95 backdrop-blur-sm pointer-events-auto border-t border-white/5"
    >
      <FadeInSection>
        <div className="max-w-7xl mx-auto">
          {/* Section heading */}
          <div className="mb-12 md:mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              OUR PROJECTS
            </h2>
            <p className="text-gray-500 text-sm md:text-base font-light max-w-xs leading-relaxed text-left sm:text-right">
              Each airframe is a statement — engineered from the ground up by the ARC team.
            </p>
          </div>

          {/* Project cards */}
          <div className="flex flex-col gap-6 md:gap-8">
            {projects.map((project, i) => (
              <FadeInSection key={project.id}>
                <div
                  className={`group relative rounded-2xl border ${project.borderAccent} bg-gradient-to-br ${project.accent} backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-white/30 hover:bg-white/5`}
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  {/* Subtle top-edge glow on hover */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 md:gap-12 items-start">

                    {/* Index + status */}
                    <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-3 md:min-w-[80px]">
                      <span className="text-4xl md:text-5xl font-black text-white/10 select-none leading-none">
                        {project.id}
                      </span>
                      <span
                        className={`text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full border ${statusColor[project.status] ?? "text-gray-400 border-gray-400/30"}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* Main content */}
                    <div className="space-y-3">
                      <p className="text-xs tracking-widest text-gray-500 uppercase">{project.tag}</p>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
                        {project.name}
                      </h3>
                      <p className="text-gray-400 leading-relaxed text-sm md:text-base font-light max-w-2xl">
                        {project.description}
                      </p>
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-3 md:grid-cols-1 gap-4 md:gap-5 md:min-w-[120px]">
                      {project.specs.map((spec) => (
                        <div key={spec.label} className="flex flex-col gap-0.5">
                          <span className="text-[10px] text-gray-600 tracking-widest uppercase">
                            {spec.label}
                          </span>
                          <span className="text-sm md:text-base font-bold text-white tracking-tight">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          {/* Bottom tag line */}
          <p className="mt-14 md:mt-20 text-center text-gray-600 text-xs tracking-widest uppercase">
            More airframes coming soon · ARC 2026
          </p>
        </div>
      </FadeInSection>
    </section>
  );
}
