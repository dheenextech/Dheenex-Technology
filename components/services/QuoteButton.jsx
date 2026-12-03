"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import EnquiryModal from "@/components/EnquiryModal";

/** "Get a Quote" button: opens the enquiry form as a business enquiry for this service. */
export default function QuoteButton({ service, label = "Get a Free Quote", className = "" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
        <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </button>
      <EnquiryModal isOpen={open} onClose={() => setOpen(false)} defaultType="Client" defaultService={service} />
    </>
  );
}
