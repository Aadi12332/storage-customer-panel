import { cn } from "@/lib/utils";
import CheckIcon from "../../assets/icon/CheckIcon.svg";
import CheckCheckIcon from "../../assets/icon/CheckCheckIcon.svg";

export interface ProgressStep {
  id: number;
  label: string;
  status: string;
}

export interface ProgressStepsProps {
  title?: string;
  steps: ProgressStep[];
  currentStep: number;
  totalSteps: number;
  bgColor?: string;
}
const ProgressSteps = ({
  title = "Progress Steps",
  steps,
  currentStep,
  totalSteps,
  bgColor = "[#F9FAFB]",
}: ProgressStepsProps) => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <h3 className="text-black font-medium">{title}</h3>

      {/* Container */}
      <div className={`bg-${bgColor} rounded-lg space-y-4`}>
        <div className="space-y-6 md:p-6 p-4">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                {/* Step circle */}
                <div
                  className={cn(
                    "md:w-7 md:h-7 w-5 h-5 rounded-full flex items-center justify-center text-sm font-normal shrink-0",
                    step.status === "completed" && "bg-[#3AB449] text-white",
                    step.status === "current" && "bg-[#2563EB] text-white",
                    step.status === "pending" && "bg-[#E2E8F0] text-gray-500"
                  )}
                >
                  {step.status === "completed" ? (
                    <img src={CheckIcon} alt="" className="w-3 h-3" />
                  ) : (
                    step.id
                  )}
                </div>

                {/* Labels */}
                <div className="flex flex-col">
                  <span
                    className={cn(
                      "md:text-md text-sm font-normal",
                      step.status === "completed" && "text-[#3AB449]",
                      step.status === "current" && "text-[#2563EB]",
                      step.status === "pending" && "text-gray-500"
                    )}
                  >
                    {step.label}
                  </span>

                  {step.status === "current" && (
                    <span className="text-[#2563EB] text-xs font-normal">
                      Current Step
                    </span>
                  )}
                </div>
              </div>

              {/* Completed icon */}
              {step.status === "completed" && (
                <img
                  src={CheckCheckIcon}
                  alt=""
                  className="md:w-6 md:h-6 w-4 h-4 md:mr-10 mr-1"
                />
              )}
            </div>
          ))}
        </div>
        <hr className="border-gray-300" />
        {/* Footer */}
        <div className="md:p-4 p-2">
          <p className="text-gray-500 sm:text-md text-sm">
            Progress: Step {currentStep} of {totalSteps}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressSteps;
