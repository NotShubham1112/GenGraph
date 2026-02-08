"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Search, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function DatasetFinder() {
    const [query, setQuery] = React.useState("");
    const [isLoading, setIsLoading] = React.useState(false);
    const [results, setResults] = React.useState<any[]>([]);

    const handleSearch = async () => {
        if (!query.trim()) return;
        setIsLoading(true);
        try {
            const response = await fetch(`http://localhost:8000/api/discover?query=${encodeURIComponent(query)}`);
            if (!response.ok) throw new Error("Search failed");
            const data = await response.json();
            setResults(data.datasets);
        } catch (error) {
            console.error("Search failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                    <Sparkles className="text-primary h-8 w-8" />
                    Perfect Dataset Finder
                </h2>
                <p className="text-muted-foreground">
                    Help us understand your goal, and we'll discover the best datasets for your project.
                </p>
            </div>

            <Card className="border-primary/20 backdrop-blur-sm bg-card/50">
                <CardHeader>
                    <CardTitle>Discovery Form</CardTitle>
                    <CardDescription>Tell us about the ML/AI task you are building.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="goal">What are you trying to build?</Label>
                        <Input
                            id="goal"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g., Plant disease detection using leaf images"
                            className="h-12 bg-background/50"
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label>Task Type</Label>
                            <div className="flex flex-wrap gap-2 pt-1">
                                {["NLP", "CV", "Tabular", "Audio", "Multimodal"].map((type) => (
                                    <Badge
                                        key={type}
                                        variant="outline"
                                        className="h-10 px-4 cursor-pointer hover:bg-primary hover:text-white transition-colors border-border/50"
                                    >
                                        {type}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Domain</Label>
                            <div className="flex flex-wrap gap-2 pt-1">
                                {["Health", "Finance", "Social", "Climate", "Retail"].map((level) => (
                                    <Badge
                                        key={level}
                                        variant="outline"
                                        className="h-10 px-4 cursor-pointer hover:bg-primary hover:text-white transition-colors border-border/50"
                                    >
                                        {level}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="size">Size (e.g., &gt;10GB)</Label>
                            <Input id="size" placeholder="Minimum size" className="bg-background/50 h-10 rounded-xl" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="license">License (e.g., Apache 2.0)</Label>
                            <Input id="license" placeholder="Specific license" className="bg-background/50 h-10 rounded-xl" />
                        </div>
                    </div>

                    <Button
                        onClick={handleSearch}
                        disabled={isLoading || !query.trim()}
                        className="w-full h-14 text-lg font-black group shadow-xl bg-primary text-white rounded-2xl"
                    >
                        {isLoading ? "Searching Global Reservoirs..." : "Find Matches"}
                        {!isLoading && <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />}
                    </Button>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
                {results.map((dataset, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <Card className="border-border/50 h-full hover:border-primary/50 transition-colors">
                            <CardHeader className="pb-3 text-center">
                                <Badge className="w-fit mx-auto mb-2" variant="secondary">{dataset.source}</Badge>
                                <CardTitle className="text-xl line-clamp-1">{dataset.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-sm text-balance text-center text-muted-foreground line-clamp-3">
                                    {dataset.description}
                                </p>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-muted p-2 rounded-md">
                                        <span className="block font-bold">Task</span>
                                        {dataset.use_case}
                                    </div>
                                    <div className="bg-muted p-2 rounded-md">
                                        <span className="block font-bold">Likes</span>
                                        {dataset.likes}
                                    </div>
                                </div>
                                <Button variant="outline" className="w-full" asChild>
                                    <a href={dataset.link} target="_blank" rel="noreferrer">View Dataset</a>
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
