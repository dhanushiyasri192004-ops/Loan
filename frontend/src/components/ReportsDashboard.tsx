"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Download,
  RefreshCw,
  Plus,
  Calendar,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  Settings,
  Mail,
  HelpCircle,
  FileSpreadsheet,
  Layers,
  ChevronDown
} from "lucide-react";

interface ReportsDashboardProps {
  setSuccessToast: (msg: string) => void;
}

interface ReportRecord {
  id: string;
  name: string;
  type: string;
  author: string;
  format: "PDF" | "Excel" | "CSV";
  date: string;
  status: "Completed" | "Failed" | "Pending";
}

export default function ReportsDashboard({ setSuccessToast }: ReportsDashboardProps) {
  // Filters
  const [selectedRange, setSelectedRange] = useState("Last 30 Days");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [authorFilter, setAuthorFilter] = useState("All");

  // History State
  const [reports, setReports] = useState<ReportRecord[]>([
    {
      id: "R-101",
      name: "Revenue Report - May 2026",
      type: "Revenue Report",
      author: "Arjun Sharma",
      format: "PDF",
      date: "20 May 2026 10:30 AM",
      status: "Completed"
    },
    {
      id: "R-102",
      name: "Loan Report - May 2026",
      type: "Loan Report",
      author: "Neha Singh",
      format: "Excel",
      date: "20 May 2026 09:15 AM",
      status: "Completed"
    },
    {
      id: "R-103",
      name: "KYC Audit Report",
      type: "KYC Report",
      author: "Vikram Reddy",
      format: "PDF",
      date: "19 May 2026 06:45 PM",
      status: "Completed"
    },
    {
      id: "R-104",
      name: "Lender Performance Report",
      type: "Lender Report",
      author: "Arjun Sharma",
      format: "Excel",
      date: "19 May 2026 04:20 PM",
      status: "Completed"
    },
    {
      id: "R-105",
      name: "Property Verification Report",
      type: "Property Report",
      author: "Priya Nair",
      format: "PDF",
      date: "18 May 2026 11:20 AM",
      status: "Failed"
    }
  ]);

  // Generate Form States
  const [formType, setFormType] = useState("");
  const [formRange, setFormRange] = useState("01 May 2026 - 31 May 2026");
  const [formFormat, setFormFormat] = useState<"PDF" | "Excel" | "CSV">("PDF");
  const [includeSummary, setIncludeSummary] = useState(true);
  const [includeCharts, setIncludeCharts] = useState(true);
  const [deliveryOption, setDeliveryOption] = useState("Download Now");

  // Simulation Progression
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentProgressName, setCurrentProgressName] = useState("");

  // Scheduled Toggles
  const [schedules, setSchedules] = useState([
    { id: "s1", name: "Daily System Logs", desc: "System audit logs and activities", time: "Daily 09:00 AM", active: true },
    { id: "s2", name: "Weekly Loan Summary", desc: "Summary of loans and disbursements", time: "Weekly Every Monday, 10:00 AM", active: true },
    { id: "s3", name: "Monthly Revenue Report", desc: "Revenue and commission summary", time: "Monthly 1st of every month, 11:00 AM", active: true },
    { id: "s4", name: "KYC Exception Report", desc: "KYC failed and manual review logs", time: "Weekly Every Friday, 05:00 PM", active: false }
  ]);

  // Simulated Report Progression
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsGenerating(false);
            // Append compiled report to top of list
            const typeName = formType || "Platform Audit Report";
            const newRecord: ReportRecord = {
              id: `R-${Math.floor(100 + Math.random() * 900)}`,
              name: `${typeName} - May 2026`,
              type: typeName,
              author: "Arjun Sharma",
              format: formFormat,
              date: "29 Jun 2026 10:45 AM",
              status: "Completed"
            };
            setReports((prevReports) => [newRecord, ...prevReports]);
            setSuccessToast(`🎉 Report ${newRecord.name} successfully compiled and generated.`);
            return 0;
          }
          return prev + 5;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isGenerating, formType, formFormat, setSuccessToast]);

  const handleGenerate = () => {
    if (isGenerating) return;
    if (!formType) {
      alert("Please select a report type first.");
      return;
    }
    setCurrentProgressName(`${formType} - May 2026`);
    setProgress(0);
    setIsGenerating(true);
  };

  const handleResetFilters = () => {
    setSelectedRange("Last 30 Days");
    setTypeFilter("All");
    setStatusFilter("All");
    setAuthorFilter("All");
    setSuccessToast("🧹 Filters reset successfully.");
  };

  // Filter history
  const filteredReports = reports.filter((item) => {
    if (typeFilter !== "All" && item.type !== typeFilter) return false;
    if (statusFilter !== "All" && item.status !== statusFilter) return false;
    if (authorFilter !== "All" && item.author !== authorFilter) return false;
    return true;
  });

  return (
    <div className="w-full space-y-6 text-left animate-fade-in">


      {/* Date & Filter Controls Card */}
      <div className="glass-card p-4 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 w-full mb-1">Select Date Range</label>
          {["Today", "Last 7 Days", "Last 30 Days", "This Month", "Custom Range"].map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                selectedRange === range
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10"
                  : "bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {range === "Custom Range" ? "Custom Range 🗓" : range}
            </button>
          ))}
        </div>

        {/* Quick Filter Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end pt-1">
          <div>
            <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1.5">Report Type</label>
            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full text-xs font-medium pl-3 pr-8 py-2 rounded-lg bg-white dark:bg-slate-905 border border-slate-350 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="Loan Report">Loan Report</option>
                <option value="Revenue Report">Revenue Report</option>
                <option value="Borrower Report">Borrower Report</option>
                <option value="Lender Report">Lender Report</option>
                <option value="KYC Report">KYC Report</option>
                <option value="Property Report">Property Report</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-2.5 text-slate-500 pointer-events-none" size={14} />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1.5">Status</label>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full text-xs font-medium pl-3 pr-8 py-2 rounded-lg bg-white dark:bg-slate-905 border border-slate-350 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="Failed">Failed</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-2.5 text-slate-500 pointer-events-none" size={14} />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1.5">Generated By</label>
            <div className="relative">
              <select
                value={authorFilter}
                onChange={(e) => setAuthorFilter(e.target.value)}
                className="w-full text-xs font-medium pl-3 pr-8 py-2 rounded-lg bg-white dark:bg-slate-905 border border-slate-350 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
              >
                <option value="All">All Users</option>
                <option value="Arjun Sharma">Arjun Sharma</option>
                <option value="Neha Singh">Neha Singh</option>
                <option value="Vikram Reddy">Vikram Reddy</option>
                <option value="Priya Nair">Priya Nair</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-2.5 text-slate-500 pointer-events-none" size={14} />
            </div>
          </div>

          <button
            onClick={handleResetFilters}
            className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg border border-slate-350 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-semibold text-xs cursor-pointer"
          >
            <RefreshCw size={12} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* KPI summaries row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Reports Generated", val: "128", trend: "+18.5%", good: true },
          { title: "Reports This Month", val: "34", trend: "+12.3%", good: true },
          { title: "Total Downloads", val: "98", trend: "+22.7%", good: true },
          { title: "Failed Exports", val: "3", trend: "-2.1%", good: true }
        ].map((c, i) => (
          <div key={i} className="glass-card p-4 flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{c.title}</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-mono">{c.val}</span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${c.good ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10" : "text-rose-600 dark:text-rose-400 bg-rose-500/10"}`}>
                {c.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Report Categories Tiles */}
      <div className="space-y-2">
        <h3 className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400">Report Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { name: "Loan Report", desc: "View and export loan related data", type: "Loan Report" },
            { name: "Revenue Report", desc: "View revenue and commission details", type: "Revenue Report" },
            { name: "Borrower Report", desc: "Borrower verification and activity logs", type: "Borrower Report" },
            { name: "Lender Report", desc: "Lender details and performance", type: "Lender Report" },
            { name: "KYC Report", desc: "KYC verification and audit logs", type: "KYC Report" },
            { name: "Property Report", desc: "Property verification and inspection logs", type: "Property Report" },
            { name: "More Reports", desc: "View all available reports", type: "Custom" }
          ].map((cat, i) => (
            <button
              key={i}
              onClick={() => {
                if (cat.type !== "Custom") {
                  setFormType(cat.type);
                  setSuccessToast(`📁 Preset category "${cat.name}" selected.`);
                }
              }}
              className="glass-card p-3 flex flex-col items-center justify-center text-center space-y-1.5 transition-all duration-300 border hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-slate-900 group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <FileText size={16} />
              </div>
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">{cat.name}</span>
              <span className="text-[9px] text-slate-550 dark:text-slate-500 leading-tight block line-clamp-2">{cat.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Two Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Report History Table */}
        <div className="xl:col-span-2 space-y-6">
          <div className="glass-card p-4 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-350 dark:border-slate-800">
              <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800 dark:text-slate-200">Report History</h4>
              <button
                onClick={() => setSuccessToast("🔄 Reports list refreshed.")}
                className="flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <RefreshCw size={10} />
                <span>Refresh</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="border-b border-slate-350 dark:border-slate-800 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-2.5">Report Name</th>
                    <th className="py-2.5">Report Type</th>
                    <th className="py-2.5">Generated By</th>
                    <th className="py-2.5">Format</th>
                    <th className="py-2.5">Generated On</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-350 dark:divide-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {filteredReports.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-500/5 transition-colors">
                      <td className="py-3 text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">{item.name}</td>
                      <td className="py-3">{item.type}</td>
                      <td className="py-3">{item.author}</td>
                      <td className="py-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono ${
                          item.format === "PDF" 
                            ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" 
                            : item.format === "Excel"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        }`}>
                          {item.format}
                        </span>
                      </td>
                      <td className="py-3 text-slate-500 font-mono text-[11px]">{item.date}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === "Completed"
                            ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                            : "text-rose-600 dark:text-rose-400 bg-rose-500/10"
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => setSuccessToast(`📥 Downloading ${item.name} in ${item.format} format...`)}
                          className="p-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white transition-all text-slate-600 dark:text-slate-300 cursor-pointer"
                        >
                          <Download size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredReports.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-slate-500 dark:text-slate-500">
                        No report history match the selected filter parameters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between pt-2 text-[10px] text-slate-500 dark:text-slate-400 font-bold border-t border-slate-350 dark:border-slate-800/80">
              <span>Showing 1 to {filteredReports.length} of {filteredReports.length} entries</span>
              <div className="flex items-center gap-1.5">
                <button className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"><ChevronLeft size={12} /></button>
                <button className="px-2 py-1 rounded bg-indigo-600 text-white">1</button>
                <button className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"><ChevronRight size={12} /></button>
              </div>
            </div>
          </div>

          {/* Scheduled Reports Panel */}
          <div className="glass-card p-4 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-350 dark:border-slate-800">
              <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800 dark:text-slate-200">Scheduled Reports</h4>
              <button
                onClick={() => setSuccessToast("📅 Opened scheduled task creator.")}
                className="flex items-center gap-1 px-2 py-1 rounded bg-indigo-500/10 hover:bg-indigo-600 text-indigo-600 dark:text-indigo-400 hover:text-white transition-all text-[10px] font-bold cursor-pointer"
              >
                <Plus size={10} />
                <span>Create Scheduled Report</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {schedules.map((sch) => (
                <div key={sch.id} className="p-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/10 dark:bg-slate-905/30 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${sch.active ? "bg-emerald-500" : "bg-slate-500"}`} />
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{sch.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 block">{sch.desc}</span>
                    <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-mono font-bold uppercase">{sch.time}</span>
                  </div>
                  
                  {/* Switch */}
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sch.active}
                      onChange={() => {
                        setSchedules((prev) =>
                          prev.map((s) => (s.id === sch.id ? { ...s, active: !s.active } : s))
                        );
                        setSuccessToast(`📅 Scheduled task "${sch.name}" ${sch.active ? "paused" : "activated"}.`);
                      }}
                      className="sr-only peer"
                    />
                    <div className="w-8 h-4 bg-slate-300 dark:bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600" />
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity List */}
          <div className="glass-card p-4 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-350 dark:border-slate-800">Recent Activity</h4>
            <div className="space-y-4">
              {[
                { title: "Revenue report exported", desc: "Arjun Sharma exported Revenue Report - May 2026", date: "20 May 2026, 10:30 AM", type: "success" },
                { title: "KYC report downloaded", desc: "Neha Singh downloaded KYC Audit Report", date: "20 May 2026, 09:20 AM", type: "download" },
                { title: "Loan report generated", desc: "Vikram Reddy generated Loan Report - May 2026", date: "19 May 2026, 06:45 PM", type: "generate" },
                { title: "Property verification report shared", desc: "Priya Nair shared Property Verification Report", date: "18 May 2026, 11:30 AM", type: "share" }
              ].map((act, i) => (
                <div key={i} className="flex gap-3 text-xs items-start">
                  <div className={`mt-0.5 p-1 rounded-full text-white ${
                    act.type === "success" ? "bg-emerald-500" : act.type === "download" ? "bg-blue-500" : act.type === "generate" ? "bg-amber-500" : "bg-purple-500"
                  }`}>
                    {act.type === "success" ? <CheckCircle size={10} /> : <Download size={10} />}
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <span className="font-bold text-slate-800 dark:text-slate-100 block">{act.title}</span>
                    <span className="text-[11px] text-slate-550 dark:text-slate-400 block">{act.desc}</span>
                    <span className="text-[9px] text-slate-500 font-mono text-left">{act.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Generate Report Form & Preview */}
        <div className="space-y-6">
          {/* Generate New Report Form Card */}
          <div className="glass-card p-4 space-y-4 relative">
            <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-350 dark:border-slate-800">Generate New Report</h4>
            
            <div className="space-y-3.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {/* 1. Report Type */}
              <div className="space-y-1.5">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-bold"><span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px]">1</span> Select Report Type</span>
                <div className="relative">
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full pl-3 pr-8 py-2 rounded-lg bg-white dark:bg-slate-905 border border-slate-350 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
                  >
                    <option value="">Select Report Type</option>
                    <option value="Loan Report">Loan Report</option>
                    <option value="Revenue Report">Revenue Report</option>
                    <option value="Borrower Report">Borrower Report</option>
                    <option value="Lender Report">Lender Report</option>
                    <option value="KYC Report">KYC Report</option>
                    <option value="Property Report">Property Report</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-2.5 text-slate-500 pointer-events-none" size={14} />
                </div>
              </div>

              {/* 2. Date Range */}
              <div className="space-y-1.5">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-bold"><span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px]">2</span> Select Date Range</span>
                <div className="relative">
                  <input
                    type="text"
                    value={formRange}
                    onChange={(e) => setFormRange(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 rounded-lg bg-white dark:bg-slate-905 border border-slate-350 dark:border-slate-800 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                  />
                  <Calendar className="absolute left-2.5 top-2.5 text-slate-500 pointer-events-none" size={14} />
                </div>
              </div>

              {/* 3. Format */}
              <div className="space-y-1.5">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-bold"><span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px]">3</span> Choose Format</span>
                <div className="grid grid-cols-3 gap-2">
                  {(["PDF", "Excel", "CSV"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setFormFormat(fmt)}
                      className={`py-2 rounded-lg font-semibold border text-center transition-all cursor-pointer ${
                        formFormat === fmt
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10"
                          : "bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Additional Options */}
              <div className="space-y-1.5">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-bold"><span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px]">4</span> Additional Options</span>
                <div className="space-y-2 pt-0.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeSummary}
                      onChange={(e) => setIncludeSummary(e.target.checked)}
                      className="accent-indigo-500 w-3.5 h-3.5"
                    />
                    <span className="text-slate-700 dark:text-slate-300">Include Summary</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCharts}
                      onChange={(e) => setIncludeCharts(e.target.checked)}
                      className="accent-indigo-500 w-3.5 h-3.5"
                    />
                    <span className="text-slate-700 dark:text-slate-300">Include Charts & Graphs</span>
                  </label>
                </div>
              </div>

              {/* 5. Delivery Option */}
              <div className="space-y-1.5">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-bold"><span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px]">5</span> Delivery Option</span>
                <div className="flex gap-4 pt-0.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryOption === "Download Now"}
                      onChange={() => setDeliveryOption("Download Now")}
                      className="accent-indigo-500 w-3.5 h-3.5"
                    />
                    <span className="text-slate-700 dark:text-slate-300">Download Now</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryOption === "Email Report"}
                      onChange={() => setDeliveryOption("Email Report")}
                      className="accent-indigo-500 w-3.5 h-3.5"
                    />
                    <span className="text-slate-700 dark:text-slate-300">Email Report</span>
                  </label>
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg transition-all shadow-md shadow-indigo-600/15 cursor-pointer mt-4 text-xs disabled:opacity-50"
            >
              Generate Report
            </button>
          </div>

          {/* Export Progress Widget */}
          {isGenerating && (
            <div className="glass-card p-4 space-y-3.5 border-l-4 border-indigo-500 animate-slide-up">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">Export Progress</span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block line-clamp-1">Generating {currentProgressName}</span>
                </div>
                <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">{progress}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-300 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[9px] text-slate-550 dark:text-slate-400 font-mono font-bold">
                <span>Estimated time remaining: 00:00:15</span>
                <button
                  onClick={() => {
                    setIsGenerating(false);
                    setSuccessToast("🚫 Export packaging cancelled.");
                  }}
                  className="text-rose-500 hover:underline cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Report Preview Box */}
          <div className="glass-card p-4 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-350 dark:border-slate-800">Report Preview</h4>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center text-center text-slate-550 dark:text-slate-400 space-y-3 min-h-[180px]">
              <div className="p-3.5 rounded-full bg-slate-100 dark:bg-slate-905 text-slate-450 dark:text-slate-500">
                <FileText size={28} />
              </div>
              <p className="text-xs font-semibold leading-relaxed max-w-[200px]">
                Preview will be available after generating the report
              </p>
              <button
                disabled
                className="btn-secondary text-[10px] px-3.5 py-1.5 opacity-40 cursor-not-allowed"
              >
                Preview Report
              </button>
            </div>
          </div>

          {/* Help & Tips Guide */}
          <div className="glass-card p-4 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-350 dark:border-slate-800 flex items-center gap-1">
              <HelpCircle size={14} className="text-indigo-400" />
              <span>Help & Tips</span>
            </h4>
            <div className="space-y-2 text-[11px] font-semibold text-slate-550 dark:text-slate-400 leading-normal">
              <p>• Reports are generated based on the selected date filter range and content scope checkboxes.</p>
              <p>• Large data packages containing complete operational audit logs may take a few minutes to package.</p>
              <p>• A system notification pop-up alert will appear as soon as compilation packages are archived.</p>
              <button
                onClick={() => setSuccessToast("📚 Documentation loaded.")}
                className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer block pt-1 font-bold"
              >
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
