export default function Testimonials() {
    return (
        <section className="py-16 md:py-24 bg-white text-center">

            <div className="max-w-6xl mx-auto px-4 md:px-6 mb-12 md:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                    What Real Estate Clients Say About Our Lead Generation Services
                </h2>

                <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
                    We are proud to be a trusted real estate lead generation company in India.
                    Our verified property buyer leads have helped brokers, agents,
                    and developers increase site visits, improve conversion rates,
                    and close more deals consistently.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto px-4 md:px-6">

                <div className="p-6 md:p-8 bg-gray-50 rounded-2xl shadow hover:shadow-xl transition duration-300">
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm md:text-base">
                        “India Leads provided us with high-quality verified residential
                        property leads. The buyer inquiries were genuine, and our
                        follow-up conversions improved significantly within the first month.”
                    </p>
                    <h4 className="font-semibold text-sm md:text-base">
                        Ravi Kumar – Real Estate Broker, Hyderabad
                    </h4>
                </div>

                <div className="p-6 md:p-8 bg-gray-50 rounded-2xl shadow hover:shadow-xl transition duration-300">
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm md:text-base">
                        “We were looking to buy commercial real estate leads in Bangalore,
                        and the results exceeded our expectations. The CPL was lower,
                        and the ROI was much better compared to other lead providers.”
                    </p>
                    <h4 className="font-semibold text-sm md:text-base">
                        Anita Sharma – Commercial Property Consultant
                    </h4>
                </div>

                <div className="p-6 md:p-8 bg-gray-50 rounded-2xl shadow hover:shadow-xl transition duration-300">
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm md:text-base">
                        “Best real estate lead provider in India. The open plot leads
                        were verified and high-intent. We received serious investors
                        ready to discuss pricing and site visits.”
                    </p>
                    <h4 className="font-semibold text-sm md:text-base">
                        Mohit Reddy – Land Developer
                    </h4>
                </div>

            </div>

            {/* Bottom SEO Support */}
            <div className="max-w-5xl mx-auto px-4 md:px-6 mt-12 md:mt-16 text-gray-600 text-base md:text-lg leading-relaxed">
                Our client success stories reflect our commitment to delivering
                verified property buyer leads with measurable performance results.
                From residential apartments to commercial office spaces and
                open plot investments, our lead generation system is designed
                to maximize conversions and build long-term growth.
            </div>

        </section>
    );
}
