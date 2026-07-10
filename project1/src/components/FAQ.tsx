import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronDown } from "lucide-react";
import { Disclosure } from "@headlessui/react";

const FAQ = () => {
  const { t } = useTranslation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const faqs = [
    {
      question: "How can I explore African Journals?",
      answer:
        "You can explore African Journals through our comprehensive directory, advanced search features, and curated collections. Our platform provides easy navigation and filtering options to help you find relevant journals in your field of interest.",
    },
    {
      question: "What are Partner Repositories, and how do they work?",
      answer:
        "Partner Repositories are collaborative platforms that work with Afrika Journals to provide expanded access to research materials. These partnerships ensure broader coverage and easier access to African scholarly content.",
    },
    {
      question:
        "How does Afrika Journals's indexing system benefit researchers?",
      answer:
        "Our innovative indexing system categorizes and organizes research content effectively, making it easier to discover relevant materials. It includes advanced metadata, cross-referencing, and smart search capabilities.",
    },
    {
      question: "What role do Reviewers play on Afrika Journals?",
      answer:
        "Reviewers on Afrika Journals play a crucial role in maintaining quality standards. They evaluate submissions, provide feedback, and ensure the academic integrity of published content through our peer review process.",
    },
  ];

  return (
    <section id="faq" className="py-20" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Need help?
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
            Everything you need to know about exploring, submitting, and reviewing
            on Afrika Journals.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Disclosure>
                {({ open }) => (
                  <div className="surface-card overflow-hidden">
                    <Disclosure.Button className="flex justify-between w-full px-5 py-4 text-left hover:bg-brand/5 transition-colors">
                      <span className="font-semibold text-foreground pr-4">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`${
                          open ? "transform rotate-180" : ""
                        } h-5 w-5 flex-shrink-0 text-brand transition-transform`}
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-5 py-4 text-muted-foreground border-t border-border/60 text-sm leading-relaxed">
                      {faq.answer}
                    </Disclosure.Panel>
                  </div>
                )}
              </Disclosure>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
