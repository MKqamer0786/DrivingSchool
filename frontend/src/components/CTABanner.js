const CTABanner = () => {
  return (
    <section
      data-testid="cta-banner"
      className="relative py-20 md:py-24 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1742166474410-534f5b863982?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwxfHxIYWxpZmF4JTIwYXJjaGl0ZWN0dXJlfGVufDB8fHx8MTc3NTQzNDcwOXww&ixlib=rb-4.1.0&q=85"
          alt="Halifax"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/80" />
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-24 text-center">
        <h2 className="font-sans text-3xl md:text-5xl tracking-tight font-black text-white mb-6">
          Start Driving with Confidence<span className="text-[#E63946]">.</span>
        </h2>
        <p className="font-body text-lg text-zinc-300 max-w-xl mx-auto mb-10">
          Join hundreds of Halifax drivers who chose Nonstop. Call today and take the first step toward your license.
        </p>
        <a
          href="tel:9024417435"
          data-testid="cta-banner-call-btn"
          className="inline-flex items-center gap-3 bg-[#E63946] hover:bg-[#D62828] text-white font-body font-bold text-lg px-10 py-5 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/30 hover:-translate-y-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call (902) 441-7435
        </a>
      </div>
    </section>
  );
};

export default CTABanner;
