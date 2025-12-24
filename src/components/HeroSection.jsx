import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-space-black"
        >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-60"
                    style={{ backgroundImage: "url('/assets/space-bg.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-space-black/30 via-transparent to-space-black"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="text-left"
                >
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-neon-cyan tracking-[0.2em] font-medium mb-4"
                    >
                        EXPLORE THE UNIVERSE
                    </motion.h2>
                    <h1 className="text-5xl md:text-7xl font-bold font-orbitron leading-tight text-white mb-6">
                        LET'S TRAVEL TO THE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-magenta to-neon-purple">
                            EDGE OF SPACE
                        </span>
                    </h1>
                    <p className="text-gray-400 text-lg mb-8 max-w-md leading-relaxed">
                        Join the journey through the cosmos specifically curated for astronomy enthusiasts. Discover nebulae, black holes, and the mysteries of the deep void.
                    </p>

                    <div className="flex space-x-4">
                        <button className="px-8 py-3 bg-gradient-to-r from-neon-purple to-neon-magenta rounded-full font-bold text-white hover:scale-105 transition-transform duration-300 shadow-neon">
                            Get Started
                        </button>
                        <button className="px-8 py-3 border border-white/20 rounded-full font-bold text-white hover:bg-white/10 transition-colors duration-300">
                            Learn More
                        </button>
                    </div>
                </motion.div>

                {/* Floating Astronaut */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2 }}
                    className="relative flex justify-center"
                >
                    <motion.img
                        src="/assets/astronaut.png"
                        alt="Floating Astronaut"
                        className="w-full max-w-lg object-contain drop-shadow-[0_0_50px_rgba(138,43,226,0.3)]"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 2, -2, 0]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />

                    {/* Background Glow effects */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-neon-purple/20 rounded-full blur-[100px] -z-10"></div>
                </motion.div>
            </div>
        </section>
    );
}
