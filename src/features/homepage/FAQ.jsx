import { useState } from "react";
import { clsx } from "clsx";

const faqs = [
  {
    question: "How does device-lock financing work?",
    answer:
      "Device-lock financing allows customers to purchase smartphones with a down payment, while the remaining balance is secured through a device lock mechanism. The device remains locked until payments are completed, providing security for both merchants and customers.",
  },
  {
    question: "What markets do you serve?",
    answer:
      "We currently serve emerging markets across 15+ countries, with a focus on regions where smartphone financing is most needed. Our platform is designed to work with local payment systems and regulatory requirements.",
  },
  {
    question: "How secure is the device-lock technology?",
    answer:
      "Our device-lock technology uses advanced encryption and secure protocols to ensure devices cannot be unlocked without proper authorization. The system is designed to be tamper-proof and includes multiple layers of security.",
  },
  {
    question: "What happens if a customer defaults on payments?",
    answer:
      "In case of default, the device remains locked and cannot be used. Our system includes automated collection processes and works with local collection agencies to recover outstanding amounts while maintaining customer relationships.",
  },
  {
    question: "Do you provide merchant training and support?",
    answer:
      "Yes, we provide comprehensive training for merchants on how to use our POS system, process transactions, and handle customer inquiries. Our support team is available 24/7 to assist with any issues.",
  },
  {
    question: "Can the platform integrate with existing systems?",
    answer:
      "Absolutely. Our platform offers robust API integration capabilities and can connect with existing POS systems, inventory management, and accounting software. We also provide white-label solutions for larger enterprises.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = index => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-elev">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Everything you need to know about device-lock financing and our platform.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-elev/50 transition-colors"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-ink">{faq.question}</span>
                  <svg
                    className={clsx(
                      "w-5 h-5 text-muted transition-transform",
                      openIndex === index && "rotate-180",
                    )}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-muted leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
