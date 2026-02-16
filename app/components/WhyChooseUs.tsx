"use client";

import Image from "next/image";
import Link from "next/link";

export default function WhyChooseUs() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Left Image */}
                    <div className="relative">
                        <Image
                            src="/plot1.jpg"
                            alt="Real Estate Lead Generation Team"
                            width={600}
                            height={500}
                            className="rounded-2xl shadow-2xl object-cover w-full h-auto"
                            priority
                        />
                    </div>

                    {/* Right Content */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                            Why Choose India Leads for Verified Real Estate Leads?
                        </h2>

                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            India Leads is a trusted real estate lead generation company
                            dedicated to delivering high-intent residential, commercial,
                            and open plot property buyer leads across India.
                            Our commitment to quality and performance marketing
                            ensures consistent results and measurable business growth.
                        </p>

                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            We combine digital marketing expertise, advanced audience targeting,
                            and strict lead verification processes to help real estate agents,
                            brokers, and developers reduce cost per lead (CPL),
                            improve ROI, and close more property deals efficiently.
                        </p>

                        <div className="space-y-6 mb-10">

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-500 text-white font-bold">
                                    ✓
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-800">
                                        Experienced Real Estate Marketing Experts
                                    </h4>
                                    <p className="text-gray-600">
                                        Our skilled team specializes in digital marketing
                                        for real estate, including Google Ads, social media
                                        campaigns, landing page optimization, and conversion tracking.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-500 text-white font-bold">
                                    ★
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-800">
                                        Quality-Driven & ROI-Focused Strategy
                                    </h4>
                                    <p className="text-gray-600">
                                        We focus on delivering verified property buyer leads
                                        with higher conversion potential rather than bulk,
                                        low-quality data. Our campaigns are optimized
                                        continuously for better performance.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-500 text-white font-bold">
                                    $
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-800">
                                        Competitive & Scalable Pricing
                                    </h4>
                                    <p className="text-gray-600">
                                        Our lead packages are designed to support
                                        individual brokers, channel partners,
                                        and large real estate developers with
                                        flexible and growth-oriented pricing models.
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Bottom SEO Line */}
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Whether you are targeting Hyderabad, Bangalore, Pune,
                            Mumbai, or other fast-growing real estate markets,
                            our verified property leads help you build a predictable
                            monthly sales pipeline and scale confidently.
                        </p>

                        <Link
                            href="/about"
                            className="inline-block px-8 py-4 rounded-full font-semibold text-white bg-teal-600 hover:bg-teal-700 transition duration-300"
                        >
                            Know More
                        </Link>

                    </div>
                </div>
            </div>
        </section>
    );
}
