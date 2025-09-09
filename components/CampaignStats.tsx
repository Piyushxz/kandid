"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Target, 
  DollarSign,
  Activity,
  CheckCircle,
  Clock,
  Pause,
  Play
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CampaignStatsProps {
  className?: string;
}

const mockStats = {
  totalCampaigns: 12,
  activeCampaigns: 8,
  pausedCampaigns: 3,
  completedCampaigns: 1,
  totalLeads: 1467,
  successfulLeads: 217,
  totalBudget: 52000,
  totalSpent: 29880,
  averageResponseRate: 14.8,
  topPerformingCampaign: "Brand Awareness",
  recentActivity: [
    { type: "campaign_created", message: "New campaign 'Social Media Push' created", time: "2 hours ago" },
    { type: "campaign_paused", message: "Campaign 'Holiday Special' was paused", time: "1 day ago" },
    { type: "campaign_completed", message: "Campaign 'Email Newsletter' completed", time: "3 days ago" },
    { type: "lead_converted", message: "5 new leads converted in 'Product Launch'", time: "5 days ago" }
  ]
};

export function CampaignStats({ className }: CampaignStatsProps) {
  const stats = mockStats;
  
  const responseRateChange = 2.3; // Mock change percentage
  const isResponseRateUp = responseRateChange > 0;

  return (
    <div className={cn("space-y-6", className)}>
      {/* Main Stats Cards */}
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCampaigns}</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Play className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.activeCampaigns}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.activeCampaigns / stats.totalCampaigns) * 100)}% of total
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLeads.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {stats.successfulLeads.toLocaleString()} converted
            </p>
          </CardContent>
        </Card>

      </div>

    </div>
  );
}
