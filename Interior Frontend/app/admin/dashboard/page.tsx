"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Users,
  BarChart3,
  Plus,
  LogOut,
  FolderPlus,
  Image as ImageIcon,
  Rss,
  Lock,
  Inbox,
  Trash2,
  Phone,
  MapPin,
  Mail,
  MessageSquare,
  Filter
} from "lucide-react";
import { projectsData, blogPostsData } from "@/data/mockData";
import { getCurrentUser } from "@/app/services/admin/authService";
import { getAllEnquiries, updateEnquiryStatus, deleteEnquiry } from "@/app/services/admin/enquiryService";
import { getAllLeads, updateLeadStatus, deleteLead } from "@/app/services/admin/leadService";
import { createProject } from "@/app/services/admin/projectService";
import API from "@/lib/api";
import { toast } from "sonner";

interface MockLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  message: string;
  status: "Pending" | "Reviewed" | "Approved";
  date: string;
}

interface DBLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  designType: string;
  configuration: string;
  scope: string;
  budget: string;
  possessionMonth: string;
  possessionYear: string;
  status: "Pending" | "Reviewed" | "Approved";
  date: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [leads, setLeads] = useState<MockLead[]>([]); // These are contact enquiries
  const [dbLeads, setDbLeads] = useState<DBLead[]>([]); // These are quotation leads
  const [activeTab, setActiveTab] = useState<"overview" | "projects" | "enquiries" | "leads">("overview");
  const [enquiryFilter, setEnquiryFilter] = useState<"All" | "Pending" | "Reviewed" | "Approved">("All");
  const [leadFilter, setLeadFilter] = useState<"All" | "Pending" | "Reviewed" | "Approved">("All");

  const [newProject, setNewProject] = useState({
    title: "",
    category: "Office Spaces",
    sqft: "",
    location: "",
    timeline: "",
    materials: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("elarc_token");
      if (!token) {
        router.push("/admin/login");
        return;
      }
      try {
        const user = await getCurrentUser();
        if (user.role !== "admin") {
          localStorage.removeItem("elarc_token");
          localStorage.removeItem("elarc_user");
          router.push("/admin/login");
        } else {
          setAuthorized(true);
        }
      } catch (err) {
        localStorage.removeItem("elarc_token");
        localStorage.removeItem("elarc_user");
        router.push("/admin/login");
      }
    };

    checkAuth();
  }, [router]);

  useEffect(() => {
    if (authorized) {
      const fetchLeads = async () => {
        try {
          const data = await getAllEnquiries();
          const mappedLeads = data.map((item: any) => ({
            id: item.id.toString(),
            name: item.name,
            email: item.email,
            phone: item.phone,
            type: item.project_type,
            message: item.message,
            status: item.status,
            date: new Date(item.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
          }));
          setLeads(mappedLeads);
        } catch (err: any) {
          toast.error("Failed to load enquiries", {
            description: err.message || "Please check your connection and try again.",
          });
        }
      };

      const fetchDbLeads = async () => {
        try {
          const data = await getAllLeads();
          const mappedLeads = data.map((item: any) => ({
            id: item.id.toString(),
            name: item.name,
            email: item.email,
            phone: item.phone,
            city: item.city,
            designType: item.design_type,
            configuration: item.configuration,
            scope: item.scope,
            budget: item.budget,
            possessionMonth: item.possession_month,
            possessionYear: item.possession_year,
            status: item.status,
            date: new Date(item.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
          }));
          setDbLeads(mappedLeads);
        } catch (err: any) {
          toast.error("Failed to load leads", {
            description: err.message || "Please check your connection and try again.",
          });
        }
      };

      fetchLeads();
      fetchDbLeads();
    }
  }, [authorized]);

  const handleLogout = () => {
    localStorage.removeItem("elarc_token");
    router.push("/admin/login");
  };

  const handleStatusChange = async (id: string, newStatus: "Pending" | "Reviewed" | "Approved") => {
    try {
      await updateEnquiryStatus(id, newStatus);
      setLeads(leads.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead));
      toast.success(`Status updated to ${newStatus}`);
    } catch (err: any) {
      toast.error("Failed to update status", {
        description: err.message || "Please try again.",
      });
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this enquiry?")) return;
    try {
      await deleteEnquiry(id);
      setLeads(leads.filter(lead => lead.id !== id));
      toast.success("Enquiry deleted successfully");
    } catch (err: any) {
      toast.error("Failed to delete enquiry", {
        description: err.message || "Please try again.",
      });
    }
  };

  const handleLeadStatusChange = async (id: string, newStatus: "Pending" | "Reviewed" | "Approved") => {
    try {
      await updateLeadStatus(id, newStatus);
      setDbLeads(dbLeads.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead));
      toast.success(`Lead status updated to ${newStatus}`);
    } catch (err: any) {
      toast.error("Failed to update lead status", {
        description: err.message || "Please try again.",
      });
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this lead?")) return;
    try {
      await deleteLead(id);
      setDbLeads(dbLeads.filter(lead => lead.id !== id));
      toast.success("Lead deleted successfully");
    } catch (err: any) {
      toast.error("Failed to delete lead", {
        description: err.message || "Please try again.",
      });
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview) {
      toast.error("Please select an image for the project.");
      return;
    }

    setIsUploading(true);
    try {
      // 1. Upload the image to backend static uploads
      const uploadRes: any = await API.post("/upload", { image: imagePreview });
      const imageUrl = uploadRes.imageUrl;

      // 2. Submit project details to backend database
      await createProject({
        title: newProject.title,
        location: newProject.location,
        sqft: parseInt(newProject.sqft),
        timeline: newProject.timeline,
        category: newProject.category,
        imageUrl: imageUrl,
        materials: newProject.materials,
        description: newProject.description,
      });

      toast.success("Project published successfully", {
        description: `"${newProject.title}" has been added to the portfolio.`,
      });
      setNewProject({ title: "", category: "Office Spaces", sqft: "", location: "", timeline: "", materials: "", description: "" });
      setImageFile(null);
      setImagePreview(null);
    } catch (err: any) {
      toast.error("Failed to publish project", {
        description: err.message || "Please try again.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  if (!authorized) {
    return (
      <div className="bg-warm min-h-screen text-charcoal flex items-center justify-center space-x-3">
        <Lock className="w-5 h-5 text-gold animate-bounce" />
        <span className="text-xs uppercase tracking-widest font-semibold text-charcoal/60">Authorizing Session...</span>
      </div>
    );
  }

  return (
    <div className="bg-warm min-h-screen text-charcoal font-sans flex flex-col lg:flex-row">

      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-sand/40 flex flex-col justify-between p-6 shadow-sm">
        <div>
          {/* Brand */}
          <div className="flex items-center space-x-2 pb-6 border-b border-sand/40 mb-8">
            <span className="font-serif text-2xl tracking-widest font-semibold text-charcoal">ELARC</span>
            <span className="text-[8px] uppercase tracking-[0.25em] text-gold mt-1">Admin</span>
          </div>

          <nav className="space-y-1 text-xs uppercase tracking-widest font-semibold text-stone">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full text-left py-3 px-4 rounded-sm transition-all flex items-center space-x-3 ${activeTab === "overview"
                ? "bg-gold/10 text-gold border-l-2 border-gold"
                : "hover:bg-sand/30 hover:text-charcoal text-stone"
                }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Overview Metrics</span>
            </button>

            <button
              onClick={() => setActiveTab("projects")}
              className={`w-full text-left py-3 px-4 rounded-sm transition-all flex items-center space-x-3 ${activeTab === "projects"
                ? "bg-gold/10 text-gold border-l-2 border-gold"
                : "hover:bg-sand/30 hover:text-charcoal text-stone"
                }`}
            >
              <FolderPlus className="w-4 h-4" />
              <span>Upload Projects</span>
            </button>


            <button
              onClick={() => setActiveTab("enquiries")}
              className={`w-full text-left py-3 px-4 rounded-sm transition-all flex items-center space-x-3 ${activeTab === "enquiries"
                ? "bg-gold/10 text-gold border-l-2 border-gold"
                : "hover:bg-sand/30 hover:text-charcoal text-stone"
                }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Enquiries
                {leads.filter(l => l.status === "Pending").length > 0 && (
                  <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold text-charcoal text-[9px] font-bold">
                    {leads.filter(l => l.status === "Pending").length}
                  </span>
                )}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("leads")}
              className={`w-full text-left py-3 px-4 rounded-sm transition-all flex items-center space-x-3 ${activeTab === "leads"
                ? "bg-gold/10 text-gold border-l-2 border-gold"
                : "hover:bg-sand/30 hover:text-charcoal text-stone"
                }`}
            >
              <Users className="w-4 h-4" />
              <span>Leads
                {dbLeads.filter(l => l.status === "Pending").length > 0 && (
                  <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold text-charcoal text-[9px] font-bold">
                    {dbLeads.filter(l => l.status === "Pending").length}
                  </span>
                )}
              </span>
            </button>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 py-3 px-4 border border-sand/60 hover:border-charcoal/30 hover:bg-sand/20 text-stone hover:text-charcoal rounded-sm text-xs uppercase tracking-wider font-semibold transition-all flex items-center justify-center space-x-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Session</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 bg-warm">

        {/* Top Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center pb-8 border-b border-sand/40 mb-10 gap-4">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-charcoal font-semibold tracking-tight">
              Control Environment
            </h1>
            <p className="text-xs text-stone mt-1 tracking-wider">Status audit of active content matrices &amp; leads.</p>
          </div>
          <div className="flex items-center space-x-3 text-xs uppercase tracking-wider font-semibold text-stone bg-white px-4 py-2.5 border border-sand/40 rounded-sm shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Connection Secure (JWT)</span>
          </div>
        </header>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-10">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: "Monthly Visitors", value: "14,820", icon: Users, desc: "+12.4% vs last month" },
                { title: "Contact Enquiries", value: leads.length.toString(), icon: Rss, desc: "Pending: " + leads.filter(l => l.status === "Pending").length },
                { title: "Project Leads", value: dbLeads.length.toString(), icon: Users, desc: "Pending: " + dbLeads.filter(l => l.status === "Pending").length },
                { title: "Active Case Studies", value: projectsData.length.toString(), icon: Building2, desc: "Featured: " + projectsData.filter(p => p.featured).length }
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-white border border-sand/40 p-6 rounded-sm shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-wider text-stone font-semibold">{stat.title}</span>
                      <div className="w-8 h-8 bg-gold/8 rounded-sm flex items-center justify-center">
                        <Icon className="w-4 h-4 text-gold" />
                      </div>
                    </div>
                    <div className="font-serif text-3xl font-bold text-charcoal">{stat.value}</div>
                    <span className="text-[10px] text-stone mt-2 block font-light tracking-wide">{stat.desc}</span>
                  </div>
                );
              })}
            </div>

            {/* Recent Leads Table */}
            <div className="bg-white border border-sand/40 rounded-sm shadow-sm p-6">
              <h2 className="font-serif text-xl font-semibold text-charcoal mb-6">Recent Spatial Leads</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-sand/40 text-[10px] uppercase tracking-wider text-stone font-semibold">
                      <th className="pb-3 pr-4">Client Details</th>
                      <th className="pb-3 pr-4">Typology / Configuration</th>
                      <th className="pb-3 pr-4">Budget / Timeline</th>
                      <th className="pb-3 pr-4">Date Submitted</th>
                      <th className="pb-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand/25">
                    {dbLeads.slice(0, 5).map((lead) => (
                      <tr key={lead.id} className="hover:bg-warm/70 transition-colors">
                        <td className="py-4 pr-4">
                          <span className="font-semibold text-charcoal block">{lead.name}</span>
                          <span className="text-stone text-[10px] mt-0.5 block">{lead.email} | {lead.phone}</span>
                          <span className="text-stone text-[10px] block font-medium">City: {lead.city}</span>
                        </td>
                        <td className="py-4 pr-4 text-stone text-xs">
                          <span className="font-semibold text-charcoal block uppercase tracking-wider text-[10px]">{lead.designType}</span>
                          <span className="text-[10px] block mt-0.5">Config: {lead.configuration}</span>
                        </td>
                        <td className="py-4 pr-4 text-stone text-xs">
                          <span className="text-gold font-bold block">{lead.budget}</span>
                          <span className="text-[10px] block mt-0.5">Possession: {lead.possessionMonth} {lead.possessionYear}</span>
                        </td>
                        <td className="py-4 pr-4 text-stone text-xs">{lead.date}</td>
                        <td className="py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-semibold inline-block ${lead.status === "Approved"
                            ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                            : lead.status === "Reviewed"
                              ? "bg-amber-50 border border-amber-200 text-amber-700"
                              : "bg-rose-50 border border-rose-200 text-rose-700"
                            }`}>
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {dbLeads.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-stone font-light">No spatial leads registered yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="bg-white border border-sand/40 rounded-sm shadow-sm p-6 md:p-8">
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6 flex items-center space-x-2">
              <FolderPlus className="w-6 h-6 text-gold" />
              <span>Publish Featured Creation</span>
            </h2>

            <form onSubmit={handleProjectSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Project Title</label>
                  <input
                    type="text"
                    required
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    placeholder="e.g. Skyline Executive Suites"
                    className="w-full bg-warm border border-sand/50 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors rounded-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Location</label>
                  <input
                    type="text"
                    required
                    value={newProject.location}
                    onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                    placeholder="e.g. Bandra West, Mumbai"
                    className="w-full bg-warm border border-sand/50 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Scale (Sqft)</label>
                  <input
                    type="number"
                    required
                    value={newProject.sqft}
                    onChange={(e) => setNewProject({ ...newProject, sqft: e.target.value })}
                    placeholder="18000"
                    className="w-full bg-warm border border-sand/50 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors rounded-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Timeline</label>
                  <input
                    type="text"
                    required
                    value={newProject.timeline}
                    onChange={(e) => setNewProject({ ...newProject, timeline: e.target.value })}
                    placeholder="6 Months"
                    className="w-full bg-warm border border-sand/50 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors rounded-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Category</label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full bg-warm border border-sand/50 focus:border-gold py-3 px-4 text-sm text-charcoal focus:outline-none transition-colors rounded-sm"
                  >
                    <option value="Office Spaces">Office Spaces</option>
                    <option value="Luxury Homes">Luxury Homes</option>
                    <option value="Commercial">Commercial Experience</option>
                    <option value="Corporate Interiors">Corporate Interiors</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Main Panoramic Display</label>
                <input
                  type="file"
                  id="project-image-input"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <div
                  onClick={() => document.getElementById("project-image-input")?.click()}
                  className="border border-dashed border-sand/60 hover:border-gold transition-colors py-8 flex flex-col items-center justify-center space-y-2 rounded-sm cursor-pointer bg-warm/50 overflow-hidden relative min-h-[150px]"
                >
                  {imagePreview ? (
                    <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/5 group">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs uppercase tracking-wider font-semibold">Change Image</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-10 h-10 bg-gold/8 rounded-full flex items-center justify-center">
                        <ImageIcon className="w-5 h-5 text-gold" />
                      </div>
                      <span className="text-xs text-stone font-light">Click to select an image from your device</span>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Materials Profile (Comma Separated)</label>
                <input
                  type="text"
                  required
                  value={newProject.materials}
                  onChange={(e) => setNewProject({ ...newProject, materials: e.target.value })}
                  placeholder="Italian Slate, White Oak Slatting, Bronze Fittings"
                  className="w-full bg-warm border border-sand/50 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors rounded-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Case Study Blueprint Copy</label>
                <textarea
                  rows={4}
                  required
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  placeholder="Outline architectural layout decisions, biophilic configurations..."
                  className="w-full bg-warm border border-sand/50 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors resize-none rounded-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="w-full group flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold py-4 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <span>Publishing Project...</span>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Publish Creation</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}


        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="space-y-6">
            {/* Header + Filter */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center space-x-3">
                <Inbox className="w-6 h-6 text-gold" />
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal">Contact Enquiries</h2>
                  <p className="text-[10px] uppercase tracking-wider text-stone mt-0.5">{leads.length} total enquiries received</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-3.5 h-3.5 text-stone" />
                <span className="text-[10px] uppercase tracking-wider text-stone font-semibold mr-1">Filter:</span>
                {(["All", "Pending", "Reviewed", "Approved"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setEnquiryFilter(f)}
                    className={`px-3 py-1.5 text-[9px] uppercase tracking-wider font-bold rounded border transition-all ${enquiryFilter === f
                      ? f === "Approved" ? "bg-emerald-600 text-white border-emerald-600"
                        : f === "Reviewed" ? "bg-amber-500 text-white border-amber-500"
                          : f === "Pending" ? "bg-rose-500 text-white border-rose-500"
                            : "bg-charcoal text-warm border-charcoal"
                      : "bg-white text-stone border-sand/40 hover:border-charcoal/30"
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Pending", count: leads.filter(l => l.status === "Pending").length, color: "bg-rose-50 border-rose-200 text-rose-700" },
                { label: "Reviewed", count: leads.filter(l => l.status === "Reviewed").length, color: "bg-amber-50 border-amber-200 text-amber-700" },
                { label: "Approved", count: leads.filter(l => l.status === "Approved").length, color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
              ].map((stat) => (
                <div key={stat.label} className={`border rounded-sm p-4 text-center ${stat.color}`}>
                  <div className="font-serif text-3xl font-bold">{stat.count}</div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Enquiry Cards */}
            {leads
              .filter(lead => enquiryFilter === "All" || lead.status === enquiryFilter)
              .length === 0 ? (
              <div className="bg-white border border-sand/40 rounded-sm p-16 flex flex-col items-center justify-center space-y-3">
                <Inbox className="w-10 h-10 text-sand" />
                <p className="text-sm text-stone font-light">No enquiries found for this filter.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {leads
                  .filter(lead => enquiryFilter === "All" || lead.status === enquiryFilter)
                  .map((lead) => (
                    <div key={lead.id} className="bg-white border border-sand/40 hover:border-gold/40 hover:shadow-md transition-all duration-300 rounded-sm overflow-hidden">
                      {/* Card Header */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-4 border-b border-sand/30 bg-warm/50 gap-3">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                            <span className="font-serif text-gold font-bold text-base">{lead.name.charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <h3 className="font-serif text-lg font-semibold text-charcoal">{lead.name}</h3>
                            <span className="text-[10px] text-stone uppercase tracking-wider">Submitted: {lead.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 flex-wrap gap-2">
                          <button
                            onClick={() => handleStatusChange(lead.id, "Reviewed")}
                            className="px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 text-[9px] uppercase font-bold rounded transition-colors"
                          >
                            Mark Reviewed
                          </button>
                          <button
                            onClick={() => handleStatusChange(lead.id, "Approved")}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-[9px] uppercase font-bold rounded transition-colors"
                          >
                            Approve
                          </button>
                          <span className={`px-3 py-1 rounded text-[9px] uppercase font-bold border ${lead.status === "Approved"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : lead.status === "Reviewed"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-rose-50 text-rose-700 border-rose-200"
                            }`}>
                            {lead.status}
                          </span>
                          <button
                            onClick={() => handleDeleteEnquiry(lead.id)}
                            className="p-1.5 text-stone hover:text-rose-600 hover:bg-rose-50 rounded border border-transparent hover:border-rose-200 transition-all"
                            title="Delete enquiry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Contact Info */}
                        <div className="space-y-3">
                          <span className="text-[9px] uppercase tracking-wider text-stone font-bold">Contact Details</span>
                          <div className="flex items-center space-x-2 text-xs text-charcoal">
                            <Mail className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                            <a href={`mailto:${lead.email}`} className="hover:text-gold transition-colors truncate">{lead.email}</a>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-charcoal">
                            <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                            <a href={`tel:${lead.phone}`} className="hover:text-gold transition-colors">{lead.phone}</a>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-charcoal">
                            <Building2 className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                            <span className="text-stone">{lead.type}</span>
                          </div>
                        </div>

                        {/* Message */}
                        <div className="md:col-span-2 space-y-2">
                          <span className="text-[9px] uppercase tracking-wider text-stone font-bold flex items-center space-x-1">
                            <MessageSquare className="w-3 h-3" />
                            <span>Enquiry Message</span>
                          </span>
                          <p className="text-sm text-stone font-light leading-relaxed bg-warm/60 border border-sand/30 rounded-sm p-4">
                            {lead.message || <span className="italic text-stone/50">No message provided.</span>}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* LEADS TAB */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            {/* Header + Filter */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-gold" />
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal">Project Leads</h2>
                  <p className="text-[10px] uppercase tracking-wider text-stone mt-0.5">{dbLeads.length} total leads received</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-3.5 h-3.5 text-stone" />
                <span className="text-[10px] uppercase tracking-wider text-stone font-semibold mr-1">Filter:</span>
                {(["All", "Pending", "Reviewed", "Approved"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setLeadFilter(f)}
                    className={`px-3 py-1.5 text-[9px] uppercase tracking-wider font-bold rounded border transition-all ${leadFilter === f
                      ? f === "Approved" ? "bg-emerald-600 text-white border-emerald-600"
                        : f === "Reviewed" ? "bg-amber-500 text-white border-amber-500"
                          : f === "Pending" ? "bg-rose-500 text-white border-rose-500"
                            : "bg-charcoal text-warm border-charcoal"
                      : "bg-white text-stone border-sand/40 hover:border-charcoal/30"
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Pending", count: dbLeads.filter(l => l.status === "Pending").length, color: "bg-rose-50 border-rose-200 text-rose-700" },
                { label: "Reviewed", count: dbLeads.filter(l => l.status === "Reviewed").length, color: "bg-amber-50 border-amber-200 text-amber-700" },
                { label: "Approved", count: dbLeads.filter(l => l.status === "Approved").length, color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
              ].map((stat) => (
                <div key={stat.label} className={`border rounded-sm p-4 text-center ${stat.color}`}>
                  <div className="font-serif text-3xl font-bold">{stat.count}</div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Lead Cards */}
            {dbLeads
              .filter(lead => leadFilter === "All" || lead.status === leadFilter)
              .length === 0 ? (
              <div className="bg-white border border-sand/40 rounded-sm p-16 flex flex-col items-center justify-center space-y-3">
                <Users className="w-10 h-10 text-sand" />
                <p className="text-sm text-stone font-light">No leads found for this filter.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {dbLeads
                  .filter(lead => leadFilter === "All" || lead.status === leadFilter)
                  .map((lead) => (
                    <div key={lead.id} className="bg-white border border-sand/40 hover:border-gold/40 hover:shadow-md transition-all duration-300 rounded-sm overflow-hidden">
                      {/* Card Header */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-4 border-b border-sand/30 bg-warm/50 gap-3">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                            <span className="font-serif text-gold font-bold text-base">{lead.name.charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <h3 className="font-serif text-lg font-semibold text-charcoal">{lead.name}</h3>
                            <span className="text-[10px] text-stone uppercase tracking-wider">Submitted: {lead.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 flex-wrap gap-2">
                          <button
                            onClick={() => handleLeadStatusChange(lead.id, "Reviewed")}
                            className="px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 text-[9px] uppercase font-bold rounded transition-colors"
                          >
                            Mark Reviewed
                          </button>
                          <button
                            onClick={() => handleLeadStatusChange(lead.id, "Approved")}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-[9px] uppercase font-bold rounded transition-colors"
                          >
                            Approve
                          </button>
                          <span className={`px-3 py-1 rounded text-[9px] uppercase font-bold border ${lead.status === "Approved"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : lead.status === "Reviewed"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-rose-50 text-rose-700 border-rose-200"
                            }`}>
                            {lead.status}
                          </span>
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            className="p-1.5 text-stone hover:text-rose-600 hover:bg-rose-50 rounded border border-transparent hover:border-rose-200 transition-all"
                            title="Delete lead"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Contact Info */}
                        <div className="space-y-3">
                          <span className="text-[9px] uppercase tracking-wider text-stone font-bold">Contact Details</span>
                          <div className="flex items-center space-x-2 text-xs text-charcoal">
                            <Mail className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                            <a href={`mailto:${lead.email}`} className="hover:text-gold transition-colors truncate">{lead.email}</a>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-charcoal">
                            <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                            <a href={`tel:${lead.phone}`} className="hover:text-gold transition-colors">{lead.phone}</a>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-charcoal">
                            <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                            <span className="text-stone">{lead.city}</span>
                          </div>
                        </div>

                        {/* Project Specs */}
                        <div className="md:col-span-2 space-y-3">
                          <span className="text-[9px] uppercase tracking-wider text-stone font-bold">Project Parameters</span>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-warm/60 border border-sand/30 rounded-sm p-4 text-xs">
                            <div>
                              <span className="text-stone block uppercase tracking-[0.1em] text-[9px] mb-1">Typology</span>
                              <strong className="text-charcoal font-semibold">{lead.designType}</strong>
                            </div>
                            <div>
                              <span className="text-stone block uppercase tracking-[0.1em] text-[9px] mb-1">Configuration</span>
                              <strong className="text-charcoal font-semibold">{lead.configuration}</strong>
                            </div>
                            <div>
                              <span className="text-stone block uppercase tracking-[0.1em] text-[9px] mb-1">Scope</span>
                              <strong className="text-charcoal font-semibold">{lead.scope}</strong>
                            </div>
                            <div>
                              <span className="text-stone block uppercase tracking-[0.1em] text-[9px] mb-1">Budget</span>
                              <strong className="text-gold font-bold">{lead.budget}</strong>
                            </div>
                          </div>
                          <div className="mt-2 text-xs text-stone">
                            Expected Possession Timeline: <strong className="text-charcoal font-bold">{lead.possessionMonth} {lead.possessionYear}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
















