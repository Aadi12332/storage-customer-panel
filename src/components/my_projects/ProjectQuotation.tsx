import { mockQuotationData } from "@/data/mockData";
import { useParams } from "react-router-dom";

const ProjectQuotation = () => {
  const data = mockQuotationData;
  const { id } = useParams();

  return (
    <div className="space-y-8 md:p-6 p-4 md:space-y-8 bg-white rounded-[10px]">
      <div className="flex items-center gap-2">
        <span className="text-(--text-color-black) md:text-lg text-base font-normal">
          Lead ID -
        </span>
        <span className="text-gray-900 text-lg font-normal">{id}</span>
      </div>
      {/* Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <h3 className="text-gray-900 font-semibold">Contact Information</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Name</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.contactInfo.fullName}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Email</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.contactInfo.email}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Phone</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.contactInfo.phone}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Location</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.contactInfo.location}
              </p>
            </div>
          </div>
        </div>

        {/* Building Requirements */}
        <div className="space-y-6">
          <h3 className="text-gray-900 font-semibold">Building Requirements</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Building Type</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.buildingRequirements.buildingType}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Dimensions</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.buildingRequirements.dimensions}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Roof Style</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.buildingRequirements.roofStyle}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Wind Load</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.buildingRequirements.windLoad}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Snow Load</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.buildingRequirements.snowLoad}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Estimated Delivery</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.buildingRequirements.estimatedDelivery}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Price Range</p>
              <p className="text-gray-900 font-bold font-inter">
                {data.buildingRequirements.priceRange}
              </p>
            </div>
          </div>
        </div>

        {/* Lead Management */}
        <div className="space-y-6">
          <h3 className="text-gray-900 font-semibold">Lead Management</h3>
          <div className="space-y-4">
            <div className="space-y-2 flex gap-1 items-start flex-wrap">
              <p className="text-gray-500 text-sm">Status</p>
              <span className="bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full text-xs font-normal flex justify-center items-center">
                {data.leadManagement.status}
              </span>
            </div>
            <div className="space-y-2 flex gap-1 items-start flex-wrap">
              <p className="text-gray-500 text-sm">Handler Type</p>
              <span className="bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full text-xs font-normal flex justify-center items-center">
                {data.leadManagement.handlerType}
              </span>
            </div>
            <div className="space-y-2 flex gap-1 items-start flex-wrap">
              <p className="text-gray-500 text-sm">Lead Score</p>
              <span className="bg-red-100 text-red-600 px-2.5 py-0.5 rounded-full text-xs font-normal flex justify-center items-center">
                {data.leadManagement.leadScore}
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Assigned To</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.leadManagement.assignedTo}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Last Contact</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.leadManagement.lastContact}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-gray-500 text-sm">Next Follow-up</p>
              <p className="text-gray-900 font-medium font-inter">
                {data.leadManagement.nextFollowUp}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Handling Summary */}
      <div className="space-y-4">
        <h3 className="text-gray-900 font-semibold">AI Handling Summary</h3>
        <div className="bg-gray-50/50 rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div className="space-y-2">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wide">
                AI Qualification
              </p>
              <p className="text-gray-900 font-medium">
                {data.aiHandlingSummary.qualification}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wide">
                Quotation Status
              </p>
              <p className="text-gray-900 font-medium">
                {data.aiHandlingSummary.quotationStatus}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wide">
              AI Conversation Summary
            </p>
            <ul className="list-disc pl-5 space-y-1">
              {data.aiHandlingSummary.summaryPoints.map((point, index) => (
                <li key={index} className="text-gray-700 text-sm">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Materials & Add-ons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-gray-900 font-semibold">Included Materials</h3>
          <div className="flex flex-wrap gap-2">
            {data.includedMaterials.map((item, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-gray-900 font-semibold">Optional Add-ons</h3>
          <div className="flex flex-wrap gap-2">
            {data.optionalAddOns.map((item, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="space-y-4">
        <h3 className="text-gray-900 font-semibold">Activity Log</h3>
        <div className="bg-gray-50/50 rounded-xl p-6 space-y-6">
          {data.activityLog.map((log) => (
            <div
              key={log.id}
              className="flex items-center gap-4 bg-gray-100 px-3 py-2 rounded-md"
            >
              <div className="mt-1.5 w-2 h-2 rounded-full bg-blue-600 shrink-0" />
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-900">{log.title}</p>
                <p className="text-xs text-gray-500">{log.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectQuotation;
