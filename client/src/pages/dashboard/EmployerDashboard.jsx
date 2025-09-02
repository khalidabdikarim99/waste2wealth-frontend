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
  Users, 
  TrendingUp, 
  DollarSign,
  MapPin,
  Clock,
  Eye,
  Edit,
  Plus,
  Menu,
  Building,
  Target
} from "lucide-react";
import { createJobPosting, getJobPostings, updateJobPosting } from "../../services/api";
import Swal from "sweetalert2";

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
    requirements: ""
  });
  const queryClient = useQueryClient();

  // Fetch job postings created by this employer
  const { data: myJobs = [], isLoading } = useQuery({
    queryKey: ["/api/jobs", { employerId: user?.id }],
    enabled: !!user?.id,
  });

  const createJobMutation = useMutation({
    mutationFn: createJobPosting,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      setShowCreateJob(false);
      setJobForm({
        title: "",
        description: "",
        location: "",
        salary: "",
        requirements: ""
      });
    },
  });

  const updateJobMutation = useMutation({
    mutationFn: ({ id, updates }) => updateJobPosting(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
    },
  });

  // Calculate metrics
  const metrics = {
    totalJobs: myJobs.length,
    activeJobs: myJobs.filter(job => job.status === "active").length,
    totalApplications: myJobs.reduce((sum, job) => sum + (job.applications || 0), 0),
    avgSalary: myJobs.length > 0 
      ? Math.round(myJobs.reduce((sum, job) => sum + (job.salary || 0), 0) / myJobs.length)
      : 0,
  };

  // Chart data
  const jobCategoriesData = {
    labels: ["Collection", "Processing", "Management", "Sales", "Technical"],
    datasets: [{
      data: [40, 25, 15, 10, 10],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(25, 95%, 53%)",
        "hsl(210, 40%, 58%)",
        "hsl(280, 100%, 70%)",
        "hsl(160, 60%, 45%)"
      ],
    }]
  };

  const applicationsData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [{
      label: "Applications",
      data: [12, 19, 15, 22],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const hiringSalaryData = {
    labels: ["Entry Level", "Mid Level", "Senior Level", "Management"],
    datasets: [{
      label: "Average Salary ($K)",
      data: [35, 55, 75, 95],
      backgroundColor: "hsl(142, 76%, 36%)",
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    
    try {
      const result = await Swal.fire({
        title: "Post New Job?",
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
        confirmButtonText: "Post Job",
      });

      if (result.isConfirmed) {
        await createJobMutation.mutateAsync({
          ...jobForm,
          employerId: user.id,
          salary: parseInt(jobForm.salary || 0),
        });

        Swal.fire({
          title: "Job Posted!",
          text: "Your job posting has been created successfully.",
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

  const handleUpdateJobStatus = async (jobId, newStatus) => {
    try {
      const result = await Swal.fire({
        title: `${newStatus === 'closed' ? 'Close' : 'Activate'} Job Posting?`,
        text: `Are you sure you want to ${newStatus === 'closed' ? 'close' : 'activate'} this job posting?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: `${newStatus === 'closed' ? 'Close' : 'Activate'} Job`,
      });

      if (result.isConfirmed) {
        await updateJobMutation.mutateAsync({
          id: jobId,
          updates: { status: newStatus }
        });

        Swal.fire({
          title: "Status Updated!",
          text: `Job posting has been ${newStatus === 'closed' ? 'closed' : 'activated'}.`,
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

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "closed": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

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
              <h1 className="text-3xl font-bold text-foreground mb-2">Employer Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your job postings and track hiring progress.
              </p>
            </div>
            <Button 
              className="flex items-center space-x-2" 
              onClick={() => setShowCreateJob(true)}
              data-testid="create-job-button"
            >
              <Plus className="h-4 w-4" />
              <span>Post New Job</span>
            </Button>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card data-testid="metric-total-jobs">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Total</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.totalJobs}</div>
                <div className="text-sm text-muted-foreground">Job Postings</div>
                <div className="text-xs text-primary mt-2">All time</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-active-jobs">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Active</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.activeJobs}</div>
                <div className="text-sm text-muted-foreground">Active Jobs</div>
                <div className="text-xs text-accent mt-2">Accepting applications</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-applications">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Total</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.totalApplications}</div>
                <div className="text-sm text-muted-foreground">Applications</div>
                <div className="text-xs text-primary mt-2">All positions</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-avg-salary">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Average</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">${metrics.avgSalary.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Avg. Salary</div>
                <div className="text-xs text-accent mt-2">Per year</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card data-testid="job-categories-chart">
              <CardHeader>
                <CardTitle>Job Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={jobCategoriesData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="applications-chart">
              <CardHeader>
                <CardTitle>Applications Received</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={applicationsData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="salary-chart">
              <CardHeader>
                <CardTitle>Salary Ranges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <BarChart data={hiringSalaryData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Create Job Form Modal */}
          {showCreateJob && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <Card className="w-full max-w-2xl">
                <CardHeader>
                  <CardTitle>Post New Job</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateJob} className="space-y-4">
                    <div>
                      <Label htmlFor="title">Job Title</Label>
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
                      <Label htmlFor="description">Job Description</Label>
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
                        <Label htmlFor="location">Location</Label>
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

                    <div className="flex space-x-2">
                      <Button type="submit" className="flex-1" data-testid="submit-job">
                        Post Job
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setShowCreateJob(false)}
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

          {/* Job Management */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card data-testid="active-jobs">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Active Job Postings</span>
                  <Badge variant="secondary">{metrics.activeJobs}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {myJobs.filter(job => job.status === "active").length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No active jobs. Create a new job posting to get started!
                    </div>
                  ) : (
                    myJobs.filter(job => job.status === "active").map((job) => (
                      <div key={job.id} className="border border-border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium text-foreground">{job.title}</h4>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span>{job.location}</span>
                            </div>
                          </div>
                          <Badge className={getStatusColor(job.status)}>
                            {job.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{job.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-foreground">
                            ${job.salary?.toLocaleString()}/year
                          </span>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              data-testid={`view-job-${job.id}`}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleUpdateJobStatus(job.id, "closed")}
                              data-testid={`close-job-${job.id}`}
                            >
                              Close
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Hiring Analytics */}
            <Card data-testid="hiring-analytics">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Hiring Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary mb-1">3.2</div>
                      <div className="text-sm text-muted-foreground">Avg. Days to Hire</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent mb-1">68%</div>
                      <div className="text-sm text-muted-foreground">Application Rate</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Collection Roles</span>
                        <span>85% filled</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Processing Roles</span>
                        <span>72% filled</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full" style={{ width: "72%" }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Management Roles</span>
                        <span>45% filled</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "45%" }}></div>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" data-testid="view-detailed-analytics">
                    <Building className="h-4 w-4 mr-2" />
                    View Detailed Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* All Jobs Overview */}
          <Card data-testid="all-jobs-overview">
            <CardHeader>
              <CardTitle>All Job Postings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {isLoading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading jobs...</div>
                ) : myJobs.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No jobs posted yet. Create your first job posting to get started!
                  </div>
                ) : (
                  myJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                          <Briefcase className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{job.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{job.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">
                          ${job.salary?.toLocaleString()}/year
                        </div>
                        <Badge className={getStatusColor(job.status)} variant="secondary">
                          {job.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
