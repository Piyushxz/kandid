"use client";

import { AppLayout } from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { CampaignStats } from "@/components/CampaignStats";
import { CampaignsTable } from "@/components/CampaignsTable";
import { Plus } from "lucide-react";

export default function CampaignsPage() {
  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-10">


          {/* Campaign Statistics */}
          <CampaignStats className="mb-8" />

          {/* Campaigns Table */}
          <CampaignsTable />
        </div>
      </div>
    </AppLayout>
  );
}
