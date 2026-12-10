import hackathons from '../data/hackathons/data';
import Carousal from '../Components/Carousal';

function LandingPage() {
    return (
        <div className="min-h-screen bg-base-200">

            {/* Carousel */}
            <div className="w-full overflow-hidden">
                <Carousal />
            </div>

            {/* Upcoming Hackathons */}
            <section className="max-w-7xl mx-auto px-6 py-12">

                <h2 className="text-3xl font-bold text-center mb-10">
                    Upcoming Hackathons
                </h2>

                {/* Hackathon Banners */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {hackathons.map(hackathon => (
                        <div
                            key={hackathon.id}
                            className="group bg-base-100 rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                        >

                            {/* Banner Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={hackathon.url}
                                    alt={hackathon.title}
                                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Hackathon Title */}
                            <div className="p-5">
                                <h3 className="text-xl font-semibold text-center">
                                    {hackathon.title}
                                </h3>
                            </div>

                        </div>
                    ))}

                </div>
            </section>
        </div>
    );
}

export default LandingPage;