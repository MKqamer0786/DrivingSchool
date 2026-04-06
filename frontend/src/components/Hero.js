import { useEffect, useRef } from "react";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) {
      el.classList.add("visible");
    }
  }, []);

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1635471426885-32dd6f5eab88?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwzfHxvcGVuJTIwcm9hZCUyMHN1bnJpc2UlMjBiZWF1dGlmdWwlMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzc1NDM2Njg3fDA&ixlib=rb-4.1.0&q=85"
          alt="Sunrise road landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/30" />
      </div>

      {/* Content */}
      <div
        ref={heroRef}
        className="fade-up relative z-10 container mx-auto px-6 md:px-12 lg:px-24 pt-32 pb-20"
      >
        <div className="max-w-3xl">
          <p className="uppercase tracking-[0.2em] text-xs font-bold text-[#E63946] mb-6 font-body">
            Nonstop Driving School
          </p>
          <h1 className="font-sans font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter text-[#0A0A0A] leading-[0.9] mb-8">
            Master<br />the Road<span className="text-[#E63946]">.</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-zinc-600 leading-relaxed max-w-lg mb-12">
            Professional driving instruction across Halifax, Dartmouth, Sackville & all HRM locations. Certified instructors, flexible schedules.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:9024417435"
              data-testid="hero-call-btn"
              className="inline-flex items-center justify-center gap-3 bg-[#E63946] hover:bg-[#D62828] text-white font-body font-bold text-base px-8 py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-red-200/50 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Book Now — (902) 441-7435
            </a>
            <button
              data-testid="hero-learn-more-btn"
              onClick={() => document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-zinc-800 text-white font-body font-bold text-base px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5"
            >
              View Packages
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg">
          <div>
            <p className="font-sans font-black text-3xl md:text-4xl text-[#0A0A0A]">All HRM</p>
            <p className="font-body text-sm text-zinc-500 mt-1">Locations Covered</p>
          </div>
          <div>
            <p className="font-sans font-black text-3xl md:text-4xl text-[#0A0A0A]">7 Days</p>
            <p className="font-body text-sm text-zinc-500 mt-1">A Week Available</p>
          </div>
          <div>
            <p className="font-sans font-black text-3xl md:text-4xl text-[#0A0A0A]">3</p>
            <p className="font-body text-sm text-zinc-500 mt-1">Certified Instructors</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
