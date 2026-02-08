"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10" />

            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge variant="outline" className="px-3 py-1 border-primary/20 text-primary mb-6 bg-primary/5 uppercase tracking-wider font-bold">
                            <Zap className="w-3 h-3 fill-current mr-2" />
                            The Future of Data Quality
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                            Train Better Models. <br />
                            <span className="text-primary">Start With Better Data.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                            GenGraph is the world's first AI Data Quality Intelligence Platform that automatically detects, fixes, and monitors data drift before it hits your production models.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <Button size="lg" className="w-full sm:w-auto px-8 h-14 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                            Get Early Access
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 h-14 rounded-xl font-bold text-lg border-border hover:bg-secondary/50 transition-all">
                            See How It Works
                        </Button>
                    </motion.div>

                    {/* Social Proof / Trust */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="flex flex-wrap items-center justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all"
                    >
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-6 h-6 text-primary" />
                            <span className="font-semibold text-xl tracking-tighter">Enterprise Grade</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-6 h-6 text-primary" />
                            <span className="font-semibold text-xl tracking-tighter">99.9% Accuracy</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="w-6 h-6 text-primary" />
                            <span className="font-semibold text-xl tracking-tighter">Real-time Monitoring</span>
                        </div>
                    </motion.div>
                </div>

                {/* Hero Visual Placeholder */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-20 relative mx-auto max-w-5xl"
                >
                    <Card className="aspect-[16/9] bg-card/30 backdrop-blur-sm rounded-2xl border-border/50 shadow-2xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
                        <div className="p-4 border-b border-border/50 bg-muted/30 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/30" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                            <div className="w-3 h-3 rounded-full bg-green-500/30" />
                        </div>
                        <div className="flex flex-col items-center justify-center h-full gap-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                                <Zap className="w-8 h-8 text-primary animate-pulse" />
                            </div>
                            <span className="text-muted-foreground font-medium italic">GenGraph Intelligence Dashboard Preview</span>
                        </div>
                    </Card>

                    {/* Floating elements for "coolness" */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse -z-10" />
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
