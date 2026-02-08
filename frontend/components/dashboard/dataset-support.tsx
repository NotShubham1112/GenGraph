"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LifeBuoy, Book, MessageSquare, ExternalLink, HelpCircle } from "lucide-react";

const faqs = [
    {
        q: "How do I import a dataset from Hugging Face?",
        a: "Go to the Quality Checker tab and paste the Hugging Face URL. We will automatically fetch the metadata and first 1000 rows for analysis."
    },
    {
        q: "Can I download the AI reports?",
        a: "Yes! Every dataset evaluated in the Quality Checker generates a downloadable PDF report with all stats and visualizations."
    },
    {
        q: "Is my data secure?",
        a: "Absolutely. We don't store your raw datasets. We only process them in-memory to generate reports and stats."
    }
];

export function DatasetSupport() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-1 text-center">
                <h2 className="text-3xl font-bold tracking-tight">Need a Hand?</h2>
                <p className="text-muted-foreground">Find answers or get in touch with our team.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {[
                    { icon: Book, title: "Documentation", desc: "Browse guides", color: "bg-blue-500/10 text-blue-500" },
                    { icon: MessageSquare, title: "Community", desc: "Join our Discord", color: "bg-purple-500/10 text-purple-500" },
                    { icon: LifeBuoy, title: "Direct Help", desc: "Open a ticket", color: "bg-primary/10 text-primary" },
                ].map((box) => (
                    <Card key={box.title} className="hover:border-primary/50 transition-colors cursor-pointer group bg-card/50">
                        <CardContent className="pt-6 text-center space-y-2">
                            <div className={`h-12 w-12 rounded-xl mx-auto flex items-center justify-center ${box.color} group-hover:scale-110 transition-transform`}>
                                <box.icon className="h-6 w-6" />
                            </div>
                            <p className="font-bold">{box.title}</p>
                            <p className="text-xs text-muted-foreground">{box.desc}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="border-border/50 bg-card/50">
                <CardHeader>
                    <CardTitle className="text-xl flex items-center gap-2">
                        <HelpCircle className="h-5 w-5 text-primary" />
                        Frequently Asked Questions
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[300px] pr-4">
                        <div className="space-y-6">
                            {faqs.map((faq, i) => (
                                <div key={i} className="space-y-2">
                                    <p className="font-semibold text-primary">Q: {faq.q}</p>
                                    <p className="text-sm text-balance">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    );
}
