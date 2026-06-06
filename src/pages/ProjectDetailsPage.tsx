import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import TitleSubtitle from "@/components/common_components/TitleSubtitle";
import ProjectBasicInfo from "@/components/my_projects/ProjectBasicInfo";
import ProjectOpenChat from "@/components/my_projects/ProjectOpenChat";
import ProjectQuotation from "@/components/my_projects/ProjectQuotation";
import ProjectRFQ from "@/components/my_projects/ProjectRFQ";
import ProjectTimeline from "@/components/my_projects/ProjectTimeline";
import ProjectFollowUps from "@/components/my_projects/ProjectFollowUps";
import ProjectPayments from "@/components/my_projects/ProjectPayments";
import TrackLeadsLifecycleModal from "@/components/my_projects/TrackLeadsLifecycleModal";

const tabs = [
  "Basic info",
  "RFQ",
  "Quotation",
  "Open Chat",
  "Timeline",
  "Follow Ups",
  "Payments",
  "Project Tracking",
];

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Basic info");
  const [isTrackLifecycleOpen, setIsTrackLifecycleOpen] = useState(false);
  console.log(id);
  return (
    <div className="p-5 space-y-6">
      {/* Header */}
      <div className="flex items-start flex-wrap gap-4">
        <Button
          onClick={() => navigate(-1)}
          className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white xl:px-4 xl:py-2 xl:text-sm text-xs flex items-center gap-2 rounded-md"
        >
          <MoveLeft className="h-4 w-4" />
          Back
        </Button>
        <TitleSubtitle
          title="Project Details"
          subtitle="Stay updated with your latest activities and alerts"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-300 overflow-x-auto px-2 md:px-0">
        <div className="flex items-center justify-start md:gap-20 gap-12 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                if (tab === "Project Tracking") {
                  setIsTrackLifecycleOpen(true);
                } else {
                  setActiveTab(tab);
                }
              }}
              className={cn(
                "pb-3 text-sm font-medium transition-all relative",
                activeTab === tab
                  ? "text-[#2563EB]"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2563EB] rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-[400px] max-w-7xl">
        {activeTab === "Basic info" ? (
          <ProjectBasicInfo />
        ) : activeTab === "RFQ" ? (
          <ProjectRFQ />
        ) : activeTab === "Quotation" ? (
          <ProjectQuotation />
        ) : activeTab === "Open Chat" ? (
          <ProjectOpenChat />
        ) : activeTab === "Timeline" ? (
          <ProjectTimeline />
        ) : activeTab === "Follow Ups" ? (
          <ProjectFollowUps />
        ) : activeTab === "Payments" ? (
          <ProjectPayments />
        ) : (
          <>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {activeTab} Content
            </h2>
          </>
        )}
      </div>

      <TrackLeadsLifecycleModal
        isOpen={isTrackLifecycleOpen}
        onClose={() => setIsTrackLifecycleOpen(false)}
      />
    </div>
  );
};

export default ProjectDetailsPage;
