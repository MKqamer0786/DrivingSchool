import { useEffect, useRef } from "react";

const instructors = [
  {
    name: "Taimoor Aslam",
    role: "Lead Instructor & Founder",
    description: "Certified driving instructor with years of experience helping new drivers build confidence on Halifax roads. Specializes in comprehensive driving courses and defensive driving techniques.",
    image: "https://images.pexels.com/photos/8617732/pexels-photo-8617732.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    name: "Isma Taimoor",
    role: "Senior Instructor",
    description: "Passionate about road safety education with expertise in helping nervous first-time drivers. Known for patient, step-by-step instruction methods tailored to each student's learning pace.",
    image: "https://images.unsplash.com/photo-1688760117901-80c2b895d9d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjb25maWRlbnQlMjBoYXBweSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzU0MzQ2ODl8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    name: "Haider Ali Taimoor",
    role: "Instructor",
    description: "Brings energy and modern teaching techniques to every lesson. Expert in highway driving preparation, parking strategies, and road test readiness for HRM locations.",
    image: "https://images.unsplash.com/photo-1688760118060-16d6a92dd16c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxjb25maWRlbnQlMjBoYXBweSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzU0MzQ2ODl8MA&ixlib=rb-4.1.0&q=85",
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

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {instructors.map((instructor, idx) => (
            <div
              key={instructor.name}
              data-testid={`instructor-card-${idx}`}
              className={`fade-up group ${idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : 'delay-300'}`}
            >
              <div className="img-zoom rounded-2xl mb-6 aspect-[4/5] bg-zinc-100">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-full h-full object-cover rounded-2xl"
                />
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
