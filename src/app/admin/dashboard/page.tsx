"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/toast";
import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import GlowBackground from "@/components/GlowBackground";
import {
  Users,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  Check,
  X,
  LogOut,
  BarChart2,
  FileSpreadsheet,
  FileCode,
  FileText,
  Loader2,
} from "lucide-react";

interface ParticipantData {
  _id: string;
  fullName: string;
  department: string;
  semester: string;
  email: string;
  phoneNumber: string;
  tlNumber: string;
  registrationId: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: string;
}

interface StatsData {
  total: number;
  departmentWise: Record<string, number>;
  semesterWise: Record<string, number>;
  statusCounts: {
    Pending: number;
    Approved: number;
    Rejected: number;
  };
}

export default function AdminDashboard() {
  const router = useRouter();
  const { success, error, warning } = useToast();

  // Loading States
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingList, setLoadingList] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  // Data States
  const [stats, setStats] = useState<StatsData | null>(null);
  const [participants, setParticipants] = useState<ParticipantData[]>([]);

  // Filtering / Searching States
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");
  const [selectedSem, setSelectedSem] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Selected Participant for Detail Modal View
  const [selectedParticipant, setSelectedParticipant] = useState<ParticipantData | null>(null);

  const departments = [
    "Computer Science and Engineering (CSE)",
    "Civil Engineering (CE)",
    "Electronics and Communication Engineering (ECE)",
    "Electrical and Electronics Engineering (EEE)",
    "Mechanical Engineering (MEC)",
    "Artificial Intelligence and Data Science (AI)",
  ];

  const semesters = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"];

  // Fetch Stats Data
  const fetchStats = useCallback(async () => {
    try {
      setLoadingStats(true);
      const res = await fetch("/api/admin/stats");
      if (res.status === 401) {
        warning("Session expired. Please login again.", "Session Ended");
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStats(data);
    } catch (err: any) {
      console.error(err);
      error(err.message || "Failed to retrieve statistics.");
    } finally {
      setLoadingStats(false);
    }
  }, [router, warning, error]);

  // Fetch Participants List (applies active query options)
  const fetchParticipants = useCallback(async () => {
    try {
      setLoadingList(true);
      const queryParams = new URLSearchParams();
      if (search) queryParams.set("search", search);
      if (selectedDept && selectedDept !== "all") queryParams.set("department", selectedDept);
      if (selectedSem && selectedSem !== "all") queryParams.set("semester", selectedSem);
      if (selectedStatus && selectedStatus !== "all") queryParams.set("status", selectedStatus);

      const res = await fetch(`/api/admin/participants?${queryParams.toString()}`);
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setParticipants(data);
    } catch (err: any) {
      console.error(err);
      error(err.message || "Failed to retrieve registration entries.");
    } finally {
      setLoadingList(false);
    }
  }, [search, selectedDept, selectedSem, selectedStatus, router, error]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    // Debounce search slightly to optimize API requests
    const timeout = setTimeout(() => {
      fetchParticipants();
    }, 300);
    return () => clearTimeout(timeout);
  }, [fetchParticipants]);

  // Handle participant status update (Approve/Reject)
  const handleUpdateStatus = async (id: string, newStatus: "Approved" | "Rejected") => {
    setActionLoadingId(id);
    try {
      const res = await fetch("/api/admin/participants", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      success(`Registration status set to ${newStatus.toLowerCase()}.`, "Status Synchronized");
      // Update local states immediately
      setParticipants((prev) =>
        prev.map((p) => (p._id === id ? { ...p, status: newStatus } : p))
      );
      fetchStats();
      if (selectedParticipant?._id === id) {
        setSelectedParticipant((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
    } catch (err: any) {
      console.error(err);
      error(err.message || "Failed to update participant registration.");
    } finally {
      setActionLoadingId(null);
    }
  };

  // Handle deleting a participant
  const handleDeleteParticipant = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this participant permanently? This action cannot be undone.")) return;
    setActionLoadingId(id);
    try {
      const res = await fetch(`/api/admin/participants?id=${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      success("Participant entry removed successfully.", "Entry Purged");
      setParticipants((prev) => prev.filter((p) => p._id !== id));
      fetchStats();
      if (selectedParticipant?._id === id) {
        setSelectedParticipant(null);
      }
    } catch (err: any) {
      console.error(err);
      error(err.message || "Deletion request failed.");
    } finally {
      setActionLoadingId(null);
    }
  };

  // Handle Log Out
  const handleLogout = async () => {
    // Delete the token cookie simply by calling endpoint or direct overwrite
    // Override local cookie safely by setting max-age to 0
    document.cookie = "admin_token=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    success("Logged out successfully.", "Session Terminated");
    router.push("/admin/login");
  };

  // EXPORT EXCEL
  const exportExcel = async () => {
    if (participants.length === 0) {
      warning("No participant data to export.", "Export Empty");
      return;
    }
    try {
      const XLSX = await import("xlsx");
      const dataRows = participants.map((p, idx) => ({
        "S.No": idx + 1,
        "Registration ID": p.registrationId,
        "Full Name": p.fullName,
        Department: p.department,
        Semester: p.semester,
        Email: p.email,
        "Phone Number": p.phoneNumber,
        "TL Number": p.tlNumber,
        Status: p.status,
        "Registration Date": new Date(p.createdAt).toLocaleDateString(),
      }));

      const worksheet = XLSX.utils.json_to_sheet(dataRows);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Participants");
      XLSX.writeFile(workbook, `IEEE_Hackathon_Registrations_${Date.now()}.xlsx`);
      success("Spreadsheet export initiated.", "Export Successful");
    } catch (err) {
      console.error(err);
      error("Excel library load failed.");
    }
  };

  // EXPORT CSV
  const exportCSV = () => {
    if (participants.length === 0) {
      warning("No participant data to export.", "Export Empty");
      return;
    }
    try {
      const headers = [
        "Registration ID",
        "Full Name",
        "Department",
        "Semester",
        "Email",
        "Phone Number",
        "TL Number",
        "Status",
        "Registration Date",
      ];
      const rows = participants.map((p) => [
        p.registrationId,
        `"${p.fullName.replace(/"/g, '""')}"`,
        `"${p.department}"`,
        p.semester,
        p.email,
        p.phoneNumber,
        p.tlNumber,
        p.status,
        new Date(p.createdAt).toLocaleDateString(),
      ]);

      const csvContent =
        "data:text/csv;charset=utf-8," +
        [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `IEEE_Hackathon_Registrations_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      success("CSV file downloaded successfully.", "Export Successful");
    } catch (err) {
      console.error(err);
      error("Failed to compile CSV data.");
    }
  };

  // EXPORT PDF
  const exportPDF = async () => {
    if (participants.length === 0) {
      warning("No participant data to export.", "Export Empty");
      return;
    }
    try {
      const { jsPDF } = await import("jspdf");
      const { default: autoTable } = await import("jspdf-autotable");

      const doc = new jsPDF("landscape", "mm", "a4");

      // Set document headers
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text("IEEE Hackathon 2026 - Registrations Summary", 14, 15);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Total Records: ${participants.length} | Export Date: ${new Date().toLocaleString()}`, 14, 21);

      const tableHeaders = [
        ["ID", "Name", "Department", "Sem", "Email", "Phone", "TL Number", "Status", "Date"],
      ];

      const tableData = participants.map((p) => [
        p.registrationId,
        p.fullName,
        p.department.split(" (")[1]?.replace(")", "") || p.department, // Compact display
        p.semester,
        p.email,
        p.phoneNumber,
        p.tlNumber,
        p.status,
        new Date(p.createdAt).toLocaleDateString(),
      ]);

      autoTable(doc, {
        head: tableHeaders,
        body: tableData,
        startY: 26,
        theme: "striped",
        headStyles: { fillColor: [6, 182, 212] }, // Cyan header
        styles: { fontSize: 8 },
      });

      doc.save(`IEEE_Hackathon_Registrations_${Date.now()}.pdf`);
      success("Registrations PDF downloaded.", "Export Successful");
    } catch (err) {
      console.error(err);
      error("PDF export setup error.");
    }
  };

  return (
    <div className="relative min-h-screen pb-12">
      <GlowBackground />

      {/* Admin Nav Bar */}
      <header className="relative z-10 border-b border-white/[0.05] bg-[#0b0b0f]/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded bg-accent-cyan/15 border border-accent-cyan/35 flex items-center justify-center font-black text-accent-cyan text-sm tracking-widest shadow-glow">
              ID
            </div>
            <div>
              <h1 className="font-display font-black text-sm tracking-widest uppercase text-white">
                IEEE HACKATHON
              </h1>
              <p className="text-[10px] text-accent-cyan font-bold tracking-widest uppercase">
                Admin Panel v1.0
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={handleLogout}
              className="px-3.5 py-1.5 flex items-center gap-2 hover:border-red-500/30 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Pane */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 mt-8 space-y-8">
        {/* Analytics Section */}
        <section className="space-y-4">
          <h2 className="text-xs uppercase tracking-[0.25em] text-slate-400 font-extrabold flex items-center gap-2">
            <BarChart2 className="h-4 w-4 text-accent-cyan" /> Registrations Aggregations
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total registrations */}
            <Card className="glass-panel">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan shadow-glow">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Enrolled</p>
                  <p className="text-2xl font-display font-black mt-1 text-white">
                    {loadingStats ? <span className="inline-block animate-pulse h-6 w-12 bg-white/10 rounded" /> : stats?.total}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Pending count */}
            <Card className="glass-panel">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Pending Review</p>
                  <p className="text-2xl font-display font-black mt-1 text-white">
                    {loadingStats ? <span className="inline-block animate-pulse h-6 w-12 bg-white/10 rounded" /> : stats?.statusCounts.Pending}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Approved count */}
            <Card className="glass-panel">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-accent-emerald/10 border border-accent-emerald/30 flex items-center justify-center text-accent-emerald shadow-glow-emerald">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Approved Entries</p>
                  <p className="text-2xl font-display font-black mt-1 text-white">
                    {loadingStats ? <span className="inline-block animate-pulse h-6 w-12 bg-white/10 rounded" /> : stats?.statusCounts.Approved}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Rejected count */}
            <Card className="glass-panel">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.15)]">
                  <XCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rejected Entries</p>
                  <p className="text-2xl font-display font-black mt-1 text-white">
                    {loadingStats ? <span className="inline-block animate-pulse h-6 w-12 bg-white/10 rounded" /> : stats?.statusCounts.Rejected}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Filter and Control Area */}
        <section className="space-y-4">
          <Card className="glass-panel">
            <CardContent className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Searching Bar */}
              <div className="relative flex-grow max-w-md w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search participants by ID, name, TL, email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0c0d14] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-cyan"
                />
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Department filter */}
                <div className="flex items-center gap-1.5 bg-[#0c0d14] border border-white/10 px-2 py-1.5 rounded-lg">
                  <Filter className="h-3 w-3 text-accent-cyan" />
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="bg-transparent border-none text-xs text-slate-300 focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Departments</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept.split(" (")[1]?.replace(")", "") || dept}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Semester filter */}
                <div className="flex items-center gap-1.5 bg-[#0c0d14] border border-white/10 px-2 py-1.5 rounded-lg">
                  <Filter className="h-3 w-3 text-accent-cyan" />
                  <select
                    value={selectedSem}
                    onChange={(e) => setSelectedSem(e.target.value)}
                    className="bg-transparent border-none text-xs text-slate-300 focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Semesters</option>
                    {semesters.map((sem) => (
                      <option key={sem} value={sem}>
                        {sem}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status filter */}
                <div className="flex items-center gap-1.5 bg-[#0c0d14] border border-white/10 px-2 py-1.5 rounded-lg">
                  <Filter className="h-3 w-3 text-accent-cyan" />
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="bg-transparent border-none text-xs text-slate-300 focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Data List and Export options */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase tracking-[0.25em] text-slate-400 font-extrabold">
              Registrations Table
            </h2>

            {/* Export buttons */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest hidden md:inline font-bold">Export:</span>
              <Button
                variant="outline"
                onClick={exportExcel}
                className="px-3 py-1.5 text-xs flex items-center gap-1 hover:border-accent-emerald hover:text-accent-emerald"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> Excel
              </Button>
              <Button
                variant="outline"
                onClick={exportCSV}
                className="px-3 py-1.5 text-xs flex items-center gap-1 hover:border-accent-cyan hover:text-accent-cyan"
              >
                <FileCode className="h-3.5 w-3.5" /> CSV
              </Button>
              <Button
                variant="outline"
                onClick={exportPDF}
                className="px-3 py-1.5 text-xs flex items-center gap-1 hover:border-accent-violet hover:text-accent-violet"
              >
                <FileText className="h-3.5 w-3.5" /> PDF
              </Button>
            </div>
          </div>

          <Card className="glass-panel overflow-hidden">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.05] bg-white/[0.02] text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    <th className="py-4 px-6">ID</th>
                    <th className="py-4 px-6">Full Name</th>
                    <th className="py-4 px-6">Department</th>
                    <th className="py-4 px-6">Semester</th>
                    <th className="py-4 px-6">TL Number</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6">Date</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.03] text-sm">
                  {loadingList ? (
                    // Display skeleton table rows
                    [1, 2, 3, 4, 5].map((idx) => (
                      <tr key={idx} className="animate-pulse">
                        <td className="py-4 px-6"><div className="h-4 w-16 bg-white/5 rounded" /></td>
                        <td className="py-4 px-6"><div className="h-4 w-28 bg-white/5 rounded" /></td>
                        <td className="py-4 px-6"><div className="h-4 w-24 bg-white/5 rounded" /></td>
                        <td className="py-4 px-6"><div className="h-4 w-8 bg-white/5 rounded" /></td>
                        <td className="py-4 px-6"><div className="h-4 w-20 bg-white/5 rounded" /></td>
                        <td className="py-4 px-6"><div className="h-6 w-16 bg-white/5 rounded-full" /></td>
                        <td className="py-4 px-6"><div className="h-4 w-20 bg-white/5 rounded" /></td>
                        <td className="py-4 px-6 text-right"><div className="h-8 w-24 bg-white/5 rounded ml-auto" /></td>
                      </tr>
                    ))
                  ) : participants.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-500 font-medium">
                        No registrations found matching the specified parameters.
                      </td>
                    </tr>
                  ) : (
                    participants.map((p) => (
                      <tr key={p._id} className="hover:bg-white/[0.01] transition-colors">
                        <td className="py-4 px-6 font-mono text-accent-cyan font-semibold tracking-wider">
                          {p.registrationId}
                        </td>
                        <td className="py-4 px-6 font-semibold text-white">
                          {p.fullName}
                        </td>
                        <td className="py-4 px-6 text-xs text-slate-400">
                          {p.department.split(" (")[1]?.replace(")", "") || p.department}
                        </td>
                        <td className="py-4 px-6 font-medium text-slate-300">
                          {p.semester}
                        </td>
                        <td className="py-4 px-6 font-mono text-slate-300">
                          {p.tlNumber}
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${p.status === "Approved"
                              ? "bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/35"
                              : p.status === "Rejected"
                                ? "bg-red-500/10 text-red-400 border border-red-500/35"
                                : "bg-amber-500/10 text-amber-400 border border-amber-500/35"
                              }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-xs text-slate-400">
                          {new Date(p.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* View Action */}
                            <button
                              onClick={() => setSelectedParticipant(p)}
                              title="View Participant Profile"
                              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
                            >
                              <Eye className="h-4 w-4" />
                            </button>

                            {/* Approve Action */}
                            {p.status !== "Approved" && (
                              <button
                                disabled={actionLoadingId === p._id}
                                onClick={() => handleUpdateStatus(p._id, "Approved")}
                                title="Approve Registration"
                                className="p-1.5 rounded bg-accent-emerald/10 hover:bg-accent-emerald/20 text-accent-emerald transition-colors disabled:opacity-50"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                            )}

                            {/* Reject Action */}
                            {p.status !== "Rejected" && (
                              <button
                                disabled={actionLoadingId === p._id}
                                onClick={() => handleUpdateStatus(p._id, "Rejected")}
                                title="Reject Registration"
                                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors disabled:opacity-50"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            )}

                            {/* Delete Action */}
                            <button
                              disabled={actionLoadingId === p._id}
                              onClick={() => handleDeleteParticipant(p._id)}
                              title="Delete Entry"
                              className="p-1.5 rounded bg-red-950/20 hover:bg-red-500/20 text-red-400 transition-colors disabled:opacity-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </section>
      </main>

      {/* Participant Detail Modal Popup */}
      <AnimatePresence>
        {selectedParticipant && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedParticipant(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative z-10 w-full max-w-2xl bg-[#12131a] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-white/[0.05] flex items-center justify-between">
                <div>
                  <h3 className="font-display font-black text-lg text-white uppercase tracking-wider">
                    Registration Information
                  </h3>
                  <p className="text-xs text-accent-cyan font-mono tracking-widest mt-0.5">
                    {selectedParticipant.registrationId}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedParticipant(null)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Scroll Content */}
              <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Text details */}
                  <div className="space-y-4">
                    {[
                      { label: "Full Name", val: selectedParticipant.fullName },
                      { label: "Email Address", val: selectedParticipant.email },
                      { label: "Phone Number", val: selectedParticipant.phoneNumber },
                      { label: "Department", val: selectedParticipant.department },
                      { label: "Semester", val: selectedParticipant.semester },
                      { label: "TL Number", val: selectedParticipant.tlNumber },
                      {
                        label: "Status",
                        val: (
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${selectedParticipant.status === "Approved"
                              ? "bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/35"
                              : selectedParticipant.status === "Rejected"
                                ? "bg-red-500/10 text-red-400 border border-red-500/35"
                                : "bg-amber-500/10 text-amber-400 border border-amber-500/35"
                              }`}
                          >
                            {selectedParticipant.status}
                          </span>
                        ),
                      },
                      {
                        label: "Registration Date",
                        val: new Date(selectedParticipant.createdAt).toLocaleString(),
                      },
                    ].map((row, i) => (
                      <div key={i} className="border-b border-white/[0.03] pb-2">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                          {row.label}
                        </span>
                        <div className="text-sm font-semibold text-white mt-0.5">{row.val}</div>
                      </div>
                    ))}
                  </div>

                  {/* Event Assignment */}
                  <div className="space-y-4">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      Event Assignment
                    </span>
                    <div className="rounded-lg border border-accent-cyan/15 bg-accent-cyan/5 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-accent-cyan">Track</p>
                      <p className="mt-2 text-sm font-semibold text-white">Artificial Intelligence for Social Impact</p>
                      <div className="mt-5 space-y-3 text-sm">
                        <div className="flex items-center justify-between gap-4 border-b border-white/[0.05] pb-3">
                          <span className="text-slate-500">Challenge</span>
                          <span className="text-right font-semibold text-slate-200">AI-Powered Misinformation Analyzer</span>
                        </div>
                        <div className="flex items-center justify-between gap-4 border-b border-white/[0.05] pb-3">
                          <span className="text-slate-500">Date</span>
                          <span className="font-semibold text-amber-300">Stay tuned</span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-slate-500">Venue</span>
                          <span className="font-semibold text-amber-300">To be announced</span>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-lg border border-accent-emerald/15 bg-accent-emerald/5 p-4 text-xs leading-5 text-slate-300">
                      Verify participants using their TL number, department, semester, and contact details.
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Actions Footer */}
              <div className="p-6 border-t border-white/[0.05] bg-white/[0.02] flex flex-wrap items-center justify-end gap-3">
                {/* Approve Button */}
                {selectedParticipant.status !== "Approved" && (
                  <Button
                    variant="emerald"
                    disabled={actionLoadingId === selectedParticipant._id}
                    onClick={() => handleUpdateStatus(selectedParticipant._id, "Approved")}
                    className="px-4 py-2 flex items-center gap-1"
                  >
                    {actionLoadingId === selectedParticipant._id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Check className="h-4 w-4" />
                    )}{" "}
                    Approve
                  </Button>
                )}

                {/* Reject Button */}
                {selectedParticipant.status !== "Rejected" && (
                  <Button
                    variant="danger"
                    disabled={actionLoadingId === selectedParticipant._id}
                    onClick={() => handleUpdateStatus(selectedParticipant._id, "Rejected")}
                    className="px-4 py-2 flex items-center gap-1 hover:bg-red-500/20"
                  >
                    {actionLoadingId === selectedParticipant._id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <X className="h-4 w-4" />
                    )}{" "}
                    Reject
                  </Button>
                )}

                {/* Delete button */}
                <Button
                  variant="outline"
                  disabled={actionLoadingId === selectedParticipant._id}
                  onClick={() => handleDeleteParticipant(selectedParticipant._id)}
                  className="px-4 py-2 flex items-center gap-1 hover:border-red-500/30 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" /> Delete Profile
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}


