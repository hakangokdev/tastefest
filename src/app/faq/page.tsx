import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function FAQ() {
  const faqData = [
    {
      category: "General",
      questions: [
        {
          id: 1,
          question: "What is TasteFest?",
          answer: "TasteFest is an annual culinary festival celebrating the art of food and drink. It features cooking demonstrations, tasting sessions, and workshops led by renowned chefs and culinary experts."
        },
        {
          id: 2,
          question: "When and where is TasteFest?",
          answer: "TasteFest is held annually. Please check our 'Events' page for the latest dates and location details. We announce the venue and schedule well in advance."
        },
        {
          id: 3,
          question: "How can I contact TasteFest?",
          answer: "You can contact us via the 'Contact' page on our website, or email us at support@tastefest.com for any inquiries."
        }
      ]
    },
    {
      category: "Tickets",
      questions: [
        {
          id: 4,
          question: "How do I purchase tickets?",
          answer: "Tickets can be purchased online through our official website. Simply navigate to the 'Tickets' section and follow the instructions to select your desired event and complete the purchase."
        },
        {
          id: 5,
          question: "What is included in the ticket price?",
          answer: "The ticket price includes access to the main festival grounds, all general demonstrations, and a set number of tasting coupons. Workshops and special dinners may require separate tickets."
        },
        {
          id: 6,
          question: "Can I get a refund if I can't attend?",
          answer: "Our refund policy is outlined in the 'Terms of Service' page. Generally, tickets are non-refundable, but options for transfer or credit may be available under certain conditions."
        }
      ]
    },
    {
      category: "Events",
      questions: [
        {
          id: 7,
          question: "What types of events are available?",
          answer: "TasteFest offers a variety of events, including cooking demonstrations, wine tasting sessions, workshops, and exclusive chef's table dinners. Check the 'Events' section of our website for a detailed schedule and descriptions."
        },
        {
          id: 8,
          question: "Can I attend multiple events?",
          answer: "Yes, you can purchase tickets for multiple events, as long as their schedules do not overlap. We offer bundled packages for a full festival experience."
        },
        {
          id: 9,
          question: "Are there age restrictions for certain events?",
          answer: "Yes, events involving alcohol, such as wine tastings, are restricted to attendees aged 21 and over. Please check the details for each event for specific age requirements."
        }
      ]
    }
  ];

  return (
    <div className="bg-[#111714] text-white min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col items-center px-4 py-12 sm:px-6 lg:px-8 pt-24 pb-8">
        <div className="w-full max-w-4xl">
          <div className="mb-12 text-center fade-in">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-[#9eb7a8] max-w-2xl mx-auto">
              Find answers to common questions about TasteFest. Can&apos;t find what you&apos;re looking for? 
              <a href="/contact" className="text-[#36e27b] hover:underline ml-1">Contact us</a> for help.
            </p>
          </div>

          <div className="space-y-8 stagger-children">
            {faqData.map((category, categoryIndex) => (
              <div key={category.category} className="bg-[#18201b] rounded-2xl p-6 border border-[#29382f]/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#36e27b]/20">
                    <span className="material-symbols-outlined text-[#36e27b] text-sm">
                      {categoryIndex === 0 ? 'info' : categoryIndex === 1 ? 'confirmation_number' : 'event'}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#36e27b]">{category.category}</h2>
                </div>
                <div className="space-y-3">
                  {category.questions.map((item) => (
                    <details key={item.id} className="group rounded-xl border border-[#29382f]/50 bg-[#29382f]/20 transition-all duration-300 hover:border-[#36e27b]/50 hover:bg-[#29382f]/30">
                      <summary className="flex cursor-pointer list-none items-center justify-between p-4">
                        <span className="text-base font-medium text-white group-hover:text-[#36e27b] transition-colors">{item.question}</span>
                        <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-[#36e27b]">
                          expand_more
                        </span>
                      </summary>
                      <div className="px-4 pb-4">
                        <div className="bg-[#111714]/50 rounded-lg p-3">
                          <p className="text-[#9eb7a8] text-sm leading-relaxed">{item.answer}</p>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Help Section */}
          <div className="mt-12 bg-gradient-to-r from-[#36e27b]/10 to-[#36e27b]/5 rounded-2xl p-8 border border-[#36e27b]/20">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#36e27b]/20 mb-4">
                <span className="material-symbols-outlined text-[#36e27b] text-2xl">support_agent</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Still Need Help?</h3>
              <p className="text-[#9eb7a8] mb-6 max-w-md mx-auto">
                Our support team is here to help you with any questions or concerns you may have.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a 
                  href="/contact" 
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#36e27b] text-[#111714] rounded-full font-semibold hover:scale-105 transition-transform"
                >
                  <span className="material-symbols-outlined text-lg">mail</span>
                  Contact Support
                </a>
                <a 
                  href="tel:+14155551212" 
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">call</span>
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
