"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DatasetFinder } from "./dataset-finder";
import { DatasetChat } from "./dataset-chat";
import { Search, Bot, Filter, SlidersHorizontal, TrendingUp } from "lucide-react";
import { InteractiveBarChart } from "./interactive-bar-chart";

export function DiscoveryView() {
    return (
        <div className="flex-1 space-y-4 p-4 pt-0">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Discover</h2>
                    <p className="text-muted-foreground">
                        Find the perfect dataset for your machine learning project.
                    </p>
                </div>
            </div>

            <Tabs defaultValue="finder" className="space-y-4">
                <TabsList className="bg-muted/50 p-1">
                    <TabsTrigger value="finder" className="flex items-center gap-2">
                        <Search className="h-4 w-4" />
                        Dataset Finder
                    </TabsTrigger>
                    <TabsTrigger value="trends" className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Market Trends
                    </TabsTrigger>
                    <TabsTrigger value="filters" className="flex items-center gap-2">
                        <SlidersHorizontal className="h-4 w-4" />
                        Advanced Filters
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="finder" className="space-y-4">
                    <DatasetFinder />
                </TabsContent>
                <TabsContent value="trends" className="space-y-4">
                    <InteractiveBarChart />
                </TabsContent>
                <TabsContent value="filters" className="space-y-4">
                    <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl bg-card/50">
                        <Filter className="h-12 w-12 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium">Advanced Filtering</h3>
                        <p className="text-muted-foreground text-center max-w-sm">
                            filter by domain, size, format, and license. (Feature coming soon)
                        </p>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
