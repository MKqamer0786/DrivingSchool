import { useEffect, useRef } from "react";
import { Check } from "lucide-react";

const packages = [
  {
    name: "Full Driving Course",
    price: "$650",
    unit: "Tax Included",
    popular: true,
    description: "Complete course with driving practice and online class instructions.",
    features: [
      "10 hours of driving practice in dual brake vehicle",
      "Any location across the HRM",
      "Multilingual instructions",
      "Certified instructor",
      "25 hours online theory class (self-paced)",
      "Certificate of completion issued at end of course",
      "Improved insurance prices",
      "3-month reduction in getting N license",
    ],
  },
  {
    name: "In-Person Instruction",
    price: "$50",
    unit: "Per Hour · Tax Included",
    popular: false,
    description: "Flexible hourly driving lessons tailored to your skill level.",
    features: [
      "Minimum 2 hours per session",
      "Available at any HRM location",
      "Driving strategies for all conditions",
      "Certified instructor",
      "Dual brake vehicle",
      "Multilingual instructions",
    ],
  },
  {
    name: "Road Test Prep",
    price: "$120",
    unit: "Tax Included",
    popular: false,
    description: "Everything you need to pass your road test with confidence.",
    features: [
      "One hour training session",
      "Pick up and drop off to test center",
      "Road test with school car",
      "Dual brake vehicle",
    ],
  },
];

const Pricing = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-up").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      data-testid="pricing-section"
      className="py-24 md:py-32 bg-white"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="fade-up text-center mb-16">
          <p className="uppercase tracking-[0.2em] text-xs font-bold text-[#E63946] mb-4 font-body">
            Our Packages
          </p>
          <h2 className="font-sans text-3xl md:text-4xl tracking-tight font-bold text-[#0A0A0A] mb-4">
            Transparent pricing, no hidden fees
          </h2>
          <p className="font-body text-base text-zinc-500 max-w-lg mx-auto">
            Choose the package that fits your needs. All prices include tax.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              data-testid={`pricing-card-${idx}`}
              className={`fade-up relative flex flex-col p-8 md:p-10 rounded-2xl border transition-all duration-500 hover:-translate-y-1 ${
                pkg.popular
                  ? "bg-[#0A0A0A] text-white border-transparent shadow-2xl shadow-black/20 lg:scale-105"
                  : "bg-white border-black/10 hover:shadow-xl hover:shadow-black/5"
              } ${idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : 'delay-300'}`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-8 bg-[#E63946] text-white font-body text-xs font-bold px-4 py-1.5 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className={`font-sans text-xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-[#0A0A0A]'}`}>
                {pkg.name}
              </h3>
              <p className={`font-body text-sm mb-6 ${pkg.popular ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {pkg.description}
              </p>
              <div className="mb-8">
                <span className={`font-sans font-black text-5xl tracking-tight ${pkg.popular ? 'text-white' : 'text-[#0A0A0A]'}`}>
                  {pkg.price}
                </span>
                <span className={`font-body text-sm ml-2 ${pkg.popular ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  {pkg.unit}
                </span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.popular ? 'text-[#E63946]' : 'text-[#E63946]'}`} />
                    <span className={`font-body text-sm ${pkg.popular ? 'text-zinc-300' : 'text-zinc-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="tel:9024417435"
                data-testid={`pricing-cta-${idx}`}
                className={`inline-flex items-center justify-center gap-2 font-body font-bold text-sm px-6 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 ${
                  pkg.popular
                    ? "bg-[#E63946] hover:bg-[#D62828] text-white hover:shadow-lg hover:shadow-red-500/30"
                    : "bg-[#0A0A0A] hover:bg-zinc-800 text-white"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call to Enroll
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
