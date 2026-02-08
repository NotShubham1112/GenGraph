"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/ui/card"; // assuming a simple card wrapper, adapt to your setup
import {
  Button,
  Input,
} from "@/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/ui/dialog";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, RadialBarChart, RadialBar, PolarRadiusAxis
} from "recharts";
import dynamic from 'next/dynamic';

type ChartData = {
  bar_distribution: { category: string; value: number }[];
  line_chart: { x: number; y: number }[];
  area_chart: { x: number; y: number }[];
  pie_chart: { name: string; value: number }[];
  radar_chart: { subject: string; value: number }[];
  radial_bar_chart: { name: string; value: number }[];
};

type ApiResponse = {
  stats: { rows: number; columns: number; memory_usage_bytes: number };
  quality_warnings: string[];
  chart_data: ChartData;
  matplotlib_images: { [key: string]: string };
  ai_report: string;
};

export default function DatasetEvaluatePage() {
  const [datasetFile, setDatasetFile] = useState<File | null>(null);
  const [datasetUrl, setDatasetUrl] = useState<string>("");
  const [targetColumn, setTargetColumn] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ApiResponse | null>(null);

  const canAnalyze = useMemo(() => !!datasetFile || !!datasetUrl, [datasetFile, datasetUrl]);

  async function analyzeDataset() {
    setError(null);
    setLoading(true);
    try {
      const form = new FormData();
      if (datasetFile) form.append("file", datasetFile);
      if (datasetUrl) form.append("dataset_url", datasetUrl);
      if (targetColumn) form.append("target_column", targetColumn);
      const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL as string) || "http://localhost:8000";
      const res = await fetch(`${backendUrl}/api/evaluate-dataset`, {
        method: "POST",
        body: form,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error((err as any).detail || (err as any).error || res.statusText);
      }
      const json: ApiResponse = await res.json();
      setData(json);
    } catch (e: any) {
      setError(e?.message ?? String(e));
    } finally {
      setLoading(false);
    }
  }

  // Simple PDF export in browser using jsPDF via CDN
  async function downloadPdfReport() {
    if (!data) return;
    const report = data.ai_report || "Dataset Quality Report";
    // Lazy load jsPDF from CDN
    const mod = await import("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    const { jsPDF } = mod;
    const doc = new jsPDF.default();
    doc.setFontSize(16);
    doc.text("GenGraph Dataset Quality Report", 10, 10);
    doc.setFontSize(12);
    const lines = report.split("\n");
    let y = 20;
    for (const line of lines) {
      doc.text(line, 10, y);
      y += 6;
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    }
    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gengraph_report.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function downloadAllCharts() {
    if (!data) return;
    const urls = Object.values(data.matplotlib_images || {});
    for (const u of urls) {
      const a = document.createElement("a");
      a.href = u;
      a.download = u.split("/").pop() || "chart.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-start">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Dataset Upload</label>
          <input type="file" accept=".csv,.xlsx,.xls" onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            setDatasetFile(f);
          }} className="block w-full" />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Dataset URL</label>
          <input
            type="url"
            value={datasetUrl}
            onChange={(e) => setDatasetUrl(e.target.value)}
            placeholder="https://.../dataset.csv"
            className="block w-full border rounded p-2"
          />
        </div>
        <div className="w-full md:w-auto flex items-end">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            onClick={analyzeDataset}
            disabled={!canAnalyze || loading}
          >
            {loading ? "Analyzing..." : "Analyze Dataset"}
          </button>
        </div>
      </div>

      {error && <div className="text-red-600">Error: {error}</div>}

      {data && (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {/* Summary Cards */}
          <div className="col-span-1 card p-4">
            <div className="text-sm text-gray-600">Rows</div>
            <div className="text-xl font-semibold">{data.stats?.rows ?? 0}</div>
          </div>
          <div className="col-span-1 card p-4">
            <div className="text-sm text-gray-600">Columns</div>
            <div className="text-xl font-semibold">{data.stats?.columns ?? 0}</div>
          </div>
          <div className="col-span-1 card p-4">
            <div className="text-sm text-gray-600">Memory</div>
            <div className="text-xl font-semibold">{(data.stats?.memory_usage_bytes ?? 0).toLocaleString()} bytes</div>
          </div>
          <div className="col-span-3 card p-4">
            <div className="text-sm text-gray-600">AI Report</div>
            <div className="text-sm mt-2" style={{ whiteSpace: "pre-wrap" }}>{data.ai_report}</div>
          </div>
        </div>
      )}

      {data?.quality_warnings?.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold">Quality Alerts</h3>
          <ul className="list-disc pl-6">
            {data.quality_warnings.map((w, idx) => (
              <li key={idx}>{w}</li>
            ))}
          </ul>
        </section>
      )}

      {data?.chart_data && (
        <section>
          <h3 className="text-lg font-semibold">Visualization Grid</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Bar distribution */}
            <ChartCard title="Bar Distribution">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={data.chart_data.bar_distribution} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#4e79a7" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Line Chart */}
            <ChartCard title="Numeric Trend (Line)">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={data.chart_data.line_chart} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="y" stroke="#e4572e" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Area Chart */}
            <ChartCard title="Area Chart">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={data.chart_data.area_chart} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="y" stroke="#2e8b57" fill="#2e8b57" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Pie Chart data */}
            <ChartCard title="Pie Chart (Target or Category)">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={data.chart_data.pie_chart} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8" label />
                  {data.chart_data.pie_chart?.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={idx % 6 === 0 ? '#8884d8' : '#82ca9d'} />
                  ))}
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Radar Chart data */}
            <ChartCard title="Radar Chart (Numeric Features)">
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={data.chart_data.radar_chart} outerRadius={90} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                  <PolarGrid polarRadius={60} />
                  <PolarAngleAxis dataKey="subject" />
                  <Radar dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Radial Bar Chart data */}
            <ChartCard title="Top Numeric Features (Radial Bars)">
              <ResponsiveContainer width="100%" height={260}>
                <RadialBarChart outerRadius={90} innerRadius={20} data={data.chart_data.radial_bar_chart} startAngle={90} endAngle={-270}>
                  <RadialBar dataKey="value" fill="#00c49f" />
                  <PolarGrid polarRadius={40} />
                </RadialBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </section>
      )}

      {data?.ai_report && (
        <section>
          <h3 className="text-lg font-semibold">Export</h3>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={downloadPdfReport}>Download PDF Report</button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={downloadAllCharts}>Download Charts</button>
          </div>
        </section>
      )}
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white shadow rounded p-2">
      <div className="px-2 py-1 text-sm font-semibold text-gray-700">{title}</div>
      <div className="p-2">{children}</div>
    </div>
  );
}
