import teamImage from '../assets/team.jpg';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 animate-fade-in">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">About EventFlow</h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    We are on a mission to revolutionize how people connect, celebrate, and learn through unforgettable events.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-2xl transform rotate-3 opacity-20"></div>
                    <img
                        src={teamImage}
                        alt="EventFlow Team"
                        className="w-full h-80 object-cover rounded-2xl shadow-xl relative z-10"
                    />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Story</h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                        Founded in 2025, EventFlow started with a simple idea: making event planning accessible and enjoyable for everyone.
                        What began as a small university project has grown into a platform trusted by thousands of organizers worldwide.
                    </p>
                    <div className="flex space-x-4 pt-4">
                        <div className="px-4 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg font-semibold">
                            Innovation
                        </div>
                        <div className="px-4 py-2 bg-secondary-50 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300 rounded-lg font-semibold">
                            Community
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
