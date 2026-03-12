import Spline from '@splinetool/react-spline';
import HeroOverlay from '../components/HeroOverlay';
import InteractionBlocker from '../components/InteractionBlocker';
import FadeInSection from '../components/FadeInSection';
import ProjectsSection from '../components/ProjectsSection';
import MembersSection from '../components/MembersSection';

export default function Home() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden text-white font-[family-name:var(--font-geist-sans)] bg-[#050505] scroll-smooth">

      {/* 3D Scene Background Element - Fixed In place */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-auto">
        <InteractionBlocker>
          <Spline
            scene="https://prod.spline.design/iGeoBXbagF2B1Smq/scene.splinecode"
          />
        </InteractionBlocker>
      </div>

      {/* Hero Overlay Section - Needs to take up the first viewport */}
      <div id="home" className="relative z-10 w-full h-screen pointer-events-none">
        <HeroOverlay />
      </div>

      {/* Experience Section */}
      <section id="experience" className="relative z-10 w-full min-h-screen pt-24 pb-16 px-4 sm:px-6 md:pt-32 md:pb-24 md:px-8 bg-[#050505]/95 backdrop-blur-sm pointer-events-auto">
        <FadeInSection>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-widest mb-10 md:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              EXPERIENCE
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div className="space-y-4 md:space-y-8">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">The Next Generation of Flight</h3>
                <p className="text-gray-400 leading-relaxed text-base sm:text-lg font-light">
                  Our drones are engineered for unparalleled performance, blending cutting-edge aerodynamics with state-of-the-art materials. Experience the thrill of true freedom with precise control and unmatched stability.
                </p>
              </div>

              <div className="space-y-4 md:space-y-8">
                <div className="glass-panel p-5 sm:p-6 md:p-8 rounded-xl md:rounded-2xl border border-white/5 bg-white/5 backdrop-blur-lg">
                  <h4 className="text-lg md:text-xl font-bold mb-2">Immersive Control</h4>
                  <p className="text-gray-500 text-sm">Real-time haptic feedback and dynamic response curves make you feel connected to every movement.</p>
                </div>
                <div className="glass-panel p-5 sm:p-6 md:p-8 rounded-xl md:rounded-2xl border border-white/5 bg-white/5 backdrop-blur-lg">
                  <h4 className="text-lg md:text-xl font-bold mb-2">Unmatched Agility</h4>
                  <p className="text-gray-500 text-sm">Advanced stabilization algorithms ensure smooth flight even in challenging environments.</p>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Vision Section */}
      <section id="vision" className="relative z-10 w-full min-h-screen pt-24 pb-16 px-4 sm:px-6 md:pt-32 md:pb-24 md:px-8 bg-[#050505]/95 backdrop-blur-sm pointer-events-auto border-t border-white/5">
        <FadeInSection>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-widest mb-10 md:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">
              OUR VISION
            </h2>

            <div className="max-w-3xl">
              <p className="text-gray-300 leading-relaxed text-base sm:text-lg md:text-2xl font-light mb-8 md:mb-16 border-l-4 border-white pl-5 md:pl-8">
                "To push the boundaries of what's possible in the sky, creating seamless harmony between human intuition and machine precision."
              </p>

              <div className="space-y-8 md:space-y-12">
                <div>
                  <h4 className="text-base md:text-xl font-bold mb-3 md:mb-4 tracking-wider text-white">INNOVATION FIRST</h4>
                  <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                    We believe that true progress comes from questioning the status quo. Every component, line of code, and material choice is scrutinized and optimized to deliver the highest level of performance and reliability.
                  </p>
                </div>

                <div>
                  <h4 className="text-base md:text-xl font-bold mb-3 md:mb-4 tracking-wider text-white">SUSTAINABLE FUTURE</h4>
                  <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                    As we take to the skies, we remain grounded in our commitment to the planet. We are constantly exploring new ways to reduce our environmental impact, from eco-friendly manufacturing processes to highly efficient energy systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Projects Section */}
      <ProjectsSection />

      {/* Members Section */}
      <MembersSection />

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050505] py-8 md:py-12 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs md:text-sm text-center md:text-left gap-4 md:gap-0">
          <p>© 2026 ARC All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="https://www.instagram.com/arc_pcce/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
