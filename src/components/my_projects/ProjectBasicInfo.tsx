import { mockLeadsData } from "../../data/mockData";
import { cn } from "@/lib/utils";
import ProgressSteps from "./ProgressSteps";

const ProjectBasicInfo = () => {
  const data = mockLeadsData;

  return (
    <div className="space-y-6 md:p-6 p-4 md:space-y-8 bg-white rounded-[10px]">
      <div className="flex items-center gap-2">
        <span className="text-(--text-color-black) md:text-lg text-base font-normal">
          Project ID -
        </span>
        <span className="text-gray-900 text-lg font-normal">{data.id}</span>
      </div>

      <div className="flex flex-wrap justify-between items-center md:gap-12">
        {/* Your Contact Information */}
        <div className="space-y-6">
          <h3 className="text-black font-medium">Your Contact Information</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-(-text-color-black) text-sm">Full Name</p>
              <p className="text-gray-900 text-sm">
                {data.contactInfo.fullName}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-(-text-color-black) text-sm">Email</p>
              <p className="text-(-text-color-black) text-sm">
                {data.contactInfo.email}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-(-text-color-black) text-sm">Phone</p>
              <p className="text-(-text-color-black) text-sm">
                {data.contactInfo.phone}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-(-text-color-black) text-sm">Location</p>
              <p className="text-(-text-color-black) text-sm">
                {data.contactInfo.location}
              </p>
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="space-y-6 md:w-1/2 w-fit">
          <h3 className="text-gray-900 font-medium">Project Details</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-(-text-color-black) text-sm">Building Type</p>
              <p className="text-(-text-color-black) text-sm">
                {data.projectDetails.buildingType}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-(-text-color-black) text-sm">Quote Value</p>
              <p className="text-(-text-color-black) text-sm font-normal">
                {data.projectDetails.quoteValue}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-(-text-color-black) text-sm">Status</p>
              <span className="bg-[#FEFAE2] text-[#BA9736] px-3 py-1 rounded-full text-[10px] font-medium">
                {data.projectDetails.status}
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-(-text-color-black) text-sm">Created On</p>
              <p className="text-(-text-color-black) text-sm">
                {data.projectDetails.createdOn}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <ProgressSteps
        steps={data.progress.steps}
        currentStep={data.progress.currentStep}
        totalSteps={data.progress.totalSteps}
      />

      {/* Recent Activity */}
      <div className="space-y-6">
        <h3 className="text-gray-900 font-semibold">Recent Activity</h3>
        <div className="bg-[#F8FAFC] rounded-2xl p-6 space-y-4">
          <div className="space-y-4">
            {data.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-2 h-2 rounded-full shrink-0",
                    activity.type === "alert" ? "bg-red-500" : "bg-blue-500"
                  )}
                />
                <span className="text-gray-600 text-sm">{activity.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectBasicInfo;
