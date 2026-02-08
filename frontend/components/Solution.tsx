"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, LineChart, PieChart, Activity } from "lucide-react";

const Solution = () => {
    const steps = [
        {
            step: "01",
            title: "Connect",
            description: "Plug into your existing data lakes, warehouses, or streaming pipelines in minutes.",
            visual: <BarChart3 className="w-12 h-12 text-primary/40" />,
        },
        {
            step: "02",
            title: "Analyze",
            description: "Our AI engine scans billions of rows to identify anomalies, bias, and drift patterns.",
            visual: <Activity className="w-12 h-12 text-primary/40" />,
        },
        {
            step: "03",
            title: "Fix",
            description: "Automated remediation workflows suggest fixes or apply them directly to your pipelines.",
            visual: <LineChart className="w-12 h-12 text-primary/40" />,
        },
        {
            step: "04",
            title: "Monitor",
            description: "Continuous real-time monitoring and alerting before data hits your production models.",
            visual: <PieChart className="w-12 h-12 text-primary/40" />,
        },
    ];

    return (
        <section id="how-it-works" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">The Solution</span>
                        <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-[1.2]">
                            The Intelligence Layer <br />
                            <span className="text-primary">Your Data Deserves.</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-12 max-w-xl leading-relaxed">
                            GenGraph acts as a bridge between your raw data and your AI models,
                            ensuring every byte used for training or inference is of the highest quality.
                        </p>

                        <div className="space-y-10">
                            {steps.map((item, idx) => (
                                <div key={idx} className="flex gap-6 group">
                                    <div className="flex-shrink-0 text-4xl font-extrabold text-primary/20 group-hover:text-primary transition-colors duration-300">
                                        {item.step}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <div className="aspect-square bg-gradient-to-br from-primary/20 to-transparent rounded-3xl border border-primary/10 overflow-hidden relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, -5, 0]
                                    }}
                                    transition={{ duration: 10, repeat: Infinity }}
                                    className="w-48 h-48 bg-primary rounded-full blur-[80px] opacity-20"
                                />
                                <div className="grid grid-cols-2 gap-8 relative z-10">
                                    {steps.map((s, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: i * 0.2 }}
                                            className="p-6 bg-background/50 backdrop-blur-sm rounded-2xl border border-border flex items-center justify-center shadow-xl"
                                        >
                                            {s.visual}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Solution;
