import { Shield, Clock, Award, MapPin, Users, BookOpen } from "lucide-react";
import { useEffect, useRef } from "react";

const features = [
  {
    icon: Shield,
    title: "Dual Brake Vehicles",
    description: "Learn in fully insured vehicles with dual brake controls for maximum safety during every lesson.",
  },
  {
    icon: MapPin,
    title: "Any HRM Location",
    description: "We pick you up from anywhere across Halifax, Dartmouth, Sackville, Cole Harbour, and beyond.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book lessons that fit your schedule including evenings and weekends. We work around your life.",
  },
  {
    icon: Award,
    title: "Certified Instructors",
    description: "Our team holds full certification and years of experience training safe, confident drivers.",
  },
  {
    icon: Users,
    title: "Multilingual Support",
    description: "We offer instruction in multiple languages to serve Halifax's diverse community of learners.",
  },
  {
    icon: BookOpen,
    title: "Online Theory",
    description: "Complete your 25-hour theory component at your own pace with our self-paced online platform.",
  },
];

const WhyChoose = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-up").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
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
      ref={sectionRef}
      data-testid="why-choose-section"
      className="py-24 md:py-32 bg-white relative noise-overlay"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="fade-up text-center mb-16">
          <p className="uppercase tracking-[0.2em] text-xs font-bold text-[#E63946] mb-4 font-body">
            Why Choose Us
          </p>
          <h2 className="font-sans text-3xl md:text-4xl tracking-tight font-bold text-[#0A0A0A] mb-4">
            Built around your success
          </h2>
          <p className="font-body text-base text-zinc-500 max-w-lg mx-auto">
            Everything you need to become a confident, safe driver on Halifax roads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                data-testid={`feature-card-${idx}`}
                className="fade-up group p-8 rounded-2xl border border-black/5 hover:border-[#E63946]/20 bg-[#F9F9F8] hover:bg-white transition-all duration-500 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E63946]/10 flex items-center justify-center mb-5 group-hover:bg-[#E63946] transition-colors duration-300">
                  <Icon className="w-5 h-5 text-[#E63946] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-sans text-lg font-bold text-[#0A0A0A] mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-zinc-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
