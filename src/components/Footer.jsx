import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-space-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1 md:col-span-2">
                    <div className="text-3xl font-bold font-orbitron tracking-widest text-white mb-6">
                        DHR<span className="text-neon-cyan">UVA</span>
                    </div>
                    <p className="text-gray-400 max-w-sm mb-6">
                        Exploring the infinite cosmos one star at a time. Join our community of astronomers, dreamers, and explorers.
                    </p>
                    <div className="flex space-x-4">
                        {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                            <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-neon-magenta hover:text-white transition-all duration-300">
                                <Icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
                    <ul className="space-y-4 text-gray-400">
                        {["Home", "Podcasts", "Events", "Team", "Contact"].map(item => (
                            <li key={item}><a href={`#${item.toLowerCase()}`} className="hover:text-neon-cyan transition-colors">{item}</a></li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6 text-lg">Newsletter</h4>
                    <p className="text-gray-400 text-sm mb-4">Subscribe to get the latest space news and event updates.</p>
                    <div className="flex flex-col gap-3">
                        <input type="email" placeholder="Enter your email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan" />
                        <button className="bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 font-bold py-3 rounded-lg hover:bg-neon-cyan hover:text-black transition-all">Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
                © 2025 Dhruva Space Club. All rights reserved.
            </div>
        </footer>
    );
}
