import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const events = [
    {
        id: 1,
        title: "Stargazers Spectacle",
        date: "Dec 24, 2025",
        location: "Observatory Hill",
        image: "/assets/event-stargazing.png",
        category: "Observation"
    },
    {
        id: 2,
        title: "Solar Eclipse Viewing",
        date: "Jan 15, 2026",
        location: "City Park Open Grounds",
        image: "https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?auto=format&fit=crop&q=80&w=600",
        category: "Public Event"
    },
    {
        id: 3,
        title: "Rocketry Workshop",
        date: "Feb 02, 2026",
        location: "Science Center Lab",
        image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=600",
        category: "Workshop"
    }
];

export default function EventsSection() {
    return (
        <section id="events" className="py-20 bg-space-dark relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-neon-cyan font-bold tracking-widest text-sm uppercase px-4 py-2 border border-neon-cyan rounded-full inline-block mb-4">
                        Upcoming Activities
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron">RECENT & UPCOMING EVENTS</h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {events.map((event, idx) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="group relative overflow-hidden rounded-2xl bg-space-black border border-white/5 hover:border-neon-magenta/50 transition-all duration-300 hover:shadow-neon"
                        >
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-white border border-white/10">
                                    {event.category}
                                </div>
                            </div>

                            <div className="p-6 relative z-10">
                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neon-magenta transition-colors">{event.title}</h3>
                                <div className="flex flex-col space-y-2 text-gray-400 text-sm">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} className="text-neon-cyan" />
                                        {event.date}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin size={16} className="text-neon-cyan" />
                                        {event.location}
                                    </div>
                                </div>
                                <button className="mt-6 w-full py-3 rounded-xl bg-white/5 hover:bg-neon-magenta hover:text-white transition-all duration-300 font-medium border border-white/10">
                                    Register Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
