"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Upload,
    Link as LinkIcon,
    CheckCircle2,
    TrendingUp,
    Download,
    Sparkles,
    Bot,
    AlertTriangle,
    Info,
    FileJson,
    Share2,
    CheckCircle,
    LayoutDashboard,
    Zap,
    Table as TableIcon
} from "lucide-react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Label,
    Radar,
    RadarChart,
    RadialBar,
    RadialBarChart,
    XAxis,
    YAxis,
    PolarAngleAxis,
    PolarGrid,
    Pie,
    PieChart,
    Line,
    LineChart,
    Cell,
    ResponsiveContainer
} from "recharts";

import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

const mainConfig = {
    quality: { label: "Quality Score", color: "hsl(var(--primary))" },
    density: { label: "Data Density", color: "hsl(var(--chart-2))" },
    desktop: { label: "Desktop", color: "hsl(var(--chart-1))" },
    mobile: { label: "Mobile", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

const pieConfig = {
    value: { label: "Rows" },
    Clean: { label: "Clean Records", color: "hsl(var(--primary))" },
    Messy: { label: "Messy Records", color: "hsl(var(--chart-2))" },
    Outliers: { label: "Outliers", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig;

const mockTimeSeries = [
    { date: "Jan", quality: 85, density: 40, desktop: 120, mobile: 80 },
    { date: "Feb", quality: 88, density: 45, desktop: 150, mobile: 90 },
    { date: "Mar", quality: 82, density: 50, desktop: 130, mobile: 110 },
    { date: "Apr", quality: 90, density: 55, desktop: 180, mobile: 120 },
    { date: "May", quality: 95, density: 60, desktop: 210, mobile: 140 },
];

const mockRadarData = [
    { metric: "Completeness", value: 90 },
    { metric: "Accuracy", value: 85 },
    { metric: "Consistency", value: 70 },
    { metric: "Timeliness", value: 80 },
    { metric: "Uniqueness", value: 95 },
];

const mockRadialData = [
    { name: "Training", value: 275, fill: "hsl(var(--chart-1))" },
    { name: "Testing", value: 200, fill: "hsl(var(--chart-2))" },
    { name: "Validation", value: 187, fill: "hsl(var(--chart-3))" },
];

const mockPieData = [
    { segment: "Clean", value: 8500, fill: "hsl(var(--chart-1))" },
    { segment: "Messy", value: 1500, fill: "hsl(var(--chart-2))" },
    { segment: "Outliers", value: 800, fill: "hsl(var(--chart-3))" },
]

export function DatasetChecker() {
    const [isUploaded, setIsUploaded] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [activeBarChart, setActiveBarChart] = useState<"desktop" | "mobile">("desktop");

    const barTotals = useMemo(() => ({
        desktop: mockTimeSeries.reduce((acc, curr) => acc + curr.desktop, 0),
        mobile: mockTimeSeries.reduce((acc, curr) => acc + curr.mobile, 0),
    }), []);

    const handleSimulateUpload = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setIsAnalyzing(false);
            setIsUploaded(true);
        }, 2000);
    };

    return (
        <div className="space-y-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* 1. PAGE HEADER */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 animate-in fade-in duration-500">
                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-xl">
                            <Zap className="h-6 w-6 text-primary" />
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight">Dataset Quality Engine</h1>
                    </div>
                    <p className="text-muted-foreground text-lg">
                        Automated dataset diagnostics, visualization, and AI reporting
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Button variant="outline" className="rounded-xl border-border/50 bg-background/50 hover:bg-muted/50 transition-all font-medium" onClick={handleSimulateUpload}>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Dataset
                    </Button>
                    <Button variant="outline" className="rounded-xl border-border/50 bg-background/50 hover:bg-muted/50 transition-all font-medium">
                        <LinkIcon className="mr-2 h-4 w-4" />
                        Import from Link
                    </Button>
                    <Button variant="default" className="rounded-xl font-bold transition-all shadow-lg shadow-primary/20" disabled={!isUploaded}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Generate Report
                    </Button>
                </div>
            </header>

            {!isUploaded && !isAnalyzing ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid gap-8 md:grid-cols-2 mt-10"
                >
                    <Card className="border-dashed border-2 hover:border-primary/50 transition-all cursor-pointer group bg-card/30 backdrop-blur-sm rounded-3xl overflow-hidden shadow-sm hover:shadow-md">
                        <CardContent className="flex flex-col items-center justify-center py-20 space-y-6">
                            <div className="h-20 w-20 rounded-3xl bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                                <Upload className="h-10 w-10 text-primary" />
                            </div>
                            <div className="text-center space-y-2">
                                <h3 className="text-xl font-bold">Local File Upload</h3>
                                <p className="text-muted-foreground max-w-xs mx-auto">Drag and drop your dataset files here (CSV, Excel, JSON, Parquet)</p>
                            </div>
                            <Button size="lg" className="rounded-full px-10 h-12" onClick={handleSimulateUpload}>Browse Files</Button>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-card/30 backdrop-blur-sm rounded-3xl overflow-hidden shadow-sm hover:shadow-md">
                        <CardContent className="flex flex-col items-center justify-center py-20 space-y-6">
                            <div className="h-20 w-20 rounded-3xl bg-secondary/10 flex items-center justify-center">
                                <LinkIcon className="h-10 w-10 text-foreground/70" />
                            </div>
                            <div className="text-center space-y-2 w-full px-12">
                                <h3 className="text-xl font-bold">Connect Data Repository</h3>
                                <p className="text-muted-foreground">Import directly from popular platforms</p>
                                <div className="flex gap-2 pt-4">
                                    <Input placeholder="Enter Kaggle, HF, or GitHub URL" className="bg-background/50 rounded-xl h-12" />
                                    <Button size="icon" className="h-12 w-12 rounded-xl shrink-0" onClick={handleSimulateUpload}><Zap className="h-5 w-5" /></Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ) : isAnalyzing ? (
                <div className="space-y-10 animate-pulse">
                    <div className="grid gap-4 md:grid-cols-4">
                        {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-3xl bg-muted/50" />)}
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        <Skeleton className="md:col-span-2 h-96 rounded-3xl bg-muted/50" />
                        <Skeleton className="h-96 rounded-3xl bg-muted/50" />
                    </div>
                </div>
            ) : (
                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-12 mt-10"
                    >
                        {/* 2. DATASET OVERVIEW CARD */}
                        <Card className="border-border/50 bg-card/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-sm">
                            <CardHeader className="border-b border-border/10 bg-muted/5 px-8 py-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-indigo-500/10 p-1.5 rounded-lg">
                                            <LayoutDashboard className="h-5 w-5 text-indigo-500" />
                                        </div>
                                        <CardTitle className="text-lg">Dataset Snapshot</CardTitle>
                                    </div>
                                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-200/50 hover:bg-green-500/10 font-bold px-3 py-1">
                                        Quality: Excellent
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="px-8 py-10">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                                    {[
                                        { label: "Total Rows", value: "12,540", icon: TableIcon },
                                        { label: "Columns", value: "18", icon: TableIcon },
                                        { label: "Missing Data", value: "2.3%", icon: AlertTriangle, warning: true },
                                        { label: "Duplicates", value: "1.1%", icon: FileJson },
                                        { label: "Numeric", value: "10", icon: Sparkles },
                                        { label: "Categorical", value: "8", icon: Info },
                                    ].map((stat, i) => (
                                        <div key={i} className="space-y-2">
                                            <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-2">
                                                <stat.icon className={`h-3 w-3 ${stat.warning ? 'text-amber-500' : 'text-primary'}`} />
                                                {stat.label}
                                            </p>
                                            <p className="text-2xl font-black tracking-tight tabular-nums">{stat.value}</p>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* 3. DATA QUALITY ALERTS PANEL */}
                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="md:col-span-1 space-y-4">
                                <h3 className="text-xl font-bold flex items-center gap-2 px-2">
                                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                                    Quality Signals
                                </h3>
                                <div className="space-y-3">
                                    <Alert className="bg-amber-500/5 border-amber-500/20 rounded-2xl p-4">
                                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                                        <div className="ml-2">
                                            <AlertTitle className="text-sm font-bold">Missing data detected</AlertTitle>
                                            <AlertDescription className="text-xs text-muted-foreground mt-1">
                                                3 columns have null values exceeding 5%.
                                            </AlertDescription>
                                        </div>
                                    </Alert>
                                    <Alert className="bg-blue-500/5 border-blue-500/20 rounded-2xl p-4">
                                        <TrendingUp className="h-4 w-4 text-blue-500" />
                                        <div className="ml-2">
                                            <AlertTitle className="text-sm font-bold">Outliers in "Price"</AlertTitle>
                                            <AlertDescription className="text-xs text-muted-foreground mt-1">
                                                Statistical anomalies found in target feature.
                                            </AlertDescription>
                                        </div>
                                    </Alert>
                                    <Alert className="bg-red-500/5 border-red-500/20 rounded-2xl p-4">
                                        <AlertTriangle className="h-4 w-4 text-red-500" />
                                        <div className="ml-2">
                                            <AlertTitle className="text-sm font-bold">Class Imbalance</AlertTitle>
                                            <AlertDescription className="text-xs text-muted-foreground mt-1">
                                                Minority class accounts for only 8% of data.
                                            </AlertDescription>
                                        </div>
                                    </Alert>
                                </div>
                            </div>

                            {/* 4. VISUALIZATION SUITE - Main Grid */}
                            <div className="md:col-span-2 space-y-8 mt-4">
                                <div className="flex items-center justify-between px-2">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-primary/20 p-1.5 rounded-lg shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                                            <Bot className="h-5 w-5 text-primary" />
                                        </div>
                                        <h3 className="text-2xl font-black font-mono tracking-tighter">
                                            Visual Intelligence
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Button variant="outline" size="sm" className="rounded-full h-8 px-4 text-xs font-mono border-border/40 hover:bg-primary/10 transition-colors">
                                            All Columns
                                        </Button>
                                        <Button variant="ghost" size="sm" className="h-8 px-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
                                            Refresh
                                        </Button>
                                    </div>
                                </div>

                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* 1️⃣ Line Chart — Trend Analysis */}
                                    <Card className="rounded-[2rem] border-border/40 bg-zinc-950/50 shadow-2xl overflow-hidden flex flex-col group hover:border-primary/30 transition-all duration-500">
                                        <CardHeader className="pb-2 space-y-1">
                                            <CardTitle className="text-base font-bold font-mono group-hover:text-primary transition-colors">Trend Analysis (Line)</CardTitle>
                                            <CardDescription className="text-xs font-mono opacity-60">Density stability over index</CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex-1 pt-4 pb-8">
                                            <ChartContainer config={mainConfig} className="h-[250px] w-full">
                                                <LineChart data={mockTimeSeries} margin={{ left: 10, right: 20, top: 20 }}>
                                                    <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.05} />
                                                    <XAxis
                                                        dataKey="date"
                                                        tickLine={false}
                                                        axisLine={false}
                                                        tickMargin={20}
                                                        tick={{ fill: 'currentColor', opacity: 0.4, fontSize: 12, fontFamily: 'monospace' }}
                                                    />
                                                    <ChartTooltip
                                                        content={<ChartTooltipContent hideLabel indicator="line" />}
                                                    />
                                                    <Line
                                                        type="monotone"
                                                        dataKey="density"
                                                        stroke="hsl(var(--primary))"
                                                        strokeWidth={4}
                                                        dot={{ fill: 'hsl(var(--primary))', r: 4, strokeWidth: 0 }}
                                                        activeDot={{ r: 6, strokeWidth: 0, fill: '#fff' }}
                                                        animationDuration={2000}
                                                    />
                                                </LineChart>
                                            </ChartContainer>
                                        </CardContent>
                                    </Card>

                                    {/* 2️⃣ Bar Chart — Distribution */}
                                    <Card className="rounded-[2rem] border-border/40 bg-zinc-950/50 shadow-2xl overflow-hidden flex flex-col group hover:border-primary/30 transition-all duration-500">
                                        <CardHeader className="pb-2 space-y-1">
                                            <CardTitle className="text-base font-bold font-mono group-hover:text-primary transition-colors">Class Distribution (Bar)</CardTitle>
                                            <CardDescription className="text-xs font-mono opacity-60">Frequency of categorical values</CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex-1 pt-4 pb-8">
                                            <ChartContainer config={mainConfig} className="h-[250px] w-full">
                                                <BarChart data={mockTimeSeries} margin={{ left: 10, right: 20, top: 20 }}>
                                                    <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.05} />
                                                    <XAxis
                                                        dataKey="date"
                                                        tickLine={false}
                                                        axisLine={false}
                                                        tickMargin={20}
                                                        tick={{ fill: 'currentColor', opacity: 0.4, fontSize: 12, fontFamily: 'monospace' }}
                                                    />
                                                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                                                    <Bar
                                                        dataKey="desktop"
                                                        fill="hsl(var(--primary))"
                                                        radius={[8, 8, 0, 0]}
                                                        barSize={40}
                                                        animationDuration={2000}
                                                    />
                                                </BarChart>
                                            </ChartContainer>
                                        </CardContent>
                                    </Card>

                                    {/* 3️⃣ Area Chart — Cumulative Trends */}
                                    <Card className="rounded-[2rem] border-border/40 bg-zinc-950/50 shadow-2xl overflow-hidden flex flex-col group hover:border-primary/30 transition-all duration-500">
                                        <CardHeader className="pb-2 space-y-1">
                                            <CardTitle className="text-base font-bold font-mono group-hover:text-primary transition-colors">Cumulative Growth (Area)</CardTitle>
                                            <CardDescription className="text-xs font-mono opacity-60">Total data accumulation pattern</CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex-1 pt-4 pb-8">
                                            <ChartContainer config={mainConfig} className="h-[250px] w-full">
                                                <AreaChart data={mockTimeSeries} margin={{ left: 0, right: 0 }}>
                                                    <defs>
                                                        <linearGradient id="fillQuality" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.05} />
                                                    <XAxis
                                                        dataKey="date"
                                                        tickLine={false}
                                                        axisLine={false}
                                                        tickMargin={20}
                                                        tick={{ fill: 'currentColor', opacity: 0.4, fontSize: 12, fontFamily: 'monospace' }}
                                                        hide
                                                    />
                                                    <ChartTooltip content={<ChartTooltipContent />} />
                                                    <Area
                                                        type="monotone"
                                                        dataKey="quality"
                                                        stroke="hsl(var(--primary))"
                                                        fill="url(#fillQuality)"
                                                        strokeWidth={3}
                                                        animationDuration={2000}
                                                    />
                                                </AreaChart>
                                            </ChartContainer>
                                        </CardContent>
                                    </Card>

                                    {/* 4️⃣ Pie Chart — Category Proportion */}
                                    <Card className="rounded-[2rem] border-border/40 bg-zinc-950/50 shadow-2xl overflow-hidden flex flex-col group hover:border-primary/30 transition-all duration-500">
                                        <CardHeader className="pb-2 space-y-1">
                                            <CardTitle className="text-base font-bold font-mono group-hover:text-primary transition-colors">Category Proportion (Pie)</CardTitle>
                                            <CardDescription className="text-xs font-mono opacity-60">Data integrity breakdown</CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex-1 pt-0 pb-4">
                                            <ChartContainer config={pieConfig} className="mx-auto aspect-square h-[230px]">
                                                <PieChart>
                                                    <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                                                    <Pie data={mockPieData} dataKey="value" nameKey="segment" innerRadius={60} strokeWidth={10} stroke="hsl(var(--card))">
                                                        <Label
                                                            content={({ viewBox }) => {
                                                                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                                                    const cx = viewBox.cx as number;
                                                                    const cy = viewBox.cy as number;
                                                                    return (
                                                                        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                                                                            <tspan x={cx} y={cy} className="fill-foreground text-3xl font-black font-mono">8.5k</tspan>
                                                                            <tspan x={cx} y={cy + 24} className="fill-muted-foreground text-[10px] font-bold font-mono uppercase tracking-widest">Clean</tspan>
                                                                        </text>
                                                                    )
                                                                }
                                                                return null;
                                                            }}
                                                        />
                                                    </Pie>
                                                </PieChart>
                                            </ChartContainer>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </div>

                        {/* 5️⃣ Radar Chart & 6️⃣ Radial Chart + AI Report Row */}
                        <div className="grid gap-8 lg:grid-cols-3">
                            <div className="lg:col-span-1 space-y-6">
                                <Card className="rounded-[2rem] border-border/40 bg-zinc-950/50 shadow-2xl overflow-hidden group hover:border-primary/30 transition-all duration-500">
                                    <CardHeader className="pb-2 space-y-1">
                                        <CardTitle className="text-base font-bold font-mono group-hover:text-primary transition-colors">Metric Radar Comparison</CardTitle>
                                        <CardDescription className="text-xs font-mono opacity-60">Feature averages cross-check</CardDescription>
                                    </CardHeader>
                                    <CardContent className="h-[250px] p-0 px-2 pb-6">
                                        <ChartContainer config={mainConfig} className="h-full w-full">
                                            <RadarChart data={mockRadarData} cx="50%" cy="50%" outerRadius="80%">
                                                <PolarGrid strokeOpacity={0.05} />
                                                <PolarAngleAxis dataKey="metric" fontSize={10} tick={{ fill: 'currentColor', opacity: 0.5, fontFamily: 'monospace' }} />
                                                <Radar name="Metrics" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} strokeWidth={2} />
                                                <ChartTooltip content={<ChartTooltipContent />} />
                                            </RadarChart>
                                        </ChartContainer>
                                    </CardContent>
                                </Card>

                                <Card className="rounded-[2rem] border-border/40 bg-zinc-950/50 shadow-2xl overflow-hidden group hover:border-primary/30 transition-all duration-500">
                                    <CardHeader className="pb-2 space-y-1">
                                        <CardTitle className="text-base font-bold font-mono group-hover:text-primary transition-colors">Data Completeness (Radial)</CardTitle>
                                        <CardDescription className="text-xs font-mono opacity-60">Fill percentage per dimension</CardDescription>
                                    </CardHeader>
                                    <CardContent className="h-[250px] p-0 px-2 pb-6">
                                        <ChartContainer config={mainConfig} className="h-full w-full">
                                            <RadialBarChart cx="50%" cy="50%" innerRadius="25%" outerRadius="100%" barSize={12} data={mockRadialData}>
                                                <RadialBar background dataKey="value" cornerRadius={10} />
                                                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                                            </RadialBarChart>
                                        </ChartContainer>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* 🧠 5. AI DATASET REPORT SECTION */}
                            <Card className="lg:col-span-2 rounded-3xl border-primary/20 bg-primary/5 shadow-lg shadow-primary/5 flex flex-col relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <Sparkles className="h-40 w-40 text-primary" />
                                </div>
                                <CardHeader className="px-10 pt-10 pb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-primary p-2 rounded-xl">
                                            <Sparkles className="h-5 w-5 text-white" />
                                        </div>
                                        <CardTitle className="text-2xl font-black">AI Quality Report</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent className="px-10 pb-6 flex-1 flex flex-col md:flex-row gap-10">
                                    <div className="flex-1 space-y-6">
                                        <div className="space-y-3">
                                            <h4 className="font-bold flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                                                Executive Summary
                                            </h4>
                                            <p className="text-sm text-balance text-muted-foreground leading-relaxed italic">
                                                "Your dataset ranks in the <span className="text-primary font-bold">top 94th percentile</span> for health. The structural integrity is excellent, though some caution is advised due to minority class imbalance that may skew training results."
                                            </p>
                                        </div>

                                        <div className="space-y-4 pt-2">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="font-bold text-foreground">Cleanliness Score</span>
                                                <span className="font-mono text-primary font-bold">98/100</span>
                                            </div>
                                            <Progress value={98} className="h-2 rounded-full" />

                                            <div className="flex items-center justify-between text-sm">
                                                <span className="font-bold text-foreground">Outlier Resistance</span>
                                                <span className="font-mono text-primary font-bold">82/100</span>
                                            </div>
                                            <Progress value={82} className="h-2 rounded-full" />
                                        </div>

                                        <div className="pt-6 space-y-4 border-t border-primary/10">
                                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Actionable Insights</h4>
                                            <ul className="grid gap-3">
                                                {[
                                                    "Apply SMOTE oversampling to balance minority classes",
                                                    "Cap outliers in 'Price' column at 3.5σ",
                                                    "Fill null indices in categorical features with Mode"
                                                ].map((msg, i) => (
                                                    <li key={i} className="text-xs flex items-center gap-3 font-medium text-foreground/80 bg-background/50 p-2.5 rounded-xl border border-primary/10">
                                                        <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                                                        {msg}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="md:w-64 flex flex-col items-center justify-center space-y-6">
                                        <div className="relative h-48 w-48 flex items-center justify-center">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-primary/10" />
                                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent"
                                                    strokeDasharray={552.92}
                                                    strokeDashoffset={552.92 * (1 - 0.94)}
                                                    className="text-primary transition-all duration-1000 ease-out"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                                <span className="text-5xl font-black tracking-tight">94</span>
                                                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Score</span>
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <p className="font-bold text-sm">Model Readiness</p>
                                            <div className="flex gap-1 mt-2">
                                                {[1, 2, 3, 4, 5].map(star => <Badge key={star} variant={star <= 4 ? "default" : "outline"} className="h-1.5 w-6 rounded-full p-0" />)}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="bg-primary/5 px-10 py-5 border-t border-primary/10 flex justify-between items-center group-hover:bg-primary/10 transition-all">
                                    <p className="text-xs font-bold text-primary/70 italic">Report generated dynamically by GenGraph AI • Feb 2026</p>
                                    <Button variant="ghost" size="sm" className="font-bold text-primary hover:text-primary hover:bg-transparent">
                                        Full Analysis PDF →
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>

                        {/* 📥 6. EXPORT SECTION */}
                        <div className="pt-10 border-t border-border/50 flex flex-col md:flex-row items-center justify-center gap-6">
                            <Button size="lg" className="rounded-2xl h-14 px-10 gap-3 font-bold bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">
                                <Download className="h-5 w-5" />
                                Download PDF Report
                            </Button>
                            <Button variant="outline" size="lg" className="rounded-2xl h-14 px-10 gap-3 font-bold border-border/50 bg-background/50 hover:bg-muted active:scale-95 transition-all">
                                <FileJson className="h-5 w-5" />
                                Export Cleaned Data
                            </Button>
                            <Button variant="ghost" size="lg" className="rounded-2xl h-14 px-10 gap-3 font-bold text-muted-foreground hover:text-foreground active:scale-95 transition-all">
                                <Share2 className="h-5 w-5" />
                                Share Report
                            </Button>
                        </div>

                    </motion.div>
                </AnimatePresence>
            )}
        </div>
    );
}
