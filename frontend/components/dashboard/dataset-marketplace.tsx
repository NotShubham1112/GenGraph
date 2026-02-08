"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Globe, ExternalLink, Database } from "lucide-react";

import { motion } from "framer-motion";

const datasets = [
    {
        name: "Global Health Records 2024",
        source: "Hugging Face",
        type: "Tabular",
        size: "1.2GB",
        domain: "Health",
        summary: "Comprehensive healthcare data across 140 countries with socio-economic indicators.",
        color: "from-blue-500/20 to-cyan-500/20"
    },
    {
        name: "Urban Traffic Vision",
        source: "Kaggle",
        type: "Image",
        size: "45GB",
        domain: "Vision",
        summary: "Annotated 4K street footage with object detection labels for autonomous vehicles.",
        color: "from-orange-500/20 to-red-500/20"
    },
    {
        name: "Customer Sentiment Lexicon",
        source: "UCI",
        type: "Text",
        size: "200MB",
        domain: "NLP",
        summary: "Lexicon of 50k+ customer reviews with multi-dimensional sentiment scoring.",
        color: "from-purple-500/20 to-pink-500/20"
    },
    {
        name: "Crop Yield Patterns",
        source: "Gov Data",
        type: "Tabular",
        size: "500MB",
        domain: "Agriculture",
        summary: "Historical agricultural yield data combined with weather patterns for predictive modeling.",
        color: "from-green-500/20 to-emerald-500/20"
    }
];

export function DatasetMarketplace() {
    const [marketplaceDatasets, setMarketplaceDatasets] = React.useState<any[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchMarketplace = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/marketplace");
                if (!response.ok) throw new Error("Failed to fetch marketplace");
                const data = await response.json();
                setMarketplaceDatasets(data.datasets);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMarketplace();
    }, []);

    const colors = [
        "from-blue-500/20 to-cyan-500/20",
        "from-orange-500/20 to-red-500/20",
        "from-purple-500/20 to-pink-500/20",
        "from-green-500/20 to-emerald-500/20"
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                        <Globe className="text-primary h-8 w-8" />
                        Dataset Marketplace
                    </h2>
                    <p className="text-muted-foreground">
                        Explore and access premium datasets from across the global ecosystem.
                    </p>
                </div>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input placeholder="Search datasets, domains, or platforms..." className="pl-12 h-14 bg-card/30 border-border/50 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-lg" />
                </div>
                <Button variant="outline" className="h-14 px-8 rounded-2xl border-border/50 hover:bg-muted/50">
                    <Filter className="mr-2 h-5 w-5" />
                    Advanced Filters
                </Button>
            </div>

            {isLoading ? (
                <div className="grid gap-6 md:grid-cols-2">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-64 rounded-3xl bg-muted/20 animate-pulse border border-border/50" />
                    ))}
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {marketplaceDatasets.map((ds, i) => (
                        <motion.div
                            key={ds.id || ds.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                        >
                            <Card className="flex flex-col h-full border-border/50 hover:border-primary/50 transition-all group overflow-hidden bg-card/30 backdrop-blur-xl relative rounded-3xl">
                                <div className={`absolute inset-0 bg-gradient-to-br ${colors[i % colors.length]} opacity-0 group-hover:opacity-100 transition-opacity`} />

                                <CardHeader className="pb-3 relative z-10">
                                    <div className="flex justify-between items-start">
                                        <Badge variant="secondary" className="mb-2 bg-background/50 backdrop-blur-sm border-border/50">{ds.source}</Badge>
                                        <div className="h-10 w-10 rounded-full bg-background/50 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors shadow-sm">
                                            <Database className="h-5 w-5" />
                                        </div>
                                    </div>
                                    <CardTitle className="text-2xl group-hover:text-primary transition-colors tracking-tight line-clamp-1">{ds.name}</CardTitle>
                                </CardHeader>

                                <CardContent className="flex-1 space-y-4 relative z-10">
                                    <p className="text-muted-foreground leading-relaxed line-clamp-3">
                                        {ds.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        <Badge variant="outline" className="rounded-full px-4 border-border/50 bg-background/20 font-bold">{ds.format || "N/A"}</Badge>
                                        <Badge variant="outline" className="rounded-full px-4 border-border/50 bg-background/20">{ds.size || "Varies"}</Badge>
                                        <Badge variant="outline" className="rounded-full px-4 bg-primary/10 text-primary border-primary/20 font-black">{ds.use_case || "General"}</Badge>
                                    </div>
                                </CardContent>

                                <CardFooter className="border-t border-border/10 p-6 relative z-10 bg-muted/5">
                                    <Button variant="ghost" className="w-full justify-between group/btn h-12 rounded-xl hover:bg-primary hover:text-white transition-all" asChild>
                                        <a href={ds.link} target="_blank" rel="noreferrer">
                                            <span className="font-bold">Explore Content</span>
                                            <ExternalLink className="h-5 w-5 transform translate-x-1 group-hover/btn:translate-x-2 transition-transform" />
                                        </a>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
