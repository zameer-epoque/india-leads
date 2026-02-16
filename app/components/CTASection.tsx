import Link from "next/link";

export default function CTASection() {
    return (
        <section className="py-14 md:py-20 bg-gray-900 text-white text-center">

            <div className="max-w-4xl mx-auto px-4 md:px-6">

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 leading-tight">
                    Ready to Buy Verified Real Estate Leads in India?
                </h2>

                <p className="text-base md:text-lg text-gray-300 mb-8 leading-relaxed">
                    Partner with India Leads and start receiving high-intent
                    residential, commercial, and open plot property buyer leads.
                    Our performance-driven real estate lead generation system
                    helps brokers, agents, and developers increase conversions,
                    reduce cost per lead (CPL), and grow revenue consistently.
                </p>

                <Link
                    href="/contact"
                    className="inline-block px-8 md:px-10 py-3 md:py-4 
                    bg-gradient-to-r from-teal-500 via-orange-500 to-yellow-400 
                    rounded-full font-semibold 
                    hover:scale-105 transition duration-300"
                >
                    Get Started Today
                </Link>

            </div>

        </section>
    );
}
