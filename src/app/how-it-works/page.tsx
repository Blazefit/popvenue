"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How much does it cost to list a space on PopVenue?",
    answer:
      "Listing your space on PopVenue is completely free. We only charge a small service fee when a booking is confirmed. Hosts receive 97% of the booking total, and renters pay a transparent service fee at checkout.",
  },
  {
    question: "What types of events are allowed?",
    answer:
      "PopVenue supports a wide range of events including corporate gatherings, brand activations, pop-up shops, photo and film shoots, private parties, workshops, wellness retreats, and more. Each host sets their own rules and approved event types for their space.",
  },
  {
    question: "How does the booking process work?",
    answer:
      "Renters submit a booking request with their event details, preferred date, and guest count. The host receives the request and has 48 hours to approve or decline. Once approved, the renter completes payment and the booking is confirmed.",
  },
  {
    question: "Is my property insured during events?",
    answer:
      "PopVenue requires all renters to carry event liability insurance for bookings over a certain size. Additionally, hosts collect a security deposit that is held until after the event concludes. We recommend hosts also maintain their own property insurance.",
  },
  {
    question: "How do payouts work for hosts?",
    answer:
      "Host payouts are processed within 3-5 business days after a completed event. You can connect your bank account or Stripe to receive direct deposits. All earnings and transaction history are available in your host dashboard.",
  },
  {
    question: "Can I cancel a booking?",
    answer:
      "Renters can cancel with a full refund up to 7 days before the event. Cancellations within 7 days may be subject to a partial refund depending on the host's cancellation policy. Hosts who cancel confirmed bookings may incur a penalty to protect renters.",
  },
];

function FAQAccordion({ faq, isOpen, onToggle }: { faq: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-cream transition-colors"
      >
        <span className="text-sm font-semibold text-navy pr-4">{faq.question}</span>
        <svg
          className={`w-5 h-5 text-gold-dark flex-shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 pb-4">
          <p className="text-sm text-gray-500 font-sans leading-relaxed">{faq.answer}</p>
        </div>
      )}
    </div>
  );
}

export default function HowItWorksPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const renterSteps = [
    {
      step: "1",
      title: "Browse",
      description:
        "Explore our curated collection of luxury homes, retail spaces, galleries, and unique venues across Naples. Filter by type, capacity, price, and neighborhood.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      step: "2",
      title: "Request",
      description:
        "Found the perfect space? Submit a booking request with your event details, preferred date and time, expected guest count, and a brief description of your event.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      step: "3",
      title: "Book",
      description:
        "Once the host approves your request, you complete secure payment through the platform. Your booking is confirmed and you receive all the details you need for your event day.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      step: "4",
      title: "Event",
      description:
        "Show up, set up, and make it happen. Your host has prepared the space according to your requirements. After your event, leave a review to help the community.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
  ];

  const hostSteps = [
    {
      step: "1",
      title: "List",
      description:
        "Create your listing in minutes. Add photos, set your hourly and daily rates, define your availability, and specify what types of events you welcome at your property.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    {
      step: "2",
      title: "Review Requests",
      description:
        "When a renter wants to book your space, you receive a detailed request with event type, guest count, and timing. Review each request and approve or decline within 48 hours.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
    {
      step: "3",
      title: "Host",
      description:
        "Prepare your space for the event. Meet the renter, go over the property rules, and hand over the keys. You maintain full control over how your space is used.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
        </svg>
      ),
    },
    {
      step: "4",
      title: "Get Paid",
      description:
        "After the event wraps up and everything checks out, your payout is automatically processed within 3-5 business days. Track all your earnings in your host dashboard.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, rgba(232,213,183,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(232,213,183,0.2) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-gold mb-4 leading-tight tracking-wide">
              How PopVenue Works
            </h1>
            <p className="text-lg text-gold-muted font-sans leading-relaxed">
              Whether you are renting a space for your next event or listing your property to earn
              revenue, PopVenue makes the process simple and secure.
            </p>
          </div>
        </div>
      </section>

      {/* For Renters */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-navy text-gold text-xs font-sans font-semibold rounded-full tracking-wider mb-4">
              FOR RENTERS
            </span>
            <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide mb-3">
              Find and Book Your Perfect Venue
            </h2>
            <p className="text-sm text-gold-muted font-sans max-w-lg mx-auto">
              From discovery to event day, we make renting a premium space in Naples effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {renterSteps.map((step, i) => (
              <div key={step.step} className="relative">
                {/* Connector line (desktop) */}
                {i < renterSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gold/20" />
                )}

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:border-gold/30 transition-colors h-full">
                  <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center text-gold mx-auto mb-4">
                    {step.icon}
                  </div>
                  <div className="text-xs text-gold-dark font-sans font-semibold tracking-wider mb-1">
                    STEP {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-navy mb-2">{step.title}</h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-xl mx-auto px-4">
        <div className="h-px bg-gray-200" />
      </div>

      {/* For Hosts */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-gold text-navy text-xs font-sans font-semibold rounded-full tracking-wider mb-4">
              FOR HOSTS
            </span>
            <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide mb-3">
              List Your Space and Start Earning
            </h2>
            <p className="text-sm text-gold-muted font-sans max-w-lg mx-auto">
              Turn your vacant property into a revenue source. You stay in control of who books and when.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hostSteps.map((step, i) => (
              <div key={step.step} className="relative">
                {i < hostSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gold/20" />
                )}

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:border-gold/30 transition-colors h-full">
                  <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center text-navy mx-auto mb-4">
                    {step.icon}
                  </div>
                  <div className="text-xs text-gold-dark font-sans font-semibold tracking-wider mb-1">
                    STEP {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-navy mb-2">{step.title}</h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-gold-muted font-sans">
              Everything you need to know about using PopVenue.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQAccordion
                key={i}
                faq={faq}
                isOpen={openFAQ === i}
                onToggle={() => setOpenFAQ(openFAQ === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-navy-gradient">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-normal text-gold mb-4 tracking-wide">
            Ready to Get Started?
          </h2>
          <p className="text-sm text-gold-muted font-sans mb-8 max-w-lg mx-auto leading-relaxed">
            Whether you are looking for the perfect venue or want to list your space, PopVenue
            connects you with Naples&apos; most extraordinary properties.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/search/"
              className="px-8 py-3.5 bg-gold text-navy font-sans text-sm font-semibold rounded tracking-wider hover:bg-gold-dark transition-colors"
            >
              BROWSE SPACES
            </Link>
            <Link
              href="/list-your-space/"
              className="px-8 py-3.5 border border-gold text-gold font-sans text-sm rounded tracking-wider hover:bg-gold/10 transition-colors"
            >
              LIST YOUR SPACE
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
