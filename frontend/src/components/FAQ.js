import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const faqs = [
  {
    question: "What areas do you serve in Halifax?",
    answer: "We serve all HRM locations including Halifax, Dartmouth, Sackville, Lower Sackville, Cole Harbour, and Eastern Passage. We can pick you up from any location across the HRM for driving lessons.",
  },
  {
    question: "Do I need a learner's permit before starting lessons?",
    answer: "Yes, you need a valid Nova Scotia learner's permit before you can begin in-car driving lessons. However, you can start the online theory portion of the full course while preparing for your permit.",
  },
  {
    question: "How do I book my first lesson?",
    answer: "Simply call us at (902) 441-7435 to schedule your first lesson. We offer flexible scheduling including evenings and weekends to accommodate your availability.",
  },
  {
    question: "What type of vehicle will I learn in?",
    answer: "All our vehicles are fully insured dual-brake vehicles, providing an extra layer of safety during your lessons. Our instructors have immediate access to brake controls at all times.",
  },
  {
    question: "Is the full course certificate recognized for insurance discounts?",
    answer: "Yes! Upon completing the full driving course, you receive a certificate of completion that qualifies you for improved insurance rates and a 3-month reduction in the waiting period for your N license.",
  },
  {
    question: "Do you offer multilingual instruction?",
    answer: "Yes, our instructors offer multilingual instruction. Contact us to discuss your language preferences and we'll match you with the right instructor.",
  },
  {
    question: "What is the cancellation policy?",
    answer: "We require at least 24 hours notice for cancellations or rescheduling. Late cancellations may be subject to a fee. Please contact us as early as possible if you need to change your appointment.",
  },
  {
    question: "How long does it take to complete the full course?",
    answer: "The full course includes 10 hours of in-car practice and 25 hours of self-paced online theory. Most students complete the course within 4-8 weeks, depending on scheduling availability.",
  },
];

const FAQ = () => {
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="py-24 md:py-32 bg-white"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: heading */}
          <div>
            <p className="uppercase tracking-[0.2em] text-xs font-bold text-[#E63946] mb-4 font-body">
              FAQ
            </p>
            <h2 className="font-sans text-3xl md:text-4xl tracking-tight font-bold text-[#0A0A0A] mb-6">
              Questions? We've got answers.
            </h2>
            <p className="font-body text-base leading-relaxed text-zinc-600 mb-8">
              Can't find what you're looking for? Give us a call and we'll be happy to help.
            </p>
            <a
              href="tel:9024417435"
              data-testid="faq-call-btn"
              className="inline-flex items-center gap-2 bg-[#0A0A0A] hover:bg-zinc-800 text-white font-body font-bold text-sm px-6 py-3 rounded-full transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (902) 441-7435
            </a>
          </div>

          {/* Right: accordion */}
          <div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="border-b border-zinc-200 last:border-b-0"
                >
                  <AccordionTrigger
                    data-testid={`faq-trigger-${idx}`}
                    className="font-sans font-bold text-left text-[#0A0A0A] hover:text-[#E63946] py-5 text-base transition-colors"
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent
                    data-testid={`faq-content-${idx}`}
                    className="font-body text-base leading-relaxed text-zinc-600 pb-5"
                  >
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
