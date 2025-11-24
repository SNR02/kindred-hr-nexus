import ApplicantLayout from "@/components/ApplicantLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, FileText, Clock, CheckCircle, XCircle, Eye } from "lucide-react";
import { Link } from "react-router-dom";

const ApplicantDashboard = () => {
  const stats = [
    { label: "Applications", value: "12", icon: FileText, color: "text-blue-500" },
    { label: "In Review", value: "4", icon: Clock, color: "text-yellow-500" },
    { label: "Interviews", value: "2", icon: CheckCircle, color: "text-green-500" },
    { label: "Open Jobs", value: "45", icon: Briefcase, color: "text-purple-500" },
  ];

  const recentApplications = [
    {
      id: 1,
      position: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      appliedDate: "2024-01-15",
      status: "Under Review",
      statusColor: "bg-yellow-500",
    },
    {
      id: 2,
      position: "Full Stack Engineer",
      company: "StartupXYZ",
      appliedDate: "2024-01-12",
      status: "Interview Scheduled",
      statusColor: "bg-green-500",
    },
    {
      id: 3,
      position: "React Developer",
      company: "Digital Solutions",
      appliedDate: "2024-01-10",
      status: "Rejected",
      statusColor: "bg-red-500",
    },
  ];

  const recommendedJobs = [
    {
      id: 1,
      title: "Senior React Developer",
      company: "Innovation Labs",
      location: "Remote",
      type: "Full-time",
      salary: "$120k - $150k",
      posted: "2 days ago",
    },
    {
      id: 2,
      title: "Frontend Engineer",
      company: "WebFlow Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$100k - $130k",
      posted: "5 days ago",
    },
  ];

  return (
    <ApplicantLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome Back, John!</h1>
          <p className="text-muted-foreground mt-1">Track your applications and discover new opportunities</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <Icon className={`w-10 h-10 ${stat.color}`} />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Recent Applications */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Applications</h2>
            <Link to="/applicant/applications">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {recentApplications.map((application) => (
              <div
                key={application.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-semibold">{application.position}</h3>
                  <p className="text-sm text-muted-foreground">{application.company}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Applied on {new Date(application.appliedDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={application.statusColor}>{application.status}</Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recommended Jobs */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recommended For You</h2>
            <Link to="/applicant/jobs">
              <Button variant="outline" size="sm">Browse All Jobs</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {recommendedJobs.map((job) => (
              <div
                key={job.id}
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.company}</p>
                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span>📍 {job.location}</span>
                      <span>💼 {job.type}</span>
                      <span>💰 {job.salary}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Posted {job.posted}</p>
                  </div>
                  <Button size="sm">Apply Now</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ApplicantLayout>
  );
};

export default ApplicantDashboard;
