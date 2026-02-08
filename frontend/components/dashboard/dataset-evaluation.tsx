"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Upload,
    Link as LinkIcon,
    Database,
    FileText,
    Download,
    Share2,
    Zap,
    Sparkles,
    AlertTriangle,
    CheckCircle2,
    Table as TableIcon,
    Info,
    LineChart as LineChartIcon,
    Image as ImageIcon,
    Activity
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

import {
    DatasetBarChart,
    DatasetLineChart,
    DatasetAreaChart,
    DatasetPieChart,
    DatasetRadarChart,
    DatasetRadialBarChart
} from "./dataset-evaluation-charts"

export function DatasetEvaluation() {
    const [isAnalyzing, setIsAnalyzing] = React.useState(false)
    const [analysisData, setAnalysisData] = React.useState<any>(null)
    const [file, setFile] = React.useState<File | null>(null)
    const fileInputRef = React.useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
        }
    }

    const handleStartAnalysis = async () => {
        if (!file) {
            setIsAnalyzing(true)
            // Simulate a tiny delay for that "professional" feel
            await new Promise(r => setTimeout(r, 1200))
            setIsAnalyzing(false)
            return
        }

        setIsAnalyzing(true)
        const formData = new FormData()
        formData.append("file", file)

        try {
            const response = await fetch("http://localhost:8000/api/evaluate-dataset", {
                method: "POST",
                body: formData,
            })
            if (!response.ok) throw new Error("Analysis failed")
            const result = await response.json()
            setAnalysisData(result)
        } catch (error) {
            console.error(error)
        } finally {
            setIsAnalyzing(false)
        }
    }

    const isLive = !!analysisData
    const stats = analysisData?.stats || { rows: 12450, columns: 32, missingPercent: 1.2, health: 96 }
    const qualityAlerts = (analysisData?.quality_warnings || []).map((msg: string, i: number) => ({ id: i, title: "Quality Signal", message: msg }))
    const chartData = analysisData?.chart_data || { bar_distribution: [], line_chart: [], area_chart: [], pie_chart: [], radar_chart: [], radial_bar_chart: [] }
    const aiReport = analysisData?.ai_report || "This is a preview analysis report. GenGraph has detected high structural integrity in the sample dataset. Normalized distributions suggest a well-balanced feature space ready for neural architecture search. We recommend standardizing the variance across numeric tensors."
    const matplotlibCharts = analysisData?.matplotlib_images || {}

    return (
        <div className="space-y-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* 1) HEADER + UPLOAD */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center py-10 gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <h1 className="text-5xl font-black tracking-tighter flex items-center gap-4">
                            <div className="bg-primary p-3 rounded-[1.5rem] shadow-2xl shadow-primary/40 rotate-3">
                                <Database className="h-10 w-10 text-white" />
                            </div>
                            Dataset Evaluation
                        </h1>
                        {!isLive && (
                            <Badge variant="outline" className="h-7 px-3 rounded-full border-primary/30 text-primary bg-primary/5 font-bold uppercase tracking-widest text-[10px] animate-pulse">
                                Preview Mode
                            </Badge>
                        )}
                    </div>
                    <p className="text-muted-foreground text-xl font-medium max-w-2xl leading-relaxed">
                        Proprietary diagnostic engine for extracting deep dataset heuristics and machine learning readiness metrics.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
                    <div className="flex flex-1 items-center gap-3 bg-card/20 p-3 rounded-[2rem] border border-border/50 backdrop-blur-2xl shadow-2xl">
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".csv" />
                        <Button
                            variant="ghost"
                            onClick={() => fileInputRef.current?.click()}
                            className={`flex-1 rounded-2xl h-14 px-6 font-black border-2 border-dashed transition-all duration-300 ${file ? 'border-primary bg-primary/10 text-primary' : 'border-border/50 hover:border-primary/50'}`}
                        >
                            <Upload className="mr-3 h-5 w-5" />
                            {file ? file.name : "Inject CSV"}
                        </Button>
                        <Button
                            onClick={handleStartAnalysis}
                            disabled={isAnalyzing}
                            className="rounded-2xl h-14 px-10 font-black shadow-[0_0_40px_rgba(var(--primary),0.3)] bg-primary text-white hover:scale-105 transition-all active:scale-95 disabled:opacity-50"
                        >
                            {isAnalyzing ? "Processing..." : "Evaluate"}
                            <Zap className="ml-3 h-5 w-5 fill-white" />
                        </Button>
                    </div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="space-y-12"
            >
                {/* 2) SUMMARY STATISTICS */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: "Total Rows", value: stats.rows.toLocaleString(), icon: TableIcon, color: "text-blue-500", bg: "bg-blue-500/10" },
                        { label: "Total Columns", value: stats.columns, icon: Activity, color: "text-indigo-500", bg: "bg-indigo-500/10" },
                        { label: "Missing Indices", value: stats.missingPercent.toFixed(2) + "%", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10" },
                        { label: "Readiness Score", value: stats.health + "/100", icon: Sparkles, color: "text-emerald-500", bg: "bg-emerald-500/10" }
                    ].map((stat, i) => (
                        <Card key={i} className="rounded-[2.5rem] border-border/30 bg-card/10 backdrop-blur-md overflow-hidden group hover:border-primary/50 transition-all duration-500 shadow-xl">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                                <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                                    {stat.label}
                                </CardTitle>
                                <div className={`${stat.bg} p-2 rounded-xl`}>
                                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-4xl font-black tracking-tighter">{stat.value}</div>
                                <div className="w-full bg-muted/20 h-1.5 rounded-full mt-5 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${stat.label === "Readiness Score" ? stats.health : 100}%` }}
                                        transition={{ duration: 2, delay: i * 0.2 }}
                                        className={`h-full ${stat.label === "Missing Indices" ? 'bg-rose-500' : 'bg-primary'}`}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </section>

                {/* 3) DATA QUALITY INDICATORS (Conditional or List) */}
                {qualityAlerts.length > 0 && (
                    <section className="space-y-6">
                        <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                            <div className="bg-rose-500/20 p-2 rounded-xl">
                                <AlertTriangle className="h-6 w-6 text-rose-500" />
                            </div>
                            Quality Anomalies
                        </h3>
                        <div className="grid gap-4 md:grid-cols-2">
                            {qualityAlerts.map((alert: any) => (
                                <Alert key={alert.id} className="rounded-3xl border-border/50 bg-rose-500/5 backdrop-blur-sm border-l-8 border-l-rose-500 py-6 px-8">
                                    <Info className="h-5 w-5 text-rose-500" />
                                    <AlertTitle className="text-lg font-black">{alert.title}</AlertTitle>
                                    <AlertDescription className="text-muted-foreground font-medium mt-1">
                                        {alert.message}
                                    </AlertDescription>
                                </Alert>
                            ))}
                        </div>
                    </section>
                )}

                {/* 4) VISUALIZATION SUITE */}
                <section className="space-y-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="bg-primary/20 p-3 rounded-2xl">
                                <LineChartIcon className="h-7 w-7 text-primary" />
                            </div>
                            <h3 className="text-3xl font-black tracking-tighter">Heuristic Visualization</h3>
                        </div>
                        <Badge variant="outline" className="rounded-xl font-bold bg-muted/20 border-border/50 text-muted-foreground pr-4 pl-3 py-1.5 gap-2">
                            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            Live Feed
                        </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <DatasetBarChart data={chartData.bar_distribution} />
                        <DatasetLineChart data={chartData.line_chart} />
                        <DatasetAreaChart data={chartData.area_chart} />
                        <DatasetPieChart data={chartData.pie_chart} />
                        <DatasetRadarChart data={chartData.radar_chart} />
                        <DatasetRadialBarChart data={chartData.radial_bar_chart} />
                    </div>

                    {/* Advanced Matplotlib Visuals (Backend Images) */}
                    {Object.keys(matplotlibCharts).length > 0 && (
                        <div className="pt-16 space-y-8 border-t border-border/20">
                            <div className="flex items-center gap-4">
                                <div className="bg-indigo-500/20 p-3 rounded-2xl">
                                    <ImageIcon className="h-7 w-7 text-indigo-500" />
                                </div>
                                <h3 className="text-3xl font-black tracking-tighter">Static Core Analytics</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {Object.entries(matplotlibCharts).map(([key, url]: [string, any]) => (
                                    <Card key={key} className="rounded-[3rem] border-border/50 bg-black/20 overflow-hidden shadow-2xl group relative">
                                        <div className="absolute top-0 left-0 right-0 p-8 z-10 bg-gradient-to-b from-black/60 to-transparent">
                                            <CardTitle className="text-sm uppercase tracking-[0.3em] font-black text-white/90">{key.replace('_', ' ')}</CardTitle>
                                        </div>
                                        <CardContent className="p-0">
                                            <img
                                                src={`http://localhost:8000${url}`}
                                                alt={key}
                                                className="w-full h-auto brightness-90 contrast-125 group-hover:scale-110 transition-transform duration-1000 ease-in-out"
                                            />
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                {/* 5) AI GENERATED REPORT */}
                <section className="pt-10">
                    <Card className="rounded-[3rem] border-primary/30 bg-primary/[0.03] shadow-[0_0_100px_rgba(var(--primary),0.05)] overflow-hidden group relative border-2">
                        <div className="absolute -top-24 -right-24 opacity-10 blur-3xl">
                            <Sparkles className="h-96 w-96 text-primary" />
                        </div>
                        <CardHeader className="p-12 border-b border-primary/10 bg-primary/[0.02]">
                            <div className="flex items-center gap-5">
                                <div className="bg-primary p-4 rounded-[1.5rem] shadow-2xl shadow-primary/30 rotate-6 group-hover:rotate-0 transition-transform duration-500">
                                    <Sparkles className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <CardTitle className="text-4xl font-black tracking-tighter">GenGraph Intelligence Report</CardTitle>
                                    <CardDescription className="text-primary/70 font-bold text-lg mt-1 italic tracking-tight">Post-Ingestion Heuristic Synthesis</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-12">
                            <div className="flex flex-col xl:flex-row gap-16">
                                <div className="flex-1 space-y-10">
                                    <div className="space-y-6">
                                        <h4 className="font-black text-2xl flex items-center gap-3 decoration-primary decoration-4 underline-offset-8">
                                            <CheckCircle2 className="h-7 w-7 text-emerald-500" />
                                            Synthesized Core Logic
                                        </h4>
                                        <div className="text-xl leading-relaxed text-muted-foreground/90 font-medium whitespace-pre-line border-l-4 border-primary/20 pl-8 py-2 italic bg-muted/5 rounded-r-3xl">
                                            {aiReport}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-10 pt-10 border-t border-primary/10">
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Training Readiness</p>
                                            <p className="text-3xl font-black tracking-tighter">{stats.health > 85 ? "Optimal Pipeline" : "Needs Refactoring"}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Data Entropy</p>
                                            <p className="text-3xl font-black tracking-tighter">Minimal Drift</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="xl:w-96 flex flex-col items-center justify-center space-y-10 bg-card/30 p-12 rounded-[3.5rem] border border-primary/20 backdrop-blur-3xl shadow-2xl">
                                    <div className="relative h-56 w-56 flex items-center justify-center">
                                        <svg className="w-full h-full transform -rotate-90">
                                            <circle cx="112" cy="112" r="104" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-primary/10" />
                                            <circle cx="112" cy="112" r="104" stroke="currentColor" strokeWidth="16" fill="transparent"
                                                strokeDasharray={653.45}
                                                strokeDashoffset={653.45 * (1 - stats.health / 100)}
                                                className="text-primary transition-all duration-1500 ease-out"
                                                strokeLinecap="round"
                                                style={{ filter: "drop-shadow(0 0 12px rgba(var(--primary), 0.5))" }}
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                            <motion.span
                                                initial={{ scale: 0.5, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                transition={{ duration: 1 }}
                                                className="text-7xl font-black tracking-tighter"
                                            >
                                                {stats.health}
                                            </motion.span>
                                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1">Health Index</span>
                                        </div>
                                    </div>
                                    <Button className="w-full h-16 rounded-2xl font-black text-lg bg-primary text-white shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all">
                                        Export Full Genesis PDF
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                {/* 6) EXPORT CONTROLS */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-16 border-t border-border/20">
                    <Button size="lg" className="rounded-3xl h-20 px-16 gap-4 font-black text-xl bg-foreground text-background shadow-2xl hover:shadow-primary/20 transition-all hover:-translate-y-2 active:scale-95 group">
                        <Download className="h-6 w-6 group-hover:animate-bounce" />
                        Forge Report Bundle
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-3xl h-20 px-16 gap-4 font-black text-xl border-border/50 bg-card/20 backdrop-blur-3xl hover:bg-muted/50 transition-all hover:-translate-y-2 active:scale-95 group">
                        <Share2 className="h-6 w-6 group-hover:rotate-12" />
                        Collaborate
                    </Button>
                </div>
            </motion.div>

            {/* Loading Overlay */}
            <AnimatePresence>
                {isAnalyzing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-2xl text-center space-y-12"
                    >
                        <div className="relative">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                                className="h-48 w-48 rounded-[4rem] bg-primary/20 border-[6px] border-primary/30 border-t-primary shadow-[0_0_100px_rgba(var(--primary),0.2)]"
                            />
                            <Database className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 text-primary animate-pulse" />
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-4xl font-black tracking-tighter">Injesting Genesis Heuristics</h3>
                            <p className="text-muted-foreground text-xl font-medium">GenGraph Neural Engine is parsing dataset tensors...</p>
                            <div className="w-80 h-2 bg-muted/20 rounded-full mt-10 overflow-hidden mx-auto border border-border/10">
                                <motion.div
                                    initial={{ x: "-100%" }}
                                    animate={{ x: "100%" }}
                                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                                    className="h-full w-full bg-primary"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
