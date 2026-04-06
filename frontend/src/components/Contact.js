import { useState } from "react";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import axios from "axios";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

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

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-body text-sm text-zinc-500">Hours</p>
                  <p className="font-body text-base text-white">
                    Mon - Sun: 8:00 AM - 8:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              data-testid="contact-form"
              className="space-y-6"
            >
              <div>
                <Label htmlFor="name" className="font-body text-sm text-zinc-400 mb-2 block">
                  Full Name
                </Label>
                <Input
                  id="name"
                  data-testid="contact-name-input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="bg-white/5 border-white/20 text-white placeholder:text-zinc-600 font-body h-12 focus:border-[#E63946] focus:ring-[#E63946]"
                />
              </div>
              <div>
                <Label htmlFor="email" className="font-body text-sm text-zinc-400 mb-2 block">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  data-testid="contact-email-input"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="bg-white/5 border-white/20 text-white placeholder:text-zinc-600 font-body h-12 focus:border-[#E63946] focus:ring-[#E63946]"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="font-body text-sm text-zinc-400 mb-2 block">
                  Phone (optional)
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  data-testid="contact-phone-input"
                  placeholder="(902) 000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="bg-white/5 border-white/20 text-white placeholder:text-zinc-600 font-body h-12 focus:border-[#E63946] focus:ring-[#E63946]"
                />
              </div>
              <div>
                <Label htmlFor="message" className="font-body text-sm text-zinc-400 mb-2 block">
                  Message
                </Label>
                <Textarea
                  id="message"
                  data-testid="contact-message-input"
                  placeholder="Tell us about your driving goals..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-white/5 border-white/20 text-white placeholder:text-zinc-600 font-body resize-none focus:border-[#E63946] focus:ring-[#E63946]"
                />
              </div>
              <button
                type="submit"
                data-testid="contact-submit-btn"
                disabled={loading}
                className="w-full bg-[#E63946] hover:bg-[#D62828] text-white font-body font-bold text-base px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p data-testid="contact-success-msg" className="font-body text-sm text-green-400 text-center">
                  Message sent successfully! We'll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p data-testid="contact-error-msg" className="font-body text-sm text-red-400 text-center">
                  Something went wrong. Please try calling us at (902) 441-7435.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
