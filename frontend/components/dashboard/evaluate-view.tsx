"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DatasetEvaluation } from "./dataset-evaluation";
import { LineChart, ClipboardCheck, History, UploadCloud, FileText } from "lucide-react";
import { CustomLabelBarChart } from "./custom-label-bar-chart";
import { InteractiveBarChart } from "./interactive-bar-chart";

export function EvaluateView() {
    return (
        <div className="flex-1 space-y-4 p-4 pt-0">
            <Tabs defaultValue="checker" className="space-y-4">
                <TabsList className="bg-muted/50 p-1">
                    <TabsTrigger value="checker" className="flex items-center gap-2">
                        <ClipboardCheck className="h-4 w-4" />
                        Quality Engine
                    </TabsTrigger>
                    <TabsTrigger value="upload" className="flex items-center gap-2">
                        <UploadCloud className="h-4 w-4" />
                        Upload/Link
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="flex items-center gap-2">
                        <LineChart className="h-4 w-4" />
                        Visual Analytics
                    </TabsTrigger>
                    <TabsTrigger value="reports" className="flex items-center gap-2">
                        <History className="h-4 w-4" />
                        Reports Library
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="checker" className="space-y-4">
                    <DatasetEvaluation />
                </TabsContent>
                <TabsContent value="upload" className="space-y-4">
                    <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl bg-card/50">
                        <UploadCloud className="h-12 w-12 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium">Upload your dataset</h3>
                        <p className="text-muted-foreground text-center max-w-sm">
                            Connect your S3, HuggingFace, or local files for evaluation.
                        </p>
                    </div>
                </TabsContent>
                <TabsContent value="analytics" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                        <div className="lg:col-span-4">
                            <InteractiveBarChart />
                        </div>
                        <div className="lg:col-span-3">
                            <CustomLabelBarChart />
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="reports" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <CustomLabelBarChart />
                        <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-card/50">
                            <FileText className="h-12 w-12 text-muted-foreground/50 mb-4" />
                            <h3 className="text-lg font-medium">Recent Reports</h3>
                            <p className="text-muted-foreground text-center max-w-sm">
                                Your generated AI reports will appear here.
                            </p>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
