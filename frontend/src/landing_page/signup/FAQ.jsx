//Accordion concept---word doc----getBootstrap --accordion search

export default function FAQ() {
  const faqs = [
    {
      question: "What is a Zerodha account?",
      answer:
        "A Zerodha account is a combined demat and trading account that allows investors to buy, sell, and hold securities digitally.",
    },
    {
      question: "What documents are required to open a demat account?",
      answer: "You need PAN, Aadhaar, bank proof, and a passport-sized photograph.",
    },
    {
      question: "Is Zerodha account opening free?",
      answer: "No, there are account opening charges applicable.",
    },
    {
      question: "Are there any maintenance charges for a demat account?",
      answer: "Yes, annual maintenance charges (AMC) apply for a demat account.",
    },
    {
      question: "Can I open a demat account without a bank account?",
      answer: "No, linking a bank account is mandatory to open a demat account.",
    },
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4">FAQs</h2>
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded="false"
                aria-controls={`collapse${index}`}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className="accordion-collapse collapse"
              aria-labelledby={`heading${index}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body text-muted">{faq.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
