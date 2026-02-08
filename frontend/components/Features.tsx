"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Code2,
    Cpu,
    Globe,
    Lock,
    Layers,
    RefreshCw,
    Table,
    Eye
} from "lucide-react";

const Features = () => {
    const features = [
        {
            title: "Real-time Drift Detection",
            description: "Instantly detect when your production data deviates from training distributions.",
            icon: <Activity className="w-6 h-6" />,
        },
        {
            title: "Automated Data Cleaning",
            description: "ML-powered rules to automatically handle missing values and outliers.",
            icon: <RefreshCw className="w-6 h-6" />,
        },
        {
            title: "Bias Identification",
            description: "Ensure fairness by identifying demographic bias in your datasets early.",
            icon: <Eye className="w-6 h-6" />,
        },
        {
            title: "Schema Enforcement",
            description: "Strict schema validation to prevent malformed data from breaking pipelines.",
            icon: <Table className="w-6 h-6" />,
        },
        {
            title: "Multi-Cloud Integration",
            description: "Works seamlessly across AWS, Azure, and Google Cloud environments.",
            icon: <Globe className="w-6 h-6" />,
        },
        {
            title: "Enterprise Security",
            description: "SOC2 Type II compliant with end-to-end encryption for all your metadata.",
            icon: <Lock className="w-6 h-6" />,
        },
        {
            title: "Versioned Datasets",
            description: "Git for data. Track every change and rollback with a single click.",
            icon: <Layers className="w-6 h-6" />,
        },
        {
            title: "Developer First APIs",
            description: "Extensive REST and GraphQL APIs to integrate with your existing tools.",
            icon: <Code2 className="w-6 h-6" />,
        },
    ];

    return (
        <section id="features" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for Scale. <br /> Designed for Precision.</h2>
                    <p className="text-lg text-muted-foreground">
                        Everything you need to maintain the highest data standards for your AI infrastructure.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            className="p-8 rounded-2xl border border-border bg-card hover:bg-muted/50 transition-all cursor-default group"
                        >
                            <div className="mb-6 p-4 rounded-xl bg-background border border-border w-fit text-primary group-hover:scale-110 transition-transform">
                                {feature.icon || <Cpu className="w-6 h-6" />}
                            </div>
                            <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Internal Import helper
import { Activity } from "lucide-react";

export default Features;
