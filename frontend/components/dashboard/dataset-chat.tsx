"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, User, Send, Search } from "lucide-react";

export function DatasetChat() {
    const [messages, setMessages] = React.useState<any[]>([
        { role: 'assistant', content: "Hi! I'm your AI research assistant. Tell me what kind of dataset you're looking for or what project you're working on.", example: "I want to build a fake news detector in Hindi" }
    ]);
    const [input, setInput] = React.useState("");
    const [isLoading, setIsLoading] = React.useState(false);
    const scrollRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input;
        setInput("");
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            const formData = new FormData();
            formData.append("query", userMessage);

            const response = await fetch("http://localhost:8000/api/chat", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) throw new Error("Chat failed");

            const result = await response.json();
            setMessages(prev => [...prev, { role: 'assistant', content: result.response, datasets: result.datasets }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error while searching for datasets." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] max-w-5xl mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-1">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                    <Bot className="text-primary h-8 w-8" />
                    AI Dataset Chat
                </h2>
                <p className="text-muted-foreground">
                    Conversational discovery for your research needs.
                </p>
            </div>

            <Card className="flex-1 flex flex-col border-border/50 overflow-hidden bg-card/50 backdrop-blur-sm shadow-xl">
                <CardHeader className="border-b bg-muted/20 pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Search className="h-4 w-4" />
                        GenGraph Assistant
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 p-0 flex flex-col overflow-hidden">
                    <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                        <div className="space-y-6 pb-4">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-primary' : 'bg-secondary'}`}>
                                        {msg.role === 'assistant' ? <Bot className="h-5 w-5 text-white" /> : <User className="h-5 w-5 text-foreground" />}
                                    </div>
                                    <div className={`p-4 rounded-2xl space-y-3 shadow-sm ${msg.role === 'assistant' ? 'bg-muted rounded-tl-none' : 'bg-primary text-white rounded-tr-none'}`}>
                                        <div className="text-sm leading-relaxed whitespace-pre-wrap">
                                            {msg.content}
                                        </div>
                                        {msg.example && (
                                            <p className="text-xs text-muted-foreground italic border-t pt-2 border-border/10">
                                                Example: "{msg.example}"
                                            </p>
                                        )}
                                        {msg.datasets && msg.datasets.length > 0 && (
                                            <div className="space-y-3 pt-2 border-t border-border/10">
                                                <div className="text-[10px] font-black uppercase tracking-widest text-primary opacity-80">Referenced Datasets</div>
                                                <div className="grid gap-2">
                                                    {msg.datasets.slice(0, 3).map((d: any, idx: number) => (
                                                        <a key={idx} href={d.link} target="_blank" rel="noreferrer" className="block p-3 rounded-xl bg-background/50 hover:bg-background transition-colors border border-border/20 group">
                                                            <div className="text-xs font-bold flex items-center justify-between">
                                                                {d.name}
                                                                <Search className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                            </div>
                                                            <div className="text-[10px] text-muted-foreground mt-1 line-clamp-1">{d.description}</div>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex gap-3 max-w-[80%]">
                                    <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
                                        <Bot className="h-5 w-5 text-white animate-bounce" />
                                    </div>
                                    <div className="bg-muted p-4 rounded-2xl rounded-tl-none">
                                        <div className="flex gap-1">
                                            <span className="h-1.5 w-1.5 rounded-full bg-primary/40 animate-bounce" />
                                            <span className="h-1.5 w-1.5 rounded-full bg-primary/40 animate-bounce [animation-delay:0.2s]" />
                                            <span className="h-1.5 w-1.5 rounded-full bg-primary/40 animate-bounce [animation-delay:0.4s]" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>

                    <div className="p-4 border-t bg-muted/20">
                        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="flex gap-2">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Describe the model you want to build..."
                                className="h-12 bg-background/50 border-border/50 focus-visible:ring-primary"
                                disabled={isLoading}
                            />
                            <Button type="submit" size="icon" className="h-12 w-12 rounded-xl" disabled={isLoading || !input.trim()}>
                                <Send className="h-5 w-5" />
                            </Button>
                        </form>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
