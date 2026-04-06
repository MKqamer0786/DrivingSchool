import { MapPin, Phone, Mail } from "lucide-react";

const Contact = () => {

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-24 md:py-32 bg-[#0A0A0A] text-white"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <div>
            <p className="uppercase tracking-[0.2em] text-xs font-bold text-[#E63946] mb-4 font-body">
              Get In Touch
            </p>
            <h2 className="font-sans text-3xl md:text-4xl tracking-tight font-bold text-white mb-6">
              Ready to start your driving journey?
            </h2>
            <p className="font-body text-base leading-relaxed text-zinc-400 mb-12">
              Contact us today to register for a course or book your first lesson. We're here to help you get on the road with confidence.
            </p>

            <div className="space-y-8">
              <a
                href="tel:9024417435"
                data-testid="contact-phone-link"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#E63946] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-body text-sm text-zinc-500">Call or Text</p>
                  <p className="font-sans text-xl font-bold text-white group-hover:text-[#E63946] transition-colors">
                    (902) 441-7435
                  </p>
                </div>
              </a>

              <a
                href="mailto:nonstopdrivingschool55555@gmail.com"
                data-testid="contact-email-link"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-body text-sm text-zinc-500">Email Us</p>
                  <p className="font-body text-base text-white group-hover:text-[#E63946] transition-colors break-all">
                    nonstopdrivingschool55555@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-body text-sm text-zinc-500">Service Area</p>
                  <p className="font-body text-base text-white">
                    Halifax, Dartmouth & all HRM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Info */}
          <div className="flex flex-col justify-center">
            <p className="font-body text-lg text-zinc-400 mb-8">
              Have questions or ready to get started? Reach out to us directly.
            </p>
            <a
              href="tel:9024417435"
              data-testid="contact-call-cta"
              className="inline-flex items-center justify-center gap-3 bg-[#E63946] hover:bg-[#D62828] text-white font-body font-bold text-lg px-8 py-5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-red-500/30 hover:-translate-y-0.5 mb-6"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call (902) 441-7435
            </a>
            <a
              href="mailto:nonstopdrivingschool55555@gmail.com"
              data-testid="contact-email-cta"
              className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white font-body font-bold text-base px-8 py-4 rounded-full transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              nonstopdrivingschool55555@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
