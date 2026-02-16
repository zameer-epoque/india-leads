"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Navbar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/AboutUs" },
        { name: "Services", path: "/Services" },
        { name: "Buy Leads", path: "/hyderabad-real-estate-leads" },
        { name: "Google Ads", path: "/google-ads-management" },
        { name: "FB Meta", path: "/facebook-ads-management" },
        { name: "FAQ", path: "/FAQ" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav className="w-full bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link href="/">
                    <Image
                        src="/Logo.jpeg"
                        alt="India Leads Logo"
                        width={150}
                        height={50}
                        priority
                        className="object-contain"
                    />
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-8 font-semibold">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <Link
                                href={link.path}
                                className={`transition duration-300 ${pathname === link.path
                                        ? "text-teal-600 border-b-2 border-teal-600 pb-1"
                                        : "text-gray-700 hover:text-orange-500"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl text-gray-700"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-lg border-t">
                    <ul className="flex flex-col p-4 space-y-4 font-semibold">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <Link
                                    href={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block transition ${pathname === link.path
                                            ? "text-teal-600"
                                            : "text-gray-700 hover:text-orange-500"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Bottom Gradient Line */}
            <div className="h-1 w-full bg-gradient-to-r from-teal-500 via-orange-500 to-yellow-400" />
        </nav>
    );
};

export default Navbar;
