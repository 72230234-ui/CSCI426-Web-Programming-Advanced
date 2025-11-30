import { useParams, Link } from 'react-router-dom';
import { eventsData } from '../data/events';

const EventDetails = () => {
    const { id } = useParams();
    const event = eventsData.find(e => e.id === parseInt(id));

    if (!event) {
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Event Not Found</h2>
                <Link to="/events" className="text-primary-600 hover:underline">Back to Events</Link>
            </div>
        );
    }

    return (
        <div className="animate-fade-in pb-20">
            {/* Hero Banner */}
            <div className={`h-96 ${event.image} relative rounded-3xl overflow-hidden mb-12 shadow-2xl`}>
                <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
                <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full bg-gradient-to-t from-black/80 to-transparent">
                    <Link to="/events" className="text-white/80 hover:text-white mb-4 inline-flex items-center transition-colors">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Back to Events
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">{event.title}</h1>
                    <div className="flex flex-wrap gap-6 text-white/90">
                        <div className="flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            {event.date}
                        </div>
                        <div className="flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            {event.location}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">About this Event</h2>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                            {event.description}
                        </p>
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Agenda Highlights</h2>
                        <ul className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <li key={i} className="flex items-start">
                                    <span className="flex-shrink-0 w-8 h-8 bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center font-bold text-sm mr-4">
                                        0{i}
                                    </span>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white">Session Title {i}</h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">10:00 AM - 11:30 AM</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 sticky top-24">
                        <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{event.price}</div>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">General Admission</p>
                        <button className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-primary-600/30 transition-all transform hover:scale-[1.02] mb-4">
                            Get Tickets
                        </button>
                        <p className="text-xs text-center text-gray-400">
                            Secure payment powered by Stripe.
                            <br />
                            Limited spots available.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
