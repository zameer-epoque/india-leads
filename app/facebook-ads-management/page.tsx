"use client";

import Link from "next/link";

export default function FacebookAdsPage() {
    return (
        <div className="bg-white">

            {/* ================= HERO ================= */}
            <section className="py-24 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white text-center">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Powerful Facebook Advertising Services
                    </h1>
                    <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/90">
                        Reach billions of users with strategic Facebook & Instagram Ads
                        designed to generate leads, sales, and brand growth.
                    </p>
                </div>
            </section>

            {/* ================= INTRO ================= */}
            <section className="py-24">
                <div className="max-w-5xl mx-auto px-6 text-lg text-gray-700 leading-relaxed space-y-6">
                    <p>
                        Facebook is one of the most powerful advertising platforms in the world.
                        With advanced targeting capabilities and over 1 billion active users,
                        it offers unmatched opportunities for brand exposure and lead generation.
                    </p>
                    <p>
                        Our Facebook Advertising Experts create high-performance campaigns
                        tailored to your business objectives — whether it’s e-commerce sales,
                        real estate lead generation, app installs, or brand awareness.
                    </p>
                </div>
            </section>

            {/* ================= WHY CHOOSE US ================= */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900">
                        Why Choose Our Facebook Advertising Team?
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6 text-lg text-gray-700">

                    <div className="space-y-4">
                        <p>✔ Dedicated Facebook Marketing Specialists</p>
                        <p>✔ Custom Campaign Strategy for Your Industry</p>
                        <p>✔ Real-Time Reporting & Transparent Dashboards</p>
                        <p>✔ Performance-Based Optimization</p>
                    </div>

                    <div className="space-y-4">
                        <p>✔ Audience Research & Competitor Analysis</p>
                        <p>✔ A/B Testing for Ads & Creatives</p>
                        <p>✔ Conversion Tracking Setup</p>
                        <p>✔ ROI-Focused Campaign Execution</p>
                    </div>

                </div>
            </section>

            {/* ================= SERVICES ================= */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900">
                        Our Facebook Marketing Services Include
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">

                    <div className="p-8 bg-white rounded-2xl shadow-lg hover:-translate-y-3 transition">
                        <h3 className="text-xl font-semibold text-teal-600 mb-4">
                            Campaign Management
                        </h3>
                        <p className="text-gray-600">
                            Complete ad account setup, audience targeting, and optimization.
                        </p>
                    </div>

                    <div className="p-8 bg-white rounded-2xl shadow-lg hover:-translate-y-3 transition">
                        <h3 className="text-xl font-semibold text-orange-500 mb-4">
                            Lead Generation
                        </h3>
                        <p className="text-gray-600">
                            High-converting Facebook lead forms for business growth.
                        </p>
                    </div>

                    <div className="p-8 bg-white rounded-2xl shadow-lg hover:-translate-y-3 transition">
                        <h3 className="text-xl font-semibold text-yellow-500 mb-4">
                            Brand Awareness
                        </h3>
                        <p className="text-gray-600">
                            Build authority and recognition with strategic campaigns.
                        </p>
                    </div>

                    <div className="p-8 bg-white rounded-2xl shadow-lg hover:-translate-y-3 transition">
                        <h3 className="text-xl font-semibold text-teal-600 mb-4">
                            App Promotion
                        </h3>
                        <p className="text-gray-600">
                            Drive app installs and user engagement campaigns.
                        </p>
                    </div>

                    <div className="p-8 bg-white rounded-2xl shadow-lg hover:-translate-y-3 transition">
                        <h3 className="text-xl font-semibold text-orange-500 mb-4">
                            E-Commerce Sales
                        </h3>
                        <p className="text-gray-600">
                            Boost product sales with conversion-optimized ads.
                        </p>
                    </div>

                    <div className="p-8 bg-white rounded-2xl shadow-lg hover:-translate-y-3 transition">
                        <h3 className="text-xl font-semibold text-yellow-500 mb-4">
                            Local Traffic & Reach
                        </h3>
                        <p className="text-gray-600">
                            Target local customers with geo-focused advertising.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= BENEFITS ================= */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6 text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900">
                        Why Facebook Advertising Works
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto px-6 text-lg text-gray-700">
                    <ul className="space-y-4">
                        <li>✔ Advanced audience targeting (location, interests, behavior)</li>
                        <li>✔ Budget-friendly marketing platform</li>
                        <li>✔ High ROI & measurable results</li>
                        <li>✔ Detailed analytics & reporting</li>
                    </ul>

                    <ul className="space-y-4">
                        <li>✔ Massive reach across Facebook & Instagram</li>
                        <li>✔ Increased brand authority</li>
                        <li>✔ Higher engagement & traffic</li>
                        <li>✔ Conversion-focused campaigns</li>
                    </ul>
                </div>
            </section>

            {/* ================= FAQ ================= */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-6 space-y-8 text-gray-700">
                    <h2 className="text-4xl font-bold text-center text-gray-900">
                        FAQs About Facebook Advertising
                    </h2>

                    <div>
                        <h4 className="font-semibold text-lg">
                            Is Facebook advertising effective for small businesses?
                        </h4>
                        <p>
                            Yes. Facebook offers affordable and highly targeted advertising
                            options ideal for small and growing businesses.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg">
                            Do you offer custom Facebook ad packages?
                        </h4>
                        <p>
                            Absolutely. We customize campaigns based on your industry,
                            goals, and marketing budget.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg">
                            How soon can we start?
                        </h4>
                        <p>
                            Campaigns can typically go live within 24–48 hours after strategy approval.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= CTA ================= */}
            <section className="py-20 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-6">
                        Ready to Grow with Facebook Ads?
                    </h2>
                    <Link
                        href="/contact"
                        className="inline-block px-10 py-4 bg-white text-gray-900 font-semibold rounded-full hover:scale-105 transition"
                    >
                        Get Free Consultation
                    </Link>
                </div>
            </section>

        </div>
    );
}
