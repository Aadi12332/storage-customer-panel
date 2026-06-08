import { useState } from "react";
import TitleSubtitle from "../common_components/TitleSubtitle";
import { QrCode } from "lucide-react";
import NextDeliveryCard from "../dashbord/NextDeliveryCard";
import ScanQrModal from "./ScanQrModal";
import CustomSelect from "../common_components/CustomSelect";

const tabs = [
  {
    id: "upcoming",
    label: "Upcoming Deliveries",
    count: 3,
  },
  {
    id: "past",
    label: "Past Deliveries",
    count: 1,
  },
  {
    id: "rescheduled",
    label: "Rescheduled Deliveries",
    count: 1,
  },
];

const nextDeliveryData = {
  title: "Primary Frame Steel",
  description: "Main structural steel beams for warehouse frame",
  deliveryId: "DEL-1001",
  status: "scheduled",

  deliveryInfo: {
    date: "Wednesday, March 25, 2026",
    trackingStatus: "Out for Delivery",
    eta: "Arriving in 45 mins",
    timeWindow: "08:00 - 12:00",
    company: "FastFreight Logistics",
    driver: "John Driver",
    driverPhone: "(555) 999-8888",
    estimatedWeight: "45,000 lbs",
    equipment: [
      "5,000 lb Forklift required",
      "Crane needed",
    ],
  },

  siteContact: {
    name: "Mike Roberts",
    phone: "(555) 123-4567",
    instructions: "Keep materials dry, covered storage area",
    specialNotes: "Weather protection required",
  },

  logistics: {
    company: "ABC Logistics",
    driver: "John Doe",
    phone: "(555) 123-4567",
    communications: [
      "Confirmation sent ✔",
      "48hr reminder ✔",
      "24hr reminder ✔",
      "Reschedule notification ⚠️",
    ],
  },
};

const DeliverySchedule = () => {
  const [scanModal, setScanModal] = useState(false);
  const [bundleId, setBundleId] = useState("BND-001");
  const [activeTab, setActiveTab] = useState("upcoming");
  const [status, setStatus] = useState("");
  return (
    <div className="p-5 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <TitleSubtitle
          title="My Delivery Schedule"
          subtitle="Track your project deliveries and receive notifications."
        />
        <div className="flex items-center gap-4">
          <button
            onClick={() => setScanModal(true)}
            className="ml-auto flex w-fit min-w-[128px] items-center gap-2 rounded-lg bg-(--button-bg-primary-color) px-4 py-2.5 text-sm font-normal text-white transition-opacity hover:opacity-90 lg:mt-2"
          >
            <QrCode />
            Scan QR
          </button>
          <ScanQrModal
            open={scanModal}
            bundleId={bundleId}
            setBundleId={setBundleId}
            onClose={() => setScanModal(false)}
          />
          <button className="flex bg-white items-center gap-2 md:px-4 ml-auto lg:mt-2 mt-4 py-2.5 shadow border border-(--button-bg-primary-color) rounded-lg hover:opacity-90 transition-opacity text-sm font-normal min-w-[128px] w-fit">
            <div className="bg-(--button-bg-primary-color) text-white rounded-full w-10 h-10 flex items-center justify-center">
              AM
            </div>
            <div>
              <p className="text-start text-base font-semibold">
                Austin McClume
              </p>
              <p className="text-start text-[#4A5565]">
                ABC Logistics Warehouse
              </p>
            </div>
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-[#E4E7EC] bg-white p-6 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]">
        <div className="flex flex-wrap gap-4">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex h-13 items-center gap-2 rounded-lg text-sm px-6 font-medium transition-all ${
                  isActive
                    ? "bg-[#3B66B8] text-white"
                    : "bg-[#F2F4F7] text-[#344054]"
                }`}
              >
                {tab.label}

                <span
                  className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#3B66B8] text-white"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}

          <div className="min-w-55">
            <CustomSelect
              placeholder="All Status"
              value={status}
              onChange={setStatus}
              options={["All Status", "Upcoming", "Today", "Past"]}
            />
          </div>
        </div>
      </div>

      <NextDeliveryCard data={nextDeliveryData} />
    </div>
  );
};

export default DeliverySchedule;
