"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Heart, Star } from "lucide-react";

export function DatasetFeedback() {
    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold tracking-tight flex items-center justify-center gap-2">
                    <Heart className="text-primary h-8 w-8 animate-pulse" />
                    Share Your Feedback
                </h2>
                <p className="text-muted-foreground">Help us build the ultimate dataset platform.</p>
            </div>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>How are we doing?</CardTitle>
                    <CardDescription>Your insights drive our development roadmap.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-3">
                        <Label>Your overall experience</Label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map(star => (
                                <Star key={star} className={`h-8 w-8 cursor-pointer ${star <= 4 ? "text-primary fill-primary" : "text-muted border-muted"} hover:scale-110 transition-transform`} />
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <Label htmlFor="msg">Tell us more</Label>
                        <Textarea id="msg" placeholder="What features would you love to see? Any bugs? We are listening." className="min-h-[150px] bg-background/50 focus:border-primary" />
                    </div>
                </CardContent>
                <CardFooter className="border-t bg-muted/10 p-4">
                    <Button className="w-full h-12 text-lg font-bold group">
                        Submit Feedback
                        <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Button>
                </CardFooter>
            </Card>

            <p className="text-center text-xs text-muted-foreground underline cursor-pointer hover:text-primary transition-colors">
                Read our recent changelog
            </p>
        </div>
    );
}
