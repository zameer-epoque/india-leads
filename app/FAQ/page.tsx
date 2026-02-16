"use client";

import { useState } from "react";

const faqs = [
    {
        question: "What type of real estate leads do you provide?",
        answer:
            "We provide verified residential, commercial, and open plot property leads across India. Our real estate buyer leads include detailed information such as buyer intent, preferred location, budget range, and property type to improve conversion rates.",
    },
    {
        question: "Are your real estate leads verified?",
        answer:
            "Yes, all our leads go through a strict verification and filtering process. We eliminate fake inquiries and spam submissions to ensure you receive only genuine property buyer leads with high conversion potential.",
    },
    {
        question: "How quickly will I receive the leads?",
        answer:
            "Leads are delivered in real-time or within the agreed campaign activation timeline. Our automated system ensures fast lead delivery to your email, phone, or CRM for immediate follow-up.",
    },
    {
        question: "Can I choose specific cities or locations for leads?",
        answer:
            "Yes, we offer location-based targeting so you can receive real estate leads specific to cities like Hyderabad, Bangalore, Pune, Mumbai, Delhi NCR, and other high-demand regions.",
    },
    {
        question: "How do I purchase verified real estate leads?",
        answer:
            "Simply visit our Buy Leads page or contact our team. We will help you select a suitable package based on your property type, location, and monthly lead requirement.",
    },
    {
        question: "Do you offer bulk or monthly lead packages?",
        answer:
            "Yes, we provide scalable packages for individual agents, brokers, marketing agencies, and large real estate developers looking for consistent monthly lead generation.",
    },
    {
        question: "What makes your real estate lead generation different?",
        answer:
            "Unlike generic data providers, we focus on performance marketing strategies including Google Ads, Facebook Ads, landing page optimization, and CRM integration to generate high-intent property buyer inquiries.",
    },
    {
        question: "What is the average cost per lead (CPL)?",
        answer:
            "Cost per lead depends on property type, location, and campaign competition. Residential leads typically have lower CPL compared to luxury or commercial property campaigns. Contact us for customized pricing.",
    },
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-white">

            {/* ===== Hero Section ===== */}
            <section className="py-24 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Frequently Asked Questions – Real Estate Leads
                    </h1>
                    <p className="text-lg md:text-xl">
                        Answers to common questions about buying verified real estate leads in India.
                    </p>
                </div>
            </section>

            {/* ===== FAQ Section ===== */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-4xl mx-auto px-6 space-y-6">

                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full text-left px-8 py-6 flex justify-between items-center"
                            >
                                <span className="text-lg font-semibold text-gray-800">
                                    {faq.question}
                                </span>
                                <span className="text-2xl font-bold text-teal-600">
                                    {openIndex === index ? "-" : "+"}
                                </span>
                            </button>

                            {openIndex === index && (
                                <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}

                </div>
            </section>

            {/* ===== SEO Content Block (Ranking Boost) ===== */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6 text-gray-700 text-lg leading-relaxed space-y-6">

                    <h2 className="text-3xl font-bold text-gray-900">
                        Buy Verified Real Estate Leads with Confidence
                    </h2>

                    <p>
                        India Leads is a trusted real estate lead generation company
                        providing high-quality residential, commercial, and open plot
                        buyer inquiries across India. Our campaigns are designed
                        to attract serious property buyers actively searching online.
                    </p>

                    <p>
                        We use advanced digital marketing strategies including
                        Google Ads, social media advertising, remarketing,
                        landing page optimization, and CRM integration
                        to ensure better conversion rates and higher ROI.
                    </p>

                    <p>
                        Whether you are an independent real estate agent or
                        a large property developer, our verified property leads
                        help you increase site visits, close more bookings,
                        and scale your sales pipeline effectively.
                    </p>

                </div>
            </section>

            {/* ===== CTA Section ===== */}
            <section className="py-20 bg-white text-center">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-6 text-gray-900">
                        Still Have Questions?
                    </h2>
                    <p className="text-gray-600 mb-8">
                        Speak with our experts to get customized real estate lead solutions
                        tailored to your location and business goals.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-4 rounded-full font-semibold text-white 
            bg-gradient-to-r from-teal-500 via-orange-500 to-yellow-400 
            hover:scale-105 transition duration-300"
                    >
                        Contact Us
                    </a>
                </div>
            </section>

        </div>
    );
}
