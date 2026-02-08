"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Database, Search, ShieldAlert } from "lucide-react";

const Problem = () => {
    const problems = [
        {
            icon: <Database className="w-6 h-6 text-primary" />,
            title: "Dirty Data",
            description: "Inaccurate, incomplete, or inconsistent data leads to biased and unreliable AI models.",
        },
        {
            icon: <AlertTriangle className="w-6 h-6 text-primary" />,
            title: "Data Drift",
            description: "Models perform well in lab but fail in production as real-world data distributions change.",
        },
        {
            icon: <Search className="w-6 h-6 text-primary" />,
            title: "Invisible Errors",
            description: "Small data quality issues go unnoticed until they cause significant business impact.",
        },
        {
            icon: <ShieldAlert className="w-6 h-6 text-primary" />,
            title: "Governance Gaps",
            description: "Lack of visibility into the data lifecycle makes compliance and auditing impossible.",
        },
    ];

    return (
        <section className="py-24 bg-card/50 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Traditional Data Engineering is Broken.</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Data scientists spend 80% of their time cleaning data.
                        Even then, production models fail because they lack real-time data quality intelligence.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {problems.map((prob, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="p-8 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all group"
                        >
                            <div className="mb-6 p-3 rounded-xl bg-primary/5 w-fit group-hover:bg-primary/10 transition-colors">
                                {prob.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{prob.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {prob.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
