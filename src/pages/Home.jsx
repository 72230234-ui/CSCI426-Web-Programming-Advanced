import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';

const Home = () => {
    // Mock featured events for preview
    const featuredEvents = [
        { id: 1, title: "Tech Conference 2025", date: "March 15, 2025", location: "San Francisco, CA", category: "Technology" },
        { id: 2, title: "Music Festival", date: "April 20, 2025", location: "Austin, TX", category: "Music" },
        { id: 3, title: "Art Exhibition", date: "May 10, 2025", location: "New York, NY", category: "Art" },
    ];

    return (
        <div className="space-y-20">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32 overflow-hidden rounded-3xl bg-gray-900 text-white isolate">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] opacity-20" />
                <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />

                {/* Animated Gradient Background */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black opacity-90"></div>
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                    <div className="absolute w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob top-0 left-0"></div>
                    <div className="absolute w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-0 right-0"></div>
                    <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-0 left-20"></div>
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Crafting Unforgettable <br />
                        <span className="text-primary-400">Experiences</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
                        Discover, book, and manage events with a platform designed for the future of gathering.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="/events"
                            className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg shadow-primary-600/30"
                        >
                            Browse Events
                        </Link>
                        <Link
                            to="/contact"
                            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 rounded-full font-semibold text-lg transition-all"
                        >
                            Plan an Event
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Events Preview */}
            <section className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Featured Events</h2>
                        <p className="text-gray-600 dark:text-gray-400">Don't miss out on these trending experiences.</p>
                    </div>
                    <Link to="/events" className="hidden md:flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300">
                        View All <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link to="/events" className="inline-block px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-full text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        View All Events
                    </Link>
                </div>
            </section>

            {/* Stats / Trust Section */}
            <section className="bg-primary-50 dark:bg-gray-800/50 rounded-3xl py-16 px-4">
                <div className="container mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: "Active Users", value: "10k+" },
                            { label: "Events Hosted", value: "500+" },
                            { label: "Cities", value: "25+" },
                            { label: "Rating", value: "4.9/5" },
                        ].map((stat, index) => (
                            <div key={index}>
                                <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">{stat.value}</div>
                                <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
