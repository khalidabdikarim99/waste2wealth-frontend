import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { PieChart, LineChart, BarChart } from "../../components/ChartComponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Briefcase, 
  Plus, 
  Edit, 
  Trash2,
  Eye,
  Search,
  Filter,
  Menu,
  Users,
  MapPin,
  DollarSign,
  Clock,
  Building,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle
} from "lucide-react";
import { getJobPostings, createJobPosting, updateJobPosting } from "../../services/api";
import Swal from "sweetalert2";

export default function JobPosting() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
    requirements: "",
    status: "active"
  });
  const queryClient = useQueryClient();

  // Fetch all job postings
  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ["/api/jobs"],
    enabled: !!user?.id && user?.role === "admin",
  });

  const createJobMutation = useMutation({
    mutationFn: createJobPosting,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      setShowCreateJob(false);
      resetForm();
    },
  });

  const updateJobMutation = useMutation({
    mutationFn: ({ id, updates }) => updateJobPosting(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      setEditingJob(null);
      resetForm();
    },
  });

  const resetForm = () => {
    setJobForm({
      title: "",
      description: "",
      location: "",
      salary: "",
      requirements: "",
      status: "active"
    });
  };

  // Filter jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || job.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate statistics
  const stats = {
    total: jobs.length,
    active: jobs.filter(job => job.status === "active").length,
    closed: jobs.filter(job => job.status === "closed").length,
    totalApplications: jobs.reduce((sum, job) => sum + (job.applications || 0), 0),
    avgSalary: jobs.length > 0 ? Math.round(jobs.reduce((sum, job) => sum + (job.salary || 0), 0) / jobs.length) : 0,
    thisMonth: jobs.filter(job => {
      const jobDate = new Date(job.createdAt);
      const now = new Date();
      return jobDate.getMonth() === now.getMonth() && jobDate.getFullYear() === now.getFullYear();
    }).length,
  };

  // Chart data
  const jobStatusData = {
    labels: ["Active", "Closed"],
    datasets: [{
      data: [stats.active, stats.closed],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(0, 84%, 60%)"
      ],
    }]
  };

  const monthlyJobsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Jobs Posted",
      data: [8, 12, 15, 10, 18, 14],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const salaryRangesData = {
    labels: ["<30K", "30-50K", "50-70K", "70-100K", "100K+"],
    datasets: [{
      label: "Number of Jobs",
      data: [5, 12, 8, 6, 3],
      backgroundColor: "hsl(142, 76%, 36%)",
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "closed", label: "Closed" }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "closed": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "active": return CheckCircle;
      case "closed": return XCircle;
      default: return AlertTriangle;
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    
    if (!jobForm.title || !jobForm.description || !jobForm.location) {
      Swal.fire({
        title: "Missing Information",
        text: "Please fill in all required fields.",
        icon: "warning",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
      return;
    }

    try {
      const result = await Swal.fire({
        title: "Create Job Posting?",
        html: `
          <div class="text-left">
            <p><strong>Position:</strong> ${jobForm.title}</p>
            <p><strong>Location:</strong> ${jobForm.location}</p>
            <p><strong>Salary:</strong> $${parseInt(jobForm.salary || 0).toLocaleString()}/year</p>
          </div>
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Create Job",
      });

      if (result.isConfirmed) {
        await createJobMutation.mutateAsync({
          ...jobForm,
          employerId: user.id,
          salary: parseInt(jobForm.salary || 0),
        });

        Swal.fire({
          title: "Job Created!",
          text: "Job posting has been created successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to create job posting.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      description: job.description,
      location: job.location,
      salary: job.salary?.toString() || "",
      requirements: job.requirements || "",
      status: job.status
    });
    setShowCreateJob(true);
  };

  const handleUpdateJob = async (e) => {
    e.preventDefault();
    
    try {
      const result = await Swal.fire({
        title: "Update Job Posting?",
        text: "Save changes to this job posting?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Update Job",
      });

      if (result.isConfirmed) {
        await updateJobMutation.mutateAsync({
          id: editingJob.id,
          updates: {
            ...jobForm,
            salary: parseInt(jobForm.salary || 0),
          }
        });

        Swal.fire({
          title: "Job Updated!",
          text: "Job posting has been updated successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to update job posting.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleDeleteJob = async (jobId, jobTitle) => {
    try {
      const result = await Swal.fire({
        title: "Delete Job Posting?",
        text: `Are you sure you want to delete "${jobTitle}"? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "hsl(0, 84%, 60%)",
        cancelButtonColor: "hsl(142, 76%, 36%)",
        confirmButtonText: "Delete Job",
        cancelButtonText: "Cancel"
      });

      if (result.isConfirmed) {
        await updateJobMutation.mutateAsync({
          id: jobId,
          updates: { status: "deleted" }
        });

        Swal.fire({
          title: "Job Deleted",
          text: "Job posting has been deleted successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to delete job posting.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleToggleStatus = async (jobId, currentStatus) => {
    const newStatus = currentStatus === "active" ? "closed" : "active";
    
    try {
      const result = await Swal.fire({
        title: `${newStatus === "active" ? "Activate" : "Close"} Job?`,
        text: `This will ${newStatus === "active" ? "reactivate" : "close"} the job posting.`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: `${newStatus === "active" ? "Activate" : "Close"} Job`,
      });

      if (result.isConfirmed) {
        await updateJobMutation.mutateAsync({
          id: jobId,
          updates: { status: newStatus }
        });

        Swal.fire({
          title: `Job ${newStatus === "active" ? "Activated" : "Closed"}!`,
          text: `Job posting has been ${newStatus === "active" ? "activated" : "closed"}.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to update job status.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Redirect if not admin
  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="pt-6 text-center">
            <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground mb-2">Access Denied</h2>
            <p className="text-muted-foreground">You don't have permission to access this page.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 p-6 lg:p-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden mb-4"
            onClick={() => setSidebarOpen(true)}
            data-testid="mobile-sidebar-toggle"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Job Postings Management</h1>
              <p className="text-muted-foreground">
                Manage job postings and monitor hiring activities across the platform.
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateJob(true)}
              className="flex items-center space-x-2"
              data-testid="create-job-button"
            >
              <Plus className="h-4 w-4" />
              <span>Create Job</span>
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
            <Card data-testid="stat-total">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Briefcase className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold text-foreground">{stats.total}</span>
                </div>
                <div className="text-sm text-muted-foreground">Total Jobs</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-active">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.active}</span>
                </div>
                <div className="text-sm text-muted-foreground">Active Jobs</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-closed">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.closed}</span>
                </div>
                <div className="text-sm text-muted-foreground">Closed Jobs</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-applications">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.totalApplications}</span>
                </div>
                <div className="text-sm text-muted-foreground">Applications</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-avg-salary">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">${stats.avgSalary.toLocaleString()}</span>
                </div>
                <div className="text-sm text-muted-foreground">Avg Salary</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-this-month">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="h-5 w-5 text-purple-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.thisMonth}</span>
                </div>
                <div className="text-sm text-muted-foreground">This Month</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card data-testid="job-status-chart">
              <CardHeader>
                <CardTitle>Job Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={jobStatusData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="monthly-jobs-chart">
              <CardHeader>
                <CardTitle>Monthly Job Postings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={monthlyJobsData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="salary-ranges-chart">
              <CardHeader>
                <CardTitle>Salary Ranges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <BarChart data={salaryRangesData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search job postings..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-jobs"
                  />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full lg:w-48" data-testid="filter-status">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Create/Edit Job Modal */}
          {showCreateJob && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <Card className="w-full max-w-2xl">
                <CardHeader>
                  <CardTitle>{editingJob ? "Edit Job Posting" : "Create Job Posting"}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={editingJob ? handleUpdateJob : handleCreateJob} className="space-y-4">
                    <div>
                      <Label htmlFor="title">Job Title *</Label>
                      <Input
                        id="title"
                        value={jobForm.title}
                        onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                        placeholder="e.g., Waste Collection Specialist"
                        required
                        data-testid="input-job-title"
                      />
                    </div>

                    <div>
                      <Label htmlFor="description">Job Description *</Label>
                      <Textarea
                        id="description"
                        value={jobForm.description}
                        onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                        placeholder="Describe the job responsibilities, qualifications, and benefits..."
                        rows={4}
                        required
                        data-testid="input-job-description"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="location">Location *</Label>
                        <Input
                          id="location"
                          value={jobForm.location}
                          onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                          placeholder="City, State"
                          required
                          data-testid="input-job-location"
                        />
                      </div>

                      <div>
                        <Label htmlFor="salary">Annual Salary ($)</Label>
                        <Input
                          id="salary"
                          type="number"
                          value={jobForm.salary}
                          onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })}
                          placeholder="50000"
                          data-testid="input-job-salary"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="requirements">Requirements</Label>
                      <Textarea
                        id="requirements"
                        value={jobForm.requirements}
                        onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                        placeholder="List required qualifications, experience, and skills..."
                        rows={3}
                        data-testid="input-job-requirements"
                      />
                    </div>

                    {editingJob && (
                      <div>
                        <Label htmlFor="status">Status</Label>
                        <Select value={jobForm.status} onValueChange={(value) => setJobForm({ ...jobForm, status: value })}>
                          <SelectTrigger data-testid="select-job-status">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button 
                        type="submit" 
                        className="flex-1" 
                        disabled={createJobMutation.isPending || updateJobMutation.isPending}
                        data-testid="submit-job"
                      >
                        {editingJob ? "Update Job" : "Create Job"}
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => {
                          setShowCreateJob(false);
                          setEditingJob(null);
                          resetForm();
                        }}
                        data-testid="cancel-job"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Jobs List */}
          <Card data-testid="jobs-list">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Job Postings</span>
                <Badge variant="secondary">{filteredJobs.length} jobs</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">Loading job postings...</div>
              ) : filteredJobs.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {jobs.length === 0 
                    ? "No job postings yet. Create the first job posting to get started!"
                    : "No job postings match your current filters."
                  }
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredJobs.map((job) => {
                    const StatusIcon = getStatusIcon(job.status);

                    return (
                      <div key={job.id} className="border border-border rounded-lg p-6" data-testid={`job-${job.id}`}>
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                              <Briefcase className="h-6 w-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="font-semibold text-foreground">{job.title}</h3>
                                <Badge className={getStatusColor(job.status)}>
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {job.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{job.description}</p>
                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                  <MapPin className="h-3 w-3" />
                                  <span>{job.location}</span>
                                </div>
                                {job.salary && (
                                  <div className="flex items-center space-x-1">
                                    <DollarSign className="h-3 w-3" />
                                    <span>${job.salary.toLocaleString()}/year</span>
                                  </div>
                                )}
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>Posted {formatDate(job.createdAt)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Users className="h-3 w-3" />
                                  <span>{job.applications || 0} applications</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              data-testid={`view-job-${job.id}`}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditJob(job)}
                              data-testid={`edit-job-${job.id}`}
                            >
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>

                            <Button
                              size="sm"
                              variant={job.status === "active" ? "outline" : "default"}
                              onClick={() => handleToggleStatus(job.id, job.status)}
                              data-testid={`toggle-job-${job.id}`}
                            >
                              {job.status === "active" ? "Close" : "Activate"}
                            </Button>

                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteJob(job.id, job.title)}
                              data-testid={`delete-job-${job.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
