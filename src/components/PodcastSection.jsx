import { motion } from "framer-motion";
import { Play, Mic, Headphones } from "lucide-react";

const podcasts = [
    {
        id: 1,
        title: "Cosmic Mysteries - Ep 42",
        description: "Diving into the event horizon of supermassive black holes.",
        duration: "45 min",
        date: "Dec 12, 2024",
        image: "/assets/podcast-mic.png"
    },
    {
        id: 2,
        title: "Life on Mars?",
        description: "Analyzing the latest rover data and possibilities of ancient microbial life.",
        duration: "38 min",
        date: "Dec 05, 2024",
        image: "https://images.unsplash.com/photo-1541873676-a18131494184?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 3,
        title: "The James Webb Legacy",
        description: "How one telescope changed our understanding of the early universe.",
        duration: "52 min",
        date: "Nov 28, 2024",
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=600"
    }
];

export default function PodcastSection() {
    return (
        <section id="podcasts" className="py-20 bg-space-black relative overflow-hidden">
            {/* Decorative Blob */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h3 className="text-neon-magenta tracking-widest uppercase font-semibold mb-2">Listen Now</h3>
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron">PODCASTS OF THE GALAXY</h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Main Feature */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-space-black via-transparent to-transparent z-10"></div>
                        <img
                            src="/assets/podcast-mic.png"
                            alt="Featured Podcast"
                            className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                            <span className="bg-neon-cyan/20 text-neon-cyan px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block backdrop-blur-md">
                                FEATURED EPISODE
                            </span>
                            <h3 className="text-3xl font-bold text-white mb-2">The Future of Space Travel</h3>
                            <p className="text-gray-300 mb-6 line-clamp-2">Join us as we interview lead engineers from SpaceX about the Starship program and colonization of Mars.</p>
                            <button className="flex items-center gap-3 px-6 py-3 bg-white text-space-black rounded-full font-bold hover:bg-neon-cyan hover:text-black transition-colors">
                                <Play fill="currentColor" size={20} /> Play Episode
                            </button>
                        </div>
                    </motion.div>

                    {/* List */}
                    <div className="flex flex-col space-y-6">
                        {podcasts.map((pod, idx) => (
                            <motion.div
                                key={pod.id}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex gap-6 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-neon-purple/50 transition-colors group cursor-pointer"
                            >
                                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden shrink-0">
                                    <img src={pod.image} alt={pod.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="flex flex-col justify-center">
                                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                                        <Mic size={14} className="text-neon-magenta" />
                                        <span>{pod.date}</span>
                                        <span>•</span>
                                        <span>{pod.duration}</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-1 group-hover:text-neon-cyan transition-colors">{pod.title}</h4>
                                    <p className="text-gray-400 text-sm line-clamp-2">{pod.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
