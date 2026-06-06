import { useState } from "react";
import TitleSubtitle from "../common_components/TitleSubtitle";
import { QrCode } from "lucide-react";
import NextDeliveryCard from "../dashbord/NextDeliveryCard";
import ScanQrModal from "./ScanQrModal";

const DeliverySchedule = () => {
  const [scanModal, setScanModal] = useState(false);
  const [bundleId, setBundleId] = useState("BND-001");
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
      <NextDeliveryCard />
    </div>
  );
};

export default DeliverySchedule;
