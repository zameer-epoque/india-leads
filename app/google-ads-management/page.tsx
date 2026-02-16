"use client";

import Link from "next/link";

export default function GoogleAdsPage() {
    return (
        <div className="bg-white">

            {/* ================= HERO SECTION ================= */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white text-center">
                <div className="max-w-5xl mx-auto px-4 md:px-6">
                    <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold mb-6 leading-tight">
                        Google Ads Management Company in India
                    </h1>
                    <p className="text-base md:text-xl max-w-3xl mx-auto text-white/90">
                        Certified Google Ads experts delivering high-performance
                        PPC campaigns to generate qualified leads, increase ROI,
                        and scale businesses across India.
                    </p>
                </div>
            </section>

            {/* ================= INTRO SECTION ================= */}
            <section className="py-16 md:py-24">
                <div className="max-w-5xl mx-auto px-4 md:px-6 text-gray-700 text-base md:text-lg leading-relaxed space-y-6">
                    <p>
                        As a leading Google Ads management company in India,
                        we specialize in creating data-driven Pay Per Click (PPC)
                        campaigns designed to attract high-intent customers.
                        Our Google Ads strategies focus on maximizing return on investment (ROI)
                        while reducing cost per lead (CPL) for businesses across industries.
                    </p>

                    <p>
                        Whether you are a real estate company, e-commerce brand,
                        service provider, or startup, our Google Ads experts
                        design targeted campaigns using advanced keyword research,
                        competitor analysis, and audience segmentation.
                    </p>

                    <p>
                        From Search Ads and Display Ads to YouTube advertising
                        and remarketing campaigns, we provide complete Google Ads
                        services that generate measurable growth and consistent
                        lead generation.
                    </p>
                </div>
            </section>

            {/* ================= SERVICES SECTION ================= */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 md:px-6 text-center mb-12 md:mb-16">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                        Our Google Ads PPC Services
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto px-4 md:px-6">

                    <div className="p-6 md:p-8 bg-white rounded-2xl shadow-lg">
                        <h3 className="text-lg md:text-xl font-semibold text-teal-600 mb-4">
                            Search Ads (PPC Advertising)
                        </h3>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                            Target customers actively searching for your products
                            or services on Google. Our search campaigns focus on
                            high-conversion keywords that drive quality traffic
                            and increase lead generation.
                        </p>
                    </div>

                    <div className="p-6 md:p-8 bg-white rounded-2xl shadow-lg">
                        <h3 className="text-lg md:text-xl font-semibold text-orange-500 mb-4">
                            Display Advertising
                        </h3>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                            Reach millions of potential customers across Google’s
                            display network using engaging banner advertisements.
                            Ideal for brand awareness and retargeting campaigns.
                        </p>
                    </div>

                    <div className="p-6 md:p-8 bg-white rounded-2xl shadow-lg">
                        <h3 className="text-lg md:text-xl font-semibold text-yellow-500 mb-4">
                            Remarketing Campaigns
                        </h3>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                            Reconnect with users who have previously visited your
                            website. Our remarketing strategies increase conversion
                            rates by targeting warm prospects ready to take action.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= ADDITIONAL SEO SECTION ================= */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 md:px-6 text-gray-700 text-base md:text-lg leading-relaxed space-y-6">

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Performance-Driven Google Ads Strategy
                    </h2>

                    <p>
                        Our Google Ads management services include keyword research,
                        competitor benchmarking, ad copy creation, bid management,
                        conversion tracking setup, and continuous campaign optimization.
                        We focus on reducing wasted ad spend and improving ad quality score
                        for better visibility and higher click-through rates.
                    </p>

                    <p>
                        With advanced analytics and transparent reporting,
                        we provide weekly and monthly performance reports that
                        help you understand campaign growth, impressions, clicks,
                        conversions, and ROI metrics.
                    </p>
                </div>
            </section>

            {/* ================= PROCESS SECTION ================= */}
            <section className="py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4 md:px-6 text-center mb-12 md:mb-16">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                        Our Google Ads Campaign Process
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto px-4 md:px-6 text-center">

                    <div>
                        <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-6 bg-teal-600 text-white flex items-center justify-center rounded-full text-xl md:text-2xl font-bold">
                            1
                        </div>
                        <h4 className="text-lg md:text-xl font-semibold mb-4">
                            Research & Planning
                        </h4>
                        <p className="text-gray-600 text-sm md:text-base">
                            Detailed keyword research, audience targeting,
                            and competitor analysis to build a strong foundation.
                        </p>
                    </div>

                    <div>
                        <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-6 bg-orange-500 text-white flex items-center justify-center rounded-full text-xl md:text-2xl font-bold">
                            2
                        </div>
                        <h4 className="text-lg md:text-xl font-semibold mb-4">
                            Campaign Setup
                        </h4>
                        <p className="text-gray-600 text-sm md:text-base">
                            Ad account configuration, ad copy creation,
                            landing page alignment, and conversion tracking integration.
                        </p>
                    </div>

                    <div>
                        <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-6 bg-yellow-500 text-white flex items-center justify-center rounded-full text-xl md:text-2xl font-bold">
                            3
                        </div>
                        <h4 className="text-lg md:text-xl font-semibold mb-4">
                            Optimization & Scaling
                        </h4>
                        <p className="text-gray-600 text-sm md:text-base">
                            Continuous performance monitoring, A/B testing,
                            bid optimization, and scaling profitable campaigns.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= WHY CHOOSE US ================= */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 md:px-6 text-center mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                        Why Choose Our Google Ads Management Services?
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto px-4 md:px-6 text-base md:text-lg text-gray-700">
                    <ul className="space-y-4">
                        <li>✔ Certified Google Ads Professionals</li>
                        <li>✔ Proven PPC Strategy with ROI Focus</li>
                        <li>✔ Transparent & Data-Driven Reporting</li>
                        <li>✔ Experience Across Multiple Industries</li>
                    </ul>

                    <ul className="space-y-4">
                        <li>✔ Dedicated Account Manager</li>
                        <li>✔ Advanced Conversion Tracking</li>
                        <li>✔ Continuous Campaign Optimization</li>
                        <li>✔ Reduced Cost Per Lead (CPL)</li>
                    </ul>
                </div>
            </section>

            {/* ================= CTA ================= */}
            <section className="py-16 md:py-20 bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 text-white text-center">
                <div className="max-w-4xl mx-auto px-4 md:px-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                        Ready to Generate More Leads with Google Ads?
                    </h2>
                    <p className="mb-8 text-base md:text-lg">
                        Let our Google Ads specialists create a customized
                        PPC strategy that drives real growth for your business.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 md:px-10 py-3 md:py-4 bg-white text-gray-900 font-semibold rounded-full hover:scale-105 transition"
                    >
                        Get Free Consultation
                    </Link>
                </div>
            </section>

        </div>
    );
}
