const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-testid="footer" className="bg-[#0A0A0A] border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="font-sans font-black text-2xl tracking-tighter text-white mb-4">
              NONSTOP<span className="text-[#E63946]">.</span>
            </p>
            <p className="font-body text-sm text-zinc-500 leading-relaxed max-w-xs">
              Halifax's premier driving school. Professional instruction, flexible schedules, and a commitment to your success on the road.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-sans font-bold text-white mb-4">Quick Links</p>
            <ul className="space-y-3">
              {["About", "Pricing", "Testimonials", "FAQ", "Contact"].map((link) => (
                <li key={link}>
                  <button
                    data-testid={`footer-link-${link.toLowerCase()}`}
                    onClick={() => document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" })}
                    className="font-body text-sm text-zinc-500 hover:text-[#E63946] transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans font-bold text-white mb-4">Contact</p>
            <div className="space-y-3">
              <a
                href="tel:9024417435"
                data-testid="footer-phone"
                className="block font-body text-sm text-zinc-500 hover:text-[#E63946] transition-colors"
              >
                (902) 441-7435
              </a>
              <a
                href="mailto:nonstopdrivingschool55555@gmail.com"
                data-testid="footer-email"
                className="block font-body text-sm text-zinc-500 hover:text-[#E63946] transition-colors break-all"
              >
                nonstopdrivingschool55555@gmail.com
              </a>
              <p className="font-body text-sm text-zinc-500">
                Serving Halifax, Dartmouth & all HRM
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-zinc-600">
            {currentYear} Nonstop Driving School. All rights reserved.
          </p>
          <p className="font-body text-xs text-zinc-600">
            Halifax, Nova Scotia, Canada
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
