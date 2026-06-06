import React from "react";
import { X } from "lucide-react";
import { mockLeadsData } from "../../data/mockData";

import Modal from "../common_components/Modal";
import ProgressSteps from "./ProgressSteps";
import { Button } from "../ui/button";

interface TrackLeadsLifecycleModalProps {
  isOpen: boolean;
  onClose: () => void;
  leadData?: { id: string; name: string };
}

const TrackLeadsLifecycleModal: React.FC<TrackLeadsLifecycleModalProps> = ({
  isOpen,
  onClose,
  leadData = { id: mockLeadsData.id, name: mockLeadsData.contactInfo.fullName },
}) => {
  // Custom steps for lifecycle as per design image
  const lifecycleSteps = [
    { id: 1, label: "Design", status: "completed" },
    { id: 2, label: "Fabrication", status: "completed" },
    { id: 3, label: "Dispatch", status: "completed" },
    { id: 4, label: "Install", status: "current" },
    { id: 5, label: "Complete", status: "pending" },
  ];

  const currentStep = 4;
  const totalSteps = 5;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showHeader={false}
      customPadding="p-0"
      width="max-w-2xl"
    >
      <div className="bg-white rounded-3xl w-full shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-300 flex items-start justify-between">
          <div>
            <h2 className="md:text-xl text-xl font-bold text-(--text-color-black) font-inter">
              Track Leads lifecycle - {leadData.name}
            </h2>
            <p className="text-(--text-color-black) mt-1 font-normal font-inter">
              {leadData.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
          >
            <X
              strokeWidth={1}
              className="w-6 h-6 text-gray-400 group-hover:text-gray-500"
            />
          </button>
        </div>
        <div className="md:p-8 p-4">
          <ProgressSteps
            steps={lifecycleSteps}
            currentStep={currentStep}
            totalSteps={totalSteps}
          />
        </div>
        {/* Action Button */}
        <div className="px-8 py-6 flex justify-end">
          <Button
            className="md:text-sm text-xs bg-[linear-gradient(90deg,#2563EB_0%,#4F46E5_100%)] hover:bg-blue-700 text-white rounded-lg flex items-center md:gap-2 gap-1 md:px-6 px-3 py-3 h-auto"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default TrackLeadsLifecycleModal;
