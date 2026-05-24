import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import "./FAQ.css";

/**
 * FAQ Component
 * Exact high-fidelity reproduction of the "Pace Fitness" inquiry system.
 * Features: Squircle expansion logic, kinetic 45-degree rotations,
 * and high-contrast fitness-utility aesthetics.
 */

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "Do I need gym experience to start?",
    answer: "Absolutely not! Our programs are designed for all fitness levels. Whether you're a complete beginner or a seasoned athlete, we tailor every session to your current abilities and help you progress at the right pace."
  },
  {
    question: "How often will we train together?",
    answer: "Training frequency depends on your goals and schedule. Most clients train 3–5 times per week. We'll work together to build a plan that fits your lifestyle and maximizes your results without burning you out."
  },
  {
    question: "What if I have dietary restrictions?",
    answer: "No problem at all. We customize your nutrition plan around your dietary needs — whether that's vegan, gluten-free, allergies, or any other restriction. Great nutrition looks different for everyone."
  },
  {
    question: "How soon will I see results?",
    answer: "Most clients notice meaningful changes within 4–6 weeks of consistent training and nutrition. Visible body composition changes typically appear within 8–12 weeks. Your commitment directly drives your progress."
  },
  {
    question: "Is online coaching as effective as in-person?",
    answer: "Yes — when done right. Our online coaching includes personalized video check-ins, form feedback via video submission, real-time messaging, and full program adjustments."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`faq-container ${isDark ? "dark" : ""}`}>
      <div className="faq-wrapper">

        {/* Header Section */}
        <div className="faq-header">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="faq-title"
          >
            Ready for a <br />
            Metamorphosis?
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="faq-buttons-container"
          >
            <button className="faq-btn faq-btn-primary">
              Start journey
            </button>
            <button className="faq-btn faq-btn-secondary">
              Book a call
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>

        {/* FAQ List */}
        <div className="faq-list">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`faq-item ${isOpen ? "open" : "closed"}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="faq-question-btn"
                >
                  <span className="faq-question-text">
                    {faq.question}
                  </span>

                  <div className="faq-icon-container">
                    <Plus size={24} className="faq-icon" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="faq-answer-container">
                        <p className="faq-answer-text">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

