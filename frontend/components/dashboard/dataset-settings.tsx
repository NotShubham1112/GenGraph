"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings2, User, CreditCard, ShieldCheck, Key } from "lucide-react";

export function DatasetSettings() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-1">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                    <Settings2 className="text-primary h-8 w-8" />
                    Workspace Settings
                </h2>
                <p className="text-muted-foreground">
                    Manage your account preferences, billing, and API access.
                </p>
            </div>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-4 bg-muted/20 border border-border/50">
                    <TabsTrigger value="profile" className="data-[state=active]:bg-primary data-[state=active]:text-white">Profile</TabsTrigger>
                    <TabsTrigger value="billing" className="data-[state=active]:bg-primary data-[state=active]:text-white">Billing</TabsTrigger>
                    <TabsTrigger value="security" className="data-[state=active]:bg-primary data-[state=active]:text-white">Security</TabsTrigger>
                    <TabsTrigger value="api" className="data-[state=active]:bg-primary data-[state=active]:text-white">API Keys</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="mt-6">
                    <Card className="border-border/50 bg-card/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" />Personal Information</CardTitle>
                            <CardDescription>Update your profile details and avatar.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Display Name</Label>
                                <Input id="name" defaultValue="Alex Miller" className="bg-background/50" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input id="email" defaultValue="alex@gengraph.ai" className="bg-background/50" />
                            </div>
                        </CardContent>
                        <CardFooter className="border-t bg-muted/10">
                            <Button>Save Changes</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="billing" className="mt-6">
                    <Card className="border-border/50 bg-card/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" />Subscription Plan</CardTitle>
                            <CardDescription>You are currently on the Pro Plan ($29/mo).</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-center justify-between">
                                <div>
                                    <p className="font-bold">Next payment: March 1, 2026</p>
                                    <p className="text-sm text-muted-foreground">Mastercard ending in 4242</p>
                                </div>
                                <Button variant="outline">Manage Billing</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="mt-6">
                    <Card className="border-border/50 bg-card/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" />Account Security</CardTitle>
                            <CardDescription>Enhance your account safety with additional layers.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-2">
                                <div>
                                    <p className="font-semibold">Two-Factor Authentication</p>
                                    <p className="text-sm text-muted-foreground">Currently disabled</p>
                                </div>
                                <Button variant="secondary" size="sm">Enable</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="api" className="mt-6">
                    <Card className="border-border/50 bg-card/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Key className="h-5 w-5" />API Access</CardTitle>
                            <CardDescription>Generate and manage your secret keys for GenGraph API.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-3 bg-muted rounded-md font-mono text-sm flex justify-between items-center">
                                <span>gg_live_7x8u9i0o1p2a3s4d5f6g7h8j9k0l</span>
                                <Button variant="ghost" size="sm">Copy</Button>
                            </div>
                            <Button variant="default">Generate New Key</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
