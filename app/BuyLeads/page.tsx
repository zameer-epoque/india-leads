"use client";

import Link from "next/link";

export default function BuyLeadsPage() {
    return (
        <div className="bg-white">

            {/* ================= HERO SECTION ================= */}
            <section className="py-36 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white text-center">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Buy Verified Real Estate Leads
                    </h1>
                    <p className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-white/90">
                        Get high-quality, verified residential, commercial, and open plot
                        leads tailored to your target location and business needs.
                    </p>
                </div>
            </section>

            {/* ================= LEAD TYPES ================= */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900">
                        Our Lead Categories
                    </h2>
                    <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
                        Choose from premium real estate lead categories designed to maximize
                        your conversion rate and business growth.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">

                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-3 hover:shadow-2xl transition duration-500 border">
                        <h3 className="text-2xl font-semibold mb-4 text-teal-600">
                            Residential Leads
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Verified buyers and sellers looking for flats, villas,
                            apartments, and independent homes. Perfect for real estate agents
                            handling residential properties.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-3 hover:shadow-2xl transition duration-500 border">
                        <h3 className="text-2xl font-semibold mb-4 text-orange-500">
                            Commercial Leads
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Genuine commercial property buyers and investors interested in
                            office spaces, shops, warehouses, and business properties.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-3 hover:shadow-2xl transition duration-500 border">
                        <h3 className="text-2xl font-semibold mb-4 text-yellow-500">
                            Open Plot Leads
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Target land buyers and investors seeking open plots for
                            development or long-term investment.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= WHY BUY FROM US ================= */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900">
                        Why Buy Leads From India Leads?
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">

                    <div className="p-8 bg-white rounded-2xl shadow-md">
                        <h4 className="text-xl font-semibold mb-4 text-teal-600">
                            Verified & Genuine Data
                        </h4>
                        <p className="text-gray-600">
                            Every lead goes through a validation process to ensure authenticity.
                        </p>
                    </div>

                    <div className="p-8 bg-white rounded-2xl shadow-md">
                        <h4 className="text-xl font-semibold mb-4 text-orange-500">
                            Location-Based Targeting
                        </h4>
                        <p className="text-gray-600">
                            Get leads based on your preferred city, region, or project area.
                        </p>
                    </div>

                    <div className="p-8 bg-white rounded-2xl shadow-md">
                        <h4 className="text-xl font-semibold mb-4 text-yellow-500">
                            High Conversion Potential
                        </h4>
                        <p className="text-gray-600">
                            We focus on serious buyers and sellers to increase your closing rate.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= PROCESS SECTION ================= */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900">
                        How It Works
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-6 text-center">

                    <div>
                        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-teal-600 text-white text-2xl font-bold">
                            1
                        </div>
                        <h4 className="text-xl font-semibold mb-4">Choose Your Package</h4>
                        <p className="text-gray-600">
                            Select the lead category and quantity based on your business goals.
                        </p>
                    </div>

                    <div>
                        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-orange-500 text-white text-2xl font-bold">
                            2
                        </div>
                        <h4 className="text-xl font-semibold mb-4">Verification Process</h4>
                        <p className="text-gray-600">
                            We validate inquiries to ensure they are genuine prospects.
                        </p>
                    </div>

                    <div>
                        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-yellow-500 text-white text-2xl font-bold">
                            3
                        </div>
                        <h4 className="text-xl font-semibold mb-4">Lead Delivery</h4>
                        <p className="text-gray-600">
                            Receive verified leads directly via email or dashboard access.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= CTA ================= */}
            <section className="py-20 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-6">
                        Start Receiving High-Quality Leads Today
                    </h2>
                    <Link
                        href="/contact"
                        className="inline-block px-10 py-4 bg-white text-gray-900 font-semibold rounded-full hover:scale-105 transition duration-300"
                    >
                        Contact Our Sales Team
                    </Link>
                </div>
            </section>

        </div>
    );
}
