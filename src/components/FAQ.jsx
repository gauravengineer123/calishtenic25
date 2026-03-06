import React, { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "I'm a complete beginner. Is this for me?",
      answer: "Absolutely! We have foundational classes designed for beginners. Our coaches will guide you through the basics and help you build a solid foundation."
    },
    {
      question: "Do I need any equipment?",
      answer: "To start, you don't need any equipment. As you progress, you might want to get a pull-up bar, resistance bands, or parallettes, but we provide all the necessary equipment at our facility."
    },
    {
      question: "How is calisthenics different from weightlifting?",
      answer: "Calisthenics focuses on using your own body weight for resistance, which builds functional strength, mobility, and control. Weightlifting uses external weights to build muscle mass and absolute strength."
    },
    {
      question: "Can I build muscle with calisthenics?",
      answer: "Yes, you can definitely build lean muscle with calisthenics. By progressively mastering harder exercises and applying proper training principles, you can achieve significant muscle growth."
    }
  ];

  return (
    <section id="faq" className="py-16 bg-white">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">Frequently Asked Questions</h2>
      </div>
      <div className="container-custom space-y-4">
        {faqs.map((faq, index) => (
          <details 
            key={index}
            className="bg-gray-50 p-4 rounded-lg shadow"
            data-aos="fade-up"
            data-aos-delay={index * 100}
            open={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <summary className="font-bold cursor-pointer">{faq.question}</summary>
            <p className="mt-2">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
