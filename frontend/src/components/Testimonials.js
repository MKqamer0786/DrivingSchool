const testimonials = [
  {
    quote: "Nonstop Driving School made me feel completely at ease behind the wheel. Taimoor was patient and professional throughout the entire course.",
    name: "Sarah M.",
    detail: "Passed first try",
  },
  {
    quote: "I was terrified of highway driving, but after just a few sessions, I felt confident merging and changing lanes. Highly recommend!",
    name: "Ahmed K.",
    detail: "Full Course Graduate",
  },
  {
    quote: "The flexible scheduling was perfect for my busy work schedule. The instructors really care about your progress and safety.",
    name: "Jessica L.",
    detail: "In-person lessons",
  },
  {
    quote: "Best driving school in Halifax. The road test preparation was incredibly thorough. I passed with flying colors!",
    name: "David R.",
    detail: "Road Test Prep",
  },
  {
    quote: "As an international student, I needed multilingual support and they delivered. Professional, affordable, and effective.",
    name: "Priya S.",
    detail: "Full Course Graduate",
  },
  {
    quote: "My daughter passed her road test on the first attempt thanks to Nonstop. The investment in the full course was absolutely worth it.",
    name: "Michael T.",
    detail: "Parent review",
  },
];

const Testimonials = () => {
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="py-24 md:py-32 bg-[#F9F9F8] overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24 mb-16">
        <p className="uppercase tracking-[0.2em] text-xs font-bold text-[#E63946] mb-4 font-body">
          What Students Say
        </p>
        <h2 className="font-sans text-3xl md:text-4xl tracking-tight font-bold text-[#0A0A0A]">
          Trusted by hundreds of Halifax drivers
        </h2>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex animate-marquee gap-8 w-max">
          {doubledTestimonials.map((t, idx) => (
            <div
              key={idx}
              data-testid={`testimonial-${idx}`}
              className="flex-shrink-0 w-[400px] bg-white rounded-2xl p-8 border border-black/5 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#E63946]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-body text-base leading-relaxed text-zinc-700 mb-6">
                "{t.quote}"
              </p>
              <div className="border-t border-zinc-100 pt-4">
                <p className="font-sans font-bold text-[#0A0A0A]">{t.name}</p>
                <p className="font-body text-sm text-zinc-500">{t.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
