import { mockLeadsData } from "../../data/mockData";
import ProgressSteps from "./ProgressSteps";

const ProjectTimeline = () => {
  const data = mockLeadsData;

  return (
    <div className="space-y-6 md:p-6 p-4 md:space-y-8 bg-white rounded-[10px]">
      <div className="flex items-center gap-2">
        <span className="text-(--text-color-black) md:text-lg text-base font-normal">
          Project ID -
        </span>
        <span className="text-gray-900 text-lg font-normal">{data.id}</span>
      </div>

      {/* Progress Steps */}
      <ProgressSteps
        steps={data.progress.steps}
        currentStep={data.progress.currentStep}
        totalSteps={data.progress.totalSteps}
        bgColor="white"
      />
    </div>
  );
};

export default ProjectTimeline;
