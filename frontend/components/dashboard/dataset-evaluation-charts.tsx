"use client"

import * as React from "react"
import {
    Bar,
    BarChart,
    Line,
    LineChart,
    Area,
    AreaChart,
    Pie,
    PieChart,
    Radar,
    RadarChart,
    RadialBar,
    RadialBarChart,
    PolarAngleAxis,
    PolarGrid,
    XAxis,
    YAxis,
    CartesianGrid,
    Cell,
    Label,
    ResponsiveContainer,
} from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

// --- Bar Chart ---
const barConfig = {
    value: {
        label: "Frequency",
        color: "hsl(var(--chart-1))",
    },
} satisfies ChartConfig

export function DatasetBarChart({ data = [], title = "Categorical Distribution" }: { data: any[], title?: string }) {
    const chartData = data.length > 0 ? data : [
        { category: "A", value: 400 },
        { category: "B", value: 300 },
        { category: "C", value: 500 },
        { category: "D", value: 200 },
    ]

    return (
        <Card className="rounded-[2.5rem] border-border/50 bg-card/10 backdrop-blur-xl shadow-2xl transition-all hover:scale-[1.02] duration-500 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-xl font-black tracking-tight">{title}</CardTitle>
                <CardDescription className="font-medium opacity-70">Categorical density breakdown</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <ChartContainer config={barConfig} className="h-[280px] w-full aspect-auto">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={1} />
                                <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.6} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.05} />
                        <XAxis
                            dataKey="category"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={12}
                            fontSize={11}
                            fontWeight={600}
                            className="fill-muted-foreground"
                        />
                        <ChartTooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} content={<ChartTooltipContent className="bg-background/90 backdrop-blur-md border-border/50" />} />
                        <Bar
                            dataKey="value"
                            fill="url(#barGradient)"
                            radius={[8, 8, 2, 2]}
                            barSize={32}
                            animationDuration={2000}
                            animationEasing="ease-out"
                        />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

// --- Line Chart ---
const lineConfig = {
    y: {
        label: "Intensity",
        color: "hsl(var(--chart-2))",
    },
} satisfies ChartConfig

export function DatasetLineChart({ data = [], title = "Sequential Trend" }: { data: any[], title?: string }) {
    const chartData = data.length > 0 ? data : Array.from({ length: 15 }, (_, i) => ({ x: i, y: 10 + Math.random() * 40 }))

    return (
        <Card className="rounded-[2.5rem] border-border/50 bg-card/10 backdrop-blur-xl shadow-2xl transition-all hover:scale-[1.02] duration-500 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-xl font-black tracking-tight">{title}</CardTitle>
                <CardDescription className="font-medium opacity-70">Value evolution sequence</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <ChartContainer config={lineConfig} className="h-[280px] w-full aspect-auto">
                    <LineChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
                        <CartesianGrid vertical={false} strokeDasharray="4 4" opacity={0.05} />
                        <XAxis dataKey="x" hide />
                        <YAxis hide domain={['auto', 'auto']} />
                        <ChartTooltip content={<ChartTooltipContent className="bg-background/90 backdrop-blur-md border-border/50" />} />
                        <Line
                            type="monotone"
                            dataKey="y"
                            stroke="var(--chart-2)"
                            strokeWidth={4}
                            dot={false}
                            activeDot={{ r: 6, strokeWidth: 0, fill: "var(--chart-2)" }}
                            animationDuration={2500}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

// --- Area Chart ---
const areaConfig = {
    y: {
        label: "Accumulation",
        color: "hsl(var(--chart-3))",
    },
} satisfies ChartConfig

export function DatasetAreaChart({ data = [], title = "Distribution Density" }: { data: any[], title?: string }) {
    const chartData = data.length > 0 ? data : Array.from({ length: 20 }, (_, i) => ({ x: i, y: Math.sin(i / 3) * 20 + 30 }))

    return (
        <Card className="rounded-[2.5rem] border-border/50 bg-card/10 backdrop-blur-xl shadow-2xl transition-all hover:scale-[1.02] duration-500 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-xl font-black tracking-tight">{title}</CardTitle>
                <CardDescription className="font-medium opacity-70">Probabilistic mass distribution</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <ChartContainer config={areaConfig} className="h-[280px] w-full aspect-auto">
                    <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.4} />
                                <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.05} />
                        <XAxis dataKey="x" hide />
                        <ChartTooltip content={<ChartTooltipContent className="bg-background/90 backdrop-blur-md border-border/50" />} />
                        <Area
                            type="basis"
                            dataKey="y"
                            stroke="var(--chart-3)"
                            fill="url(#areaGradient)"
                            strokeWidth={3}
                            animationDuration={3000}
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

// --- Pie Chart ---
const pieConfig = {
    value: { label: "Mass" },
} satisfies ChartConfig

export function DatasetPieChart({ data = [], title = "Component Analysis" }: { data: any[], title?: string }) {
    const chartData = data.length > 0 ? data : [
        { name: "Segment A", value: 35 },
        { name: "Segment B", value: 25 },
        { name: "Segment C", value: 20 },
        { name: "Segment D", value: 20 },
    ]

    const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)'];

    return (
        <Card className="rounded-[2.5rem] border-border/50 bg-card/10 backdrop-blur-xl shadow-2xl transition-all hover:scale-[1.02] duration-500 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-xl font-black tracking-tight">{title}</CardTitle>
                <CardDescription className="font-medium opacity-70">Structural component mix</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <ChartContainer config={pieConfig} className="mx-auto aspect-square h-[280px]">
                    <PieChart>
                        <ChartTooltip cursor={false} content={<ChartTooltipContent className="bg-background/90 backdrop-blur-md border-border/50" />} />
                        <Pie
                            data={chartData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={70}
                            outerRadius={100}
                            paddingAngle={8}
                            stroke="none"
                            animationBegin={500}
                            animationDuration={2000}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                            <Label
                                content={({ viewBox }) => {
                                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                        return (
                                            <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                                                <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-4xl font-black">
                                                    {chartData.length}
                                                </tspan>
                                                <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 24} className="fill-muted-foreground text-xs font-bold uppercase tracking-widest">
                                                    Nodes
                                                </tspan>
                                            </text>
                                        )
                                    }
                                }}
                            />
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

// --- Radar Chart ---
const radarConfig = {
    value: {
        label: "Score",
        color: "hsl(var(--chart-4))",
    },
} satisfies ChartConfig

export function DatasetRadarChart({ data = [], title = "Quality Signature" }: { data: any[], title?: string }) {
    const chartData = data.length > 0 ? data : [
        { subject: 'Health', value: 80 },
        { subject: 'Growth', value: 90 },
        { subject: 'Stable', value: 70 },
        { subject: 'Vibe', value: 85 },
        { subject: 'Flow', value: 75 },
    ]

    return (
        <Card className="rounded-[2.5rem] border-border/50 bg-card/10 backdrop-blur-xl shadow-2xl transition-all hover:scale-[1.02] duration-500 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-xl font-black tracking-tight">{title}</CardTitle>
                <CardDescription className="font-medium opacity-70">Holistic performance radar</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <ChartContainer config={radarConfig} className="h-[280px] w-full aspect-auto">
                    <RadarChart data={chartData} margin={{ top: 20, right: 30, left: 30, bottom: 20 }}>
                        <PolarGrid className="stroke-muted-foreground/10" />
                        <PolarAngleAxis
                            dataKey="subject"
                            fontSize={10}
                            fontWeight={700}
                            className="fill-muted-foreground uppercase tracking-wider"
                        />
                        <Radar
                            dataKey="value"
                            stroke="var(--chart-4)"
                            fill="var(--chart-4)"
                            fillOpacity={0.4}
                            strokeWidth={3}
                            animationDuration={2500}
                        />
                        <ChartTooltip content={<ChartTooltipContent className="bg-background/90 backdrop-blur-md border-border/50" />} />
                    </RadarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

// --- Radial Bar Chart ---
const radialConfig = {
    value: {
        label: "Index",
    },
} satisfies ChartConfig

export function DatasetRadialBarChart({ data = [], title = "Fill Capacity" }: { data: any[], title?: string }) {
    const chartData = data.length > 0 ? data : [
        { name: 'Core', value: 100, fill: 'var(--chart-1)' },
        { name: 'Ext', value: 80, fill: 'var(--chart-2)' },
        { name: 'Aux', value: 60, fill: 'var(--chart-3)' },
    ]

    return (
        <Card className="rounded-[2.5rem] border-border/50 bg-card/10 backdrop-blur-xl shadow-2xl transition-all hover:scale-[1.02] duration-500 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-xl font-black tracking-tight">{title}</CardTitle>
                <CardDescription className="font-medium opacity-70">Relative data saturation</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <ChartContainer config={radialConfig} className="h-[280px] w-full aspect-auto">
                    <RadialBarChart
                        data={chartData}
                        innerRadius="30%"
                        outerRadius="100%"
                        barSize={12}
                        startAngle={180}
                        endAngle={0}
                    >
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel nameKey="name" className="bg-background/90 backdrop-blur-md border-border/50" />}
                        />
                        <RadialBar
                            dataKey="value"
                            background={{ fill: 'rgba(255,255,255,0.03)' }}
                            cornerRadius={12}
                            animationDuration={3000}
                        />
                    </RadialBarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
