import ApplicantLayout from "@/components/ApplicantLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, Download, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useState } from "react";

const AppliedJobs = () => {
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

  const applications = [
    {
      id: 1,
      position: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      appliedDate: "2024-01-15",
      status: "Under Review",
      statusType: "pending",
      timeline: [
        { stage: "Applied", date: "2024-01-15", completed: true },
        { stage: "Under Review", date: "2024-01-16", completed: true },
        { stage: "Interview", date: null, completed: false },
        { stage: "Decision", date: null, completed: false },
      ],
      notes: "Your application is currently being reviewed by our hiring team.",
    },
    {
      id: 2,
      position: "Full Stack Engineer",
      company: "StartupXYZ",
      location: "Remote",
      appliedDate: "2024-01-12",
      status: "Interview Scheduled",
      statusType: "interview",
      interviewDate: "2024-01-25",
      interviewTime: "2:00 PM",
      timeline: [
        { stage: "Applied", date: "2024-01-12", completed: true },
        { stage: "Under Review", date: "2024-01-13", completed: true },
        { stage: "Interview", date: "2024-01-25", completed: true },
        { stage: "Decision", date: null, completed: false },
      ],
      notes: "Interview scheduled with the engineering team.",
    },
    {
      id: 3,
      position: "React Developer",
      company: "Digital Solutions",
      location: "New York, NY",
      appliedDate: "2024-01-10",
      status: "Rejected",
      statusType: "rejected",
      timeline: [
        { stage: "Applied", date: "2024-01-10", completed: true },
        { stage: "Under Review", date: "2024-01-11", completed: true },
        { stage: "Interview", date: null, completed: false },
        { stage: "Decision", date: "2024-01-14", completed: true },
      ],
      notes: "Thank you for your interest. We've decided to move forward with other candidates.",
    },
    {
      id: 4,
      position: "UI/UX Developer",
      company: "Design Studio",
      location: "Los Angeles, CA",
      appliedDate: "2024-01-08",
      status: "Offer Extended",
      statusType: "offer",
      timeline: [
        { stage: "Applied", date: "2024-01-08", completed: true },
        { stage: "Under Review", date: "2024-01-09", completed: true },
        { stage: "Interview", date: "2024-01-11", completed: true },
        { stage: "Decision", date: "2024-01-14", completed: true },
      ],
      notes: "Congratulations! We'd like to extend an offer. Please respond within 5 days.",
    },
  ];

  const getStatusColor = (type: string) => {
    switch (type) {
      case "pending":
        return "bg-yellow-500";
      case "interview":
        return "bg-blue-500";
      case "rejected":
        return "bg-red-500";
      case "offer":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "interview":
        return <AlertCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      case "offer":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const handleViewDetails = (application: any) => {
    setSelectedApplication(application);
    setDetailsDialogOpen(true);
  };

  const activeApplications = applications.filter(app => 
    app.statusType !== "rejected" && app.statusType !== "offer"
  );

  const pastApplications = applications.filter(app => 
    app.statusType === "rejected" || app.statusType === "offer"
  );

  return (
    <ApplicantLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Applications</h1>
          <p className="text-muted-foreground mt-1">Track the status of your job applications</p>
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList>
            <TabsTrigger value="active">Active ({activeApplications.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({pastApplications.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activeApplications.map((application) => (
              <Card key={application.id} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-2 mb-2">
                      {getStatusIcon(application.statusType)}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold">{application.position}</h3>
                        <p className="text-muted-foreground">{application.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span>📍 {application.location}</span>
                      <span>📅 Applied {new Date(application.appliedDate).toLocaleDateString()}</span>
                    </div>

                    {application.interviewDate && (
                      <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          🗓️ Interview scheduled for {new Date(application.interviewDate).toLocaleDateString()} at {application.interviewTime}
                        </p>
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Status:</span>
                      <Badge className={getStatusColor(application.statusType)}>
                        {application.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleViewDetails(application)}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            {activeApplications.length === 0 && (
              <Card className="p-12 text-center">
                <Clock className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No active applications</h3>
                <p className="text-muted-foreground mb-4">Start applying to jobs to see them here</p>
                <Button>Browse Jobs</Button>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastApplications.map((application) => (
              <Card key={application.id} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-2 mb-2">
                      {getStatusIcon(application.statusType)}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold">{application.position}</h3>
                        <p className="text-muted-foreground">{application.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span>📍 {application.location}</span>
                      <span>📅 Applied {new Date(application.appliedDate).toLocaleDateString()}</span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Status:</span>
                      <Badge className={getStatusColor(application.statusType)}>
                        {application.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleViewDetails(application)}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            {pastApplications.length === 0 && (
              <Card className="p-12 text-center">
                <CheckCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No past applications</h3>
                <p className="text-muted-foreground">Completed applications will appear here</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Application Details Dialog */}
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedApplication?.position}</DialogTitle>
            <DialogDescription>{selectedApplication?.company}</DialogDescription>
          </DialogHeader>
          {selectedApplication && (
            <div className="space-y-6 mt-4">
              <div>
                <h3 className="font-semibold mb-3">Application Timeline</h3>
                <div className="space-y-3">
                  {selectedApplication.timeline.map((item: any, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${item.completed ? 'bg-primary' : 'bg-muted'}`} />
                      <div className="flex-1">
                        <p className={`font-medium ${item.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {item.stage}
                        </p>
                        {item.date && (
                          <p className="text-xs text-muted-foreground">
                            {new Date(item.date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      {item.completed && <CheckCircle className="w-4 h-4 text-primary" />}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Status</h3>
                <Badge className={getStatusColor(selectedApplication.statusType)}>
                  {selectedApplication.status}
                </Badge>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Notes</h3>
                <p className="text-sm text-muted-foreground">{selectedApplication.notes}</p>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Application
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </ApplicantLayout>
  );
};

export default AppliedJobs;
