import { useEffect, useRef } from "react";

const instructors = [
  {
    name: "Taimoor Aslam",
    role: "Lead Instructor & Founder",
    description: "Certified driving instructor with years of experience helping new drivers build confidence on Halifax roads. Specializes in comprehensive driving courses and defensive driving techniques.",
  },
  {
    name: "Isma Taimoor",
    role: "Senior Instructor",
    description: "Passionate about road safety education with expertise in helping nervous first-time drivers. Known for patient, step-by-step instruction methods tailored to each student's learning pace.",
  },
  {
    name: "Haider Ali Taimoor",
    role: "Instructor",
    description: "Brings energy and modern teaching techniques to every lesson. Expert in highway driving preparation, parking strategies, and road test readiness for HRM locations.",
  },
];

const About = () => {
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
      id="about"
      ref={sectionRef}
      data-testid="about-section"
      className="py-24 md:py-32 bg-[#F9F9F8]"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="fade-up mb-16">
          <p className="uppercase tracking-[0.2em] text-xs font-bold text-[#E63946] mb-4 font-body">
            Meet Your Instructors
          </p>
          <h2 className="font-sans text-3xl md:text-4xl tracking-tight font-bold text-[#0A0A0A] max-w-2xl">
            Learn from Halifax's most trusted driving professionals
          </h2>
        </div>

        {/* Instructor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {instructors.map((instructor, idx) => (
            <div
              key={instructor.name}
              data-testid={`instructor-card-${idx}`}
              className={`fade-up group p-8 rounded-2xl border border-black/5 bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-500 hover:-translate-y-1 ${idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : 'delay-300'}`}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#E63946]/10 flex items-center justify-center mb-6">
                <span className="font-sans font-black text-xl text-[#E63946]">
                  {instructor.name.split(" ").map(n => n[0]).join("")}
                </span>
              </div>
              <h3 className="font-sans text-xl md:text-2xl font-bold text-[#0A0A0A] mb-1">
                {instructor.name}
              </h3>
              <p className="font-body text-sm text-[#E63946] font-bold mb-3">
                {instructor.role}
              </p>
              <p className="font-body text-base leading-relaxed text-zinc-600">
                {instructor.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
