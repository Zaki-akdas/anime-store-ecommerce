import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What types of anime merchandise do you sell?",
      answer: "We offer a wide variety of anime merchandise including figures, collectibles, manga, light novels, apparel, accessories, gaming items, and home lifestyle products from popular anime series."
    },
    {
      question: "Are your products authentic?",
      answer: "Yes, all our products are 100% authentic. We work directly with licensed manufacturers and official distributors to ensure the quality and authenticity of every item."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 5-7 business days and is free on orders over $50. Express shipping (2-3 business days) costs $9.99. International shipping takes 7-14 business days for $19.99."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy. Items must be in original condition with original packaging. Custom or personalized items cannot be returned. Contact our customer service to initiate a return."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship worldwide! International shipping costs $19.99 and takes 7-14 business days. Please note that customs fees may apply depending on your country's regulations."
    },
    {
      question: "How can I track my order?",
      answer: "Once your order ships, you'll receive a tracking number via email. You can use this number to track your package on our website or the shipping carrier's website."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, debit cards, PayPal, and digital wallets through our secure payment processor. All transactions are encrypted and secure."
    },
    {
      question: "Can I cancel or modify my order?",
      answer: "Orders can be cancelled or modified within 1 hour of placement. After that, orders are processed for shipping. Contact our customer service immediately if you need to make changes."
    },
    {
      question: "Do you offer pre-orders for upcoming releases?",
      answer: "Yes! We offer pre-orders for upcoming anime figures, manga volumes, and other merchandise. Pre-order items are charged when the item ships, not when you place the order."
    },
    {
      question: "What if an item I want is out of stock?",
      answer: "You can sign up for restock notifications on the product page. We'll email you when the item becomes available again. Popular items typically restock within 2-4 weeks."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <HelpCircle className="w-8 h-8 text-accent-600" />
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
              Frequently Asked Questions
            </h1>
          </div>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Find answers to common questions about our anime store
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
              >
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-neutral-600 dark:text-neutral-400 transition-transform ${
                    openItems.includes(index) ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openItems.includes(index) && (
                <div className="px-6 pb-4">
                  <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-gradient-to-r from-accent-50 to-anime-50 dark:from-neutral-800 dark:to-neutral-800 rounded-xl p-8 text-center border border-accent-200 dark:border-neutral-700">
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
            Still have questions?
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Our customer support team is here to help you with any additional questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white rounded-lg transition-colors font-medium"
            >
              Contact Support
            </a>
            <a
              href="mailto:support@animestore.com"
              className="px-6 py-3 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-600 rounded-lg transition-colors font-medium"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
