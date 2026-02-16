"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="bg-white">

            {/* ================= HERO SECTION ================= */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white">
                <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">

                    <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
                        About India Leads – Verified Real Estate Lead Generation Company in India
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-white/90">
                        India Leads delivers verified residential, commercial, and open plot
                        property leads designed to accelerate business growth and maximize
                        conversion performance across India. We specialize in helping
                        real estate agents, brokers, and developers buy high-quality
                        real estate leads that convert into site visits and bookings.
                    </p>

                </div>
            </section>

            {/* ================= COMPANY STORY ================= */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

                    <div>
                        <h2 className="text-2xl md:text-4xl font-bold mb-6 text-gray-900">
                            Who We Are
                        </h2>

                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                            India Leads is a performance-driven real estate lead generation
                            company committed to delivering high-quality, verified property
                            buyer inquiries for agents, brokers, channel partners, and developers
                            across India. We understand that in the real estate industry,
                            quality matters more than quantity.
                        </p>

                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                            Our digital marketing strategies are built around targeting serious
                            property buyers actively searching for residential apartments,
                            villas, commercial spaces, and open plots. Through advanced audience
                            targeting, landing page optimization, and manual lead validation,
                            we ensure every inquiry is genuine and high-intent.
                        </p>

                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                            Whether you want to buy real estate leads in Hyderabad, Bangalore,
                            Pune, Mumbai, Delhi NCR, or other major cities, India Leads
                            provides scalable, ROI-focused solutions tailored to your project
                            location and target audience.
                        </p>
                    </div>

                    <div>
                        <Image
                            src="/about1.jpg"
                            alt="India Leads Real Estate Lead Generation Team"
                            width={600}
                            height={450}
                            className="rounded-2xl shadow-2xl object-cover w-full h-auto"
                        />
                    </div>

                </div>
            </section>

            {/* ================= MISSION & VISION ================= */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-gray-100">
                        <h3 className="text-xl md:text-3xl font-semibold mb-6 text-teal-600">
                            Our Mission
                        </h3>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                            Our mission is to empower real estate professionals with accurate,
                            verified, and high-intent property leads that drive measurable
                            growth and sustainable success.
                        </p>
                    </div>

                    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-gray-100">
                        <h3 className="text-xl md:text-3xl font-semibold mb-6 text-orange-500">
                            Our Vision
                        </h3>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                            Our vision is to become India’s most trusted real estate lead
                            generation platform by combining technology, transparency,
                            and marketing expertise.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= CORE VALUES ================= */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 md:px-6 text-center mb-12 md:mb-16">
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
                        Our Core Values
                    </h2>
                    <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-base md:text-lg">
                        Our foundation is built on trust, transparency, and performance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto px-4 md:px-6">

                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
                        <h4 className="text-lg md:text-xl font-semibold mb-4 text-teal-600">
                            Integrity
                        </h4>
                        <p className="text-gray-600 text-sm md:text-base">
                            Transparent reporting and verified real estate leads only.
                        </p>
                    </div>

                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
                        <h4 className="text-lg md:text-xl font-semibold mb-4 text-orange-500">
                            Quality
                        </h4>
                        <p className="text-gray-600 text-sm md:text-base">
                            High-conversion property buyer leads over bulk quantity.
                        </p>
                    </div>

                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
                        <h4 className="text-lg md:text-xl font-semibold mb-4 text-yellow-500">
                            Growth
                        </h4>
                        <p className="text-gray-600 text-sm md:text-base">
                            Scalable systems that help increase monthly revenue consistently.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= STATS ================= */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white">
                <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-center">

                    <div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-2">5000+</h3>
                        <p>Verified Real Estate Leads Delivered</p>
                    </div>

                    <div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-2">300+</h3>
                        <p>Builders, Brokers & Developers Served</p>
                    </div>

                    <div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-2">100%</h3>
                        <p>Commitment to Quality & Transparency</p>
                    </div>

                </div>
            </section>

            {/* ================= CTA ================= */}
            <section className="py-14 md:py-20 text-center">
                <div className="max-w-4xl mx-auto px-4 md:px-6">
                    <h2 className="text-2xl md:text-4xl font-bold mb-6 text-gray-900">
                        Ready to Buy Verified Real Estate Leads?
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg mb-8">
                        Partner with India Leads and start receiving high-intent
                        property buyer inquiries tailored to your location.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-teal-500 via-orange-500 to-yellow-400 
                        text-white font-semibold rounded-full hover:scale-105 hover:shadow-xl transition duration-300"
                    >
                        Contact Us Today
                    </Link>
                </div>
            </section>

        </div>
    );
}
