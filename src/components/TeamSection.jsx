import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const team = [
    {
        name: "Alex Novak",
        role: "President",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Sarah Chen",
        role: "Event Director",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Marcus Johnson",
        role: "Tech Lead",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Emily Davis",
        role: "Outreach Coordinator",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=300"
    }
];

export default function TeamSection() {
    return (
        <section id="team" className="py-20 bg-space-black relative">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">MEET THE CREW</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">The passionate individuals leading our voyage through the cosmos.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative"
                        >
                            <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/5]">
                                <div className="absolute inset-0 bg-neon-purple/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                                />

                                {/* Social Overlay */}
                                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 bg-gradient-to-t from-black/90 to-transparent">
                                    <div className="flex justify-center space-x-4">
                                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-neon-cyan hover:text-black transition-colors"><Linkedin size={18} /></a>
                                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-neon-magenta hover:text-white transition-colors"><Mail size={18} /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center">
                                <h3 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">{member.name}</h3>
                                <p className="text-sm text-neon-purple tracking-widest uppercase font-medium mt-1">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
