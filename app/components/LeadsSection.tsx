"use client";

import React from "react";
import Link from "next/link";

const leadsData = [
    {
        title: "Residential Property Leads",
        description:
            "Access high-quality verified residential property buyer leads from genuine home buyers actively searching for apartments, villas, gated communities, and independent houses. Our residential real estate leads are designed to increase site visits and improve booking conversions for brokers and developers.",
        image: "/plot1.jpg",
    },
    {
        title: "Commercial Real Estate Leads",
        description:
            "Connect with serious commercial property buyers and investors looking for office spaces, retail outlets, warehouses, and corporate properties. Our verified commercial real estate leads help you close high-value deals faster with accurate buyer intent data.",
        image: "/plot2.jpg",
    },
    {
        title: "Open Plot & Land Leads",
        description:
            "Target genuine open plot buyers, land investors, and NRI customers searching for long-term property investment opportunities. Our open plot leads are ideal for developers focusing on plotted layouts and land development projects.",
        image: "/plot3.jpg",
    },
];

const LeadsSection: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 md:px-6">

                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent leading-tight">
                        Buy Verified Real Estate Leads in India
                    </h2>
                    <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
                        Grow your real estate business with high-intent, verified property
                        buyer leads across India. India Leads is a trusted real estate
                        lead generation company delivering conversion-ready inquiries
                        for residential, commercial, and land projects.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                    {leadsData.map((lead, index) => (
                        <div
                            key={index}
                            className="group relative rounded-2xl overflow-hidden shadow-xl min-h-[420px] md:h-[420px] transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
                                style={{ backgroundImage: `url(${lead.image})` }}
                            />

                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-black/65 group-hover:bg-black/75 transition duration-500" />

                            {/* Content */}
                            <div className="relative p-6 md:p-8 flex flex-col justify-end h-full text-white">
                                <h3 className="text-xl md:text-2xl font-semibold mb-4 group-hover:text-yellow-400 transition duration-300">
                                    {lead.title}
                                </h3>

                                <p className="text-gray-200 mb-6 leading-relaxed text-sm md:text-base">
                                    {lead.description}
                                </p>

                                <Link
                                    href="/contact"
                                    className="inline-block w-fit px-6 py-3 md:py-3.5 rounded-full font-semibold 
                                    bg-white text-gray-900 
                                    transition-all duration-300 
                                    hover:bg-gradient-to-r hover:from-teal-500 hover:via-orange-500 hover:to-yellow-400 
                                    hover:text-white 
                                    hover:shadow-xl hover:shadow-yellow-400/40 
                                    hover:scale-105"
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom SEO Block */}
                <div className="max-w-5xl mx-auto mt-12 md:mt-20 text-gray-600 text-base md:text-lg leading-relaxed text-center space-y-6 px-2">
                    <p>
                        Our real estate lead generation services are powered by
                        advanced digital marketing strategies including Google Ads,
                        social media advertising, remarketing campaigns, and
                        high-converting landing pages. Every property inquiry is
                        filtered and validated to ensure authenticity and serious buyer intent.
                    </p>

                    <p>
                        Whether you are targeting Hyderabad, Bangalore, Pune,
                        Mumbai, Delhi NCR, or other growing real estate markets,
                        our verified property buyer leads help you reduce cost per lead (CPL),
                        increase ROI, and build a predictable monthly sales pipeline.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default LeadsSection;
