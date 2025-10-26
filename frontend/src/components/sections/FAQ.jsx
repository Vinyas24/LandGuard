import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How does LandGuard AI verify land ownership?',
      answer: 'LandGuard AI uses official government datasets and advanced algorithms to cross-reference property records, owner information, and boundary data. The system checks for ownership authenticity, boundary overlaps, and potential fraud indicators.'
    },
    {
      question: 'Is my search data stored or shared?',
      answer: 'No. All verification happens entirely in your browser using frontend processing. We do not store, track, or share any of your search queries or results. Your privacy is our priority.'
    },
    {
      question: 'What do the different status colors mean?',
      answer: 'Green (Verified) indicates the property has passed all checks with no issues. Yellow (Suspicious) means potential concerns like boundary disputes or multiple claims. Red (Invalid) signals serious issues like ownership mismatches or fraudulent documents.'
    },
    {
      question: 'Can I use this for legal purposes?',
      answer: 'LandGuard AI provides preliminary verification to help identify potential issues. While we use official data sources, this should not replace proper legal due diligence. Always consult with legal professionals and conduct official government record checks before making property transactions.'
    },
    {
      question: 'How accurate is the verification?',
      answer: 'Our system has a 98%+ accuracy rate when cross-referencing government datasets. However, data accuracy depends on the completeness and currency of official records. We recommend using this as one part of your overall verification process.'
    },
    {
      question: 'Is there a cost to use LandGuard AI?',
      answer: 'LandGuard AI is completely free to use. Our mission is to promote transparency in land transactions and help prevent fraud across India. There are no hidden fees or premium features.'
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about LandGuard AI
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <div className="border border-border rounded-lg overflow-hidden bg-card">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <span className="font-medium text-foreground pr-8">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-4 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};