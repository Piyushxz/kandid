"use client";

import { AppLayout } from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { LeadsTable } from "@/components/LeadsTable";
import { LeadDetailSheet } from "@/components/LeadDetailSheet";
import { useUIStore } from "@/lib/stores/ui-store";
import { Plus, Download } from "lucide-react";

export default function LeadsPage() {
  const { selectedLead, isLeadSheetOpen, openLeadSheet, closeLeadSheet } = useUIStore();

  const handleLeadClick = (lead: any) => {
    openLeadSheet(lead);
  };

  const handleCloseDetailSheet = (open: boolean) => {
    if (!open) {
      closeLeadSheet();
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-10 ">


          {/* Leads Table */}
          <LeadsTable onLeadClick={handleLeadClick} />

          {/* Lead Detail Side Sheet */}
          <LeadDetailSheet
            lead={selectedLead}
            isOpen={isLeadSheetOpen}
            onClose={handleCloseDetailSheet}
          />
        </div>
      </div>
    </AppLayout>
  );
}
