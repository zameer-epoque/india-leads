"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16">

            {/* Top Gradient Line */}
            <div className="h-1 w-full bg-gradient-to-r from-teal-500 via-orange-500 to-yellow-400"></div>

            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

                {/* ===== Company Info ===== */}
                <div>
                    <Image
                        src="/Logo.jpeg"
                        alt="India Leads - Verified Real Estate Leads"
                        width={160}
                        height={60}
                        className="mb-6"
                    />
                    <p className="text-gray-400 leading-relaxed text-sm">
                        India Leads is a trusted real estate lead generation company
                        providing verified residential, commercial, and open plot
                        property buyer leads across India. We help agents, brokers,
                        and developers increase conversions, reduce cost per lead (CPL),
                        and build predictable sales pipelines.
                    </p>
                </div>

                {/* ===== Quick Links ===== */}
                <div>
                    <h3 className="text-white text-lg font-semibold mb-6">
                        Quick Links
                    </h3>
                    <ul className="space-y-4 text-sm">
                        <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                        <li><Link href="/AboutUs" className="hover:text-white transition">About Us</Link></li>
                        <li><Link href="/Services" className="hover:text-white transition">Services</Link></li>
                        <li><Link href="/hyderabad-real-estate-leads" className="hover:text-white transition">Buy Real Estate Leads</Link></li>
                        <li><Link href="/google-ads-management" className="hover:text-white transition">Google Ads Management</Link></li>
                        <li><Link href="/facebook-ads-management" className="hover:text-white transition">Facebook & Meta Ads</Link></li>
                        <li><Link href="/FAQ" className="hover:text-white transition">FAQ</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
                    </ul>
                </div>

                {/* ===== Services ===== */}
                <div>
                    <h3 className="text-white text-lg font-semibold mb-6">
                        Lead Categories
                    </h3>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <Link href="/hyderabad-real-estate-leads" className="hover:text-white transition">
                                Residential Property Leads
                            </Link>
                        </li>
                        <li>
                            <Link href="/hyderabad-real-estate-leads" className="hover:text-white transition">
                                Commercial Real Estate Leads
                            </Link>
                        </li>
                        <li>
                            <Link href="/hyderabad-real-estate-leads" className="hover:text-white transition">
                                Open Plot & Land Leads
                            </Link>
                        </li>
                        <li>Location-Based Targeting</li>
                        <li>Verified Property Buyer Data</li>
                    </ul>
                </div>

                {/* ===== Contact Info ===== */}
                <div>
                    <h3 className="text-white text-lg font-semibold mb-6">
                        Contact Info
                    </h3>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li>📍 Hyderabad, Telangana, India</li>
                        <li>📧 support@indialeads.in</li>
                        <li>📞 +91 8639971095</li>
                        <li>
                            Serving: Hyderabad, Bangalore, Pune, Mumbai & Delhi NCR
                        </li>
                    </ul>

                    {/* Social Icons */}
                    <div className="flex gap-4 mt-6">
                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-teal-600 transition"
                        >
                            F
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-orange-500 transition"
                        >
                            I
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-yellow-500 transition"
                        >
                            L
                        </a>
                    </div>
                </div>

            </div>

            {/* ===== Bottom Legal Section ===== */}
            <div className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">

                <div className="mb-3">
                    © {new Date().getFullYear()} India Leads. All Rights Reserved.
                </div>

                <div className="flex justify-center gap-6 flex-wrap text-gray-400">
                    <Link href="/privacy-policy" className="hover:text-white transition">
                        Privacy Policy
                    </Link>
                    <Link href="/terms-and-conditions" className="hover:text-white transition">
                        Terms & Conditions
                    </Link>
                </div>

                <div className="mt-3">
                    Buy Verified Real Estate Leads in India – Residential,
                    Commercial & Open Plot Property Buyer Leads.
                </div>

            </div>

        </footer>
    );
}
