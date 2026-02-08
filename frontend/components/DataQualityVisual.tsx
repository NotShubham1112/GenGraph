"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertCircle, CheckCircle } from "lucide-react";

const DataQualityVisual = () => {
    return (
        <section className="py-24 bg-black text-white overflow-hidden relative">
            {/* Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50" />

            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                            Know Your Data <br />
                            <span className="text-primary italic">In Real-Time.</span>
                        </h2>
                        <p className="text-xl text-zinc-400 mb-12 max-w-xl leading-relaxed">
                            Our unique <span className="text-white font-semibold">Data Quality Score (DQS)</span> gives you a single metric to track the health of your entire data ecosystem.
                        </p>

                        <div className="space-y-6">
                            {[
                                { label: "Completeness", value: 98, color: "bg-green-500" },
                                { label: "Accuracy", value: 92, color: "bg-primary" },
                                { label: "Consistency", value: 85, color: "bg-yellow-500" },
                                { label: "Reliability", value: 95, color: "bg-blue-500" },
                            ].map((stat, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className="text-zinc-300">{stat.label}</span>
                                        <span className="text-white">{stat.value}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${stat.value}%` }}
                                            transition={{ duration: 1, delay: i * 0.1 }}
                                            className={`h-full ${stat.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 flex justify-center">
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="absolute inset-0 border-8 border-primary/20 rounded-full flex items-center justify-center p-8"
                            >
                                <div className="text-center">
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                        className="text-7xl md:text-9xl font-black text-white"
                                    >
                                        94
                                    </motion.span>
                                    <p className="text-primary font-bold tracking-widest uppercase">Overall DQS</p>
                                </div>
                            </motion.div>

                            {/* Pulsing rings */}
                            <motion.div
                                animate={{ scale: [1, 1.2], opacity: [0.5, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-0 border border-primary rounded-full"
                            />
                            <motion.div
                                animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
                                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                className="absolute inset-0 border border-primary/50 rounded-full"
                            />

                            {/* Floating badges */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -top-4 -right-4 bg-zinc-900 border border-zinc-800 p-4 rounded-2xl shadow-2xl flex items-center gap-3"
                            >
                                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                                    <CheckCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs text-zinc-500 font-bold uppercase">Status</p>
                                    <p className="text-sm font-bold">Healthy</p>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -bottom-4 -left-4 bg-zinc-900 border border-zinc-800 p-4 rounded-2xl shadow-2xl flex items-center gap-3"
                            >
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                    <AlertCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs text-zinc-500 font-bold uppercase">Alerts</p>
                                    <p className="text-sm font-bold">0 Pending</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DataQualityVisual;
