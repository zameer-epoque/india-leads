"use client";

import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            className="relative py-48 bg-cover bg-center text-white text-center"
            style={{ backgroundImage: "url('/hero1.jpg')" }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/65"></div>

            <div className="relative max-w-6xl mx-auto px-6">

                <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                    Buy Verified Real Estate Leads in India
                </h1>

                <p className="text-lg md:text-xl max-w-3xl mx-auto mb-6 text-white/90">
                    Premium residential, commercial, and open plot property leads
                    designed to help real estate agents, brokers, and developers
                    generate consistent site visits and increase conversions.
                </p>

                {/* Additional SEO Support Line */}
                <p className="text-base md:text-lg max-w-3xl mx-auto mb-8 text-white/80">
                    India Leads is a trusted real estate lead generation company
                    delivering high-intent property buyer inquiries across Hyderabad,
                    Bangalore, Pune, Mumbai, Delhi NCR, and other major cities.
                </p>

                <div className="flex justify-center gap-6">
                    <Link
                        href="/hyderabad-real-estate-leads"
                        className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-full hover:scale-105 transition"
                    >
                        Buy Leads
                    </Link>

                    <Link
                        href="/contact"
                        className="px-8 py-4 border border-white rounded-full hover:bg-white hover:text-gray-900 transition"
                    >
                        Contact Us
                    </Link>
                </div>

            </div>
        </section>
    );
}
