"use client";

import {
  Truck,
  CalendarDays,
  Clock3,
  Package,
  User,
  Phone,
  AlertCircle,
  FileText,
  Eye,
  MessageSquare,
  Download,
  Mail,
  Clock4,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";

import ContactModal from "./ContactModal";
import DocumentModal from "./DocumentModal";
import CalendarModal from "./CalendarModal";
import CallbackModal from "./CallbackModal";
import SiteConfirmedModal from "./SiteConfirmedModal";
import FullDeliveryInstructionModal from "./FullDeliveryInstructionModal";

export const statusConfig = {
  scheduled: {
    label: "Scheduled",
    bg: "bg-[#DCE8FF]",
    text: "text-[#1D4ED8]",
    icon: Clock4,
  },
  confirmed: {
    label: "Confirmed",
    bg: "bg-[#DDF5E5]",
    text: "text-[#00A63E]",
    icon: CheckCircle2,
  },
  delivered: {
    label: "Delivered",
    bg: "bg-[#F2F4F7]",
    text: "text-[#344054]",
    icon: CheckCircle2,
  },
  rescheduled: {
    label: "Rescheduled",
    bg: "bg-[#DCE8FF]",
    text: "text-[#1D4ED8]",
    icon: Clock4,
  },
};

type NextDeliveryCardProps = {
  data: {
    title: string;
    description: string;
    deliveryId: string;
    status: keyof typeof statusConfig;

    deliveryInfo: {
      date: string;
      trackingStatus: string;
      eta: string;
      timeWindow: string;
      company: string;
      driver: string;
      driverPhone: string;
      estimatedWeight: string;
      equipment: string[];
    };

    siteContact: {
      name: string;
      phone: string;
      email: string;
      address: string;
      instructions: string;
      specialNotes: string;
    };

    logistics: {
      company: string;
      driver: string;
      phone: string;
      communications: string[];
    };
  };
};

export default function NextDeliveryCard({
  data,
}: NextDeliveryCardProps) {
  const [documentModal, setDocumentModal] = useState(false);
  const [calendarModal, setCalendarModal] = useState(false);
  const [callbackModal, setCallbackModal] = useState(false);
  const [fullInstructionModal, setFullInstructionModal] = useState(false);
  const [siteConfirmedModal, setSiteConfirmedModal] = useState(false);

  const [contactModal, setContactModal] = useState<{
    open: boolean;
    type: "driver" | "company";
  }>({
    open: false,
    type: "driver",
  });

  const StatusIcon = statusConfig[data.status].icon;

  return (
    <div className="rounded-lg border border-lime-300 bg-[#F8FBF0] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
      <button className="mb-10 rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white">
        Scan Bundle / QR Code
      </button>

      <div className="mb-12 flex flex-wrap items-start gap-5">
        <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-[#22C55E] to-[#16A34A] shadow-lg">
          <Truck className="h-10 w-10 text-white" />
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-[24px] font-bold leading-none">
              <span className="text-[#00A63E]">Next Delivery</span>
              <span className="text-[#101828]"> : {data.title}</span>
            </h2>

            <span
              className={`rounded-full flex items-center gap-2 px-2 py-1.5 text-sm font-medium ${statusConfig[data.status].bg} ${statusConfig[data.status].text}`}
            >
              <StatusIcon className="h-4 w-4" />
              {statusConfig[data.status].label}
            </span>
          </div>

          <p className="mt-4 text-base text-[#4A5565]">
            {data.description}
          </p>

          <p className="text-base text-[#4A5565]">
            Delivery ID: {data.deliveryId}
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Delivery Info */}
        <div>
          <h3 className="mb-6 text-[18px] font-bold text-[#101828]">
            Delivery Information
          </h3>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#DCE8FF]">
                <CalendarDays className="h-7 w-7 text-[#2563EB]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Delivery Date</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.deliveryInfo.date}
                </p>

                <p className="mt-1 text-sm font-semibold text-[#101828]">
                  🚚 {data.deliveryInfo.trackingStatus}
                  {" ("}📍 {data.deliveryInfo.eta}
                  {")"}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#EAD9FF]">
                <Clock3 className="h-7 w-7 text-[#9333EA]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Time Window</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.deliveryInfo.timeWindow}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#DDF5E5]">
                <Truck className="h-7 w-7 text-[#00A63E]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Delivery Company</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.deliveryInfo.company}
                </p>

                <p className="text-xs text-[#4A5565]">
                  Driver: {data.deliveryInfo.driver} •{" "}
                  {data.deliveryInfo.driverPhone}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#FFEAD5]">
                <Package className="h-7 w-7 text-[#F97316]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Estimated Weight</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.deliveryInfo.estimatedWeight}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#DDF5E5]">
                <Truck className="h-7 w-7 text-[#00A63E]" />
              </div>

              <div>
                <p className="text-base font-semibold text-[#101828]">
                  Required Equipment
                </p>

                {data.deliveryInfo.equipment.map((item) => (
                  <p key={item} className="text-xs text-[#4A5565]">
                    ✔ {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Site Contact */}
        <div>
          <h3 className="mb-6 text-[18px] font-bold text-[#101828]">
            Site Contact & Instructions
          </h3>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#DCE8FF]">
                <User className="h-7 w-7 text-[#2563EB]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Site Contact</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.siteContact.name}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#DDF5E5]">
                <Phone className="h-7 w-7 text-[#00A63E]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Contact Phone</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.siteContact.phone}
                </p>
              </div>
            </div>

            <div className="rounded-lg border-2 border-[#F6D76A] bg-[#FFF8E6] p-5">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-1 h-6 w-6 text-[#D97706]" />

                <div>
                  <p className="text-xs font-semibold text-[#894B00]">
                    Site Instructions:
                  </p>

                  <p className="text-sm text-[#733E0A]">
                    {data.siteContact.instructions}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border-2 border-[#B7CCFF] bg-[#EEF4FF] p-5">
              <div className="flex items-start gap-3">
                <FileText className="mt-1 h-6 w-6 text-[#2563EB]" />

                <div>
                  <p className="text-xs font-semibold text-[#1D4ED8]">
                    Special Notes:
                  </p>

                  <p className="text-sm text-[#1E40AF]">
                    {data.siteContact.specialNotes}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logistics */}
        <div>
          <h3 className="mb-6 text-[18px] font-bold text-[#101828]">
            Delivery Company: {data.logistics.company}
          </h3>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#DCE8FF]">
                <User className="h-7 w-7 text-[#2563EB]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Driver</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.logistics.driver}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 min-w-12 items-center justify-center rounded-lg bg-[#DDF5E5]">
                <Phone className="h-7 w-7 text-[#00A63E]" />
              </div>

              <div>
                <p className="text-xs text-[#4A5565]">Contact Phone</p>
                <p className="text-base font-semibold text-[#101828]">
                  {data.logistics.phone}
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-[18px] font-bold text-[#101828]">
                Delivery Communication
              </h4>

              <div className="space-y-2 text-base font-semibold text-[#101828]">
                {data.logistics.communications.map((item) => (
                  <p key={item}>* {item}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="my-8 border-t border-slate-200" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          onClick={() =>
            setContactModal({
              open: true,
              type: "driver",
            })
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#22C55E] to-[#16A34A] py-4 text-sm px-2 font-semibold text-white"
        >
          <Phone size={20} />
          Contact Driver
        </button>

        <button
          onClick={() =>
            setContactModal({
              open: true,
              type: "company",
            })
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#22C55E] to-[#16A34A] py-4 text-sm px-2 font-semibold text-white"
        >
          <Phone size={20} />
          Delivery Company
        </button>

        <button
          onClick={() => setSiteConfirmedModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg border bg-white py-4 text-sm px-2 font-semibold text-[#101828]"
        >
          <Mail size={20} />
          Confirmation Email Sent
        </button>

        <button
          onClick={() => setCalendarModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg border bg-white py-4 text-sm px-2 font-semibold text-[#101828]"
        >
          <CalendarDays size={20} />
          Add to Calendar
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          onClick={() => setFullInstructionModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg border bg-white py-4 text-sm px-2 font-semibold text-[#9333EA]"
        >
          <Eye size={20} />
          View Full Delivery Instructions
        </button>

        <button
          onClick={() => setCallbackModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg border bg-white py-4 text-sm px-2 font-semibold text-[#3B5FB8]"
        >
          <MessageSquare size={20} />
          Request Call Back
        </button>

        <button
          onClick={() => setDocumentModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg border bg-white py-4 text-sm px-2 font-semibold text-[#F97316]"
        >
          <Download size={20} />
          Download Info (PDF)
        </button>
      </div>
      <ContactModal
        open={contactModal.open}
        type={contactModal.type}
        onClose={() =>
          setContactModal((prev) => ({
            ...prev,
            open: false,
          }))
        }
      />
      <DocumentModal
        open={documentModal}
        onClose={() => setDocumentModal(false)}
      />
      <CalendarModal
        open={calendarModal}
        onClose={() => setCalendarModal(false)}
      />
      <CallbackModal
        open={callbackModal}
        onClose={() => setCallbackModal(false)}
      />
      <SiteConfirmedModal
        open={siteConfirmedModal}
        onClose={() => setSiteConfirmedModal(false)}
      />
      <FullDeliveryInstructionModal
        open={fullInstructionModal}
        onClose={() => setFullInstructionModal(false)}
      />
    </div>
  );
}
