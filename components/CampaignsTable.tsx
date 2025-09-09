"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp,
  X,
  Edit,
  Play,
  Pause,
  Trash2,
  Eye,
  ArrowUpDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCampaigns, useUpdateCampaign, useDeleteCampaign } from "@/lib/hooks/use-campaigns";
import { useSession } from "@/lib/auth-client";

interface Campaign {
  id: string;
  name: string;
  status: "Draft" | "Active" | "Paused" | "Completed";
  totalLeads: number;
  successfulLeads: number;
  responseRate: number;
  createdDate: string;
  budget: number;
  spent: number;
  description: string;
}


const statusColors = {
  Draft: "bg-gray-100 text-gray-800 border-gray-200",
  Active: "bg-green-100 text-green-800 border-green-200",
  Paused: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Completed: "bg-blue-100 text-blue-800 border-blue-200",
};

type SortField = "name" | "status" | "totalLeads" | "successfulLeads" | "responseRate" | "createdDate";
type SortDirection = "asc" | "desc";

export function CampaignsTable() {
  const { data: session } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState<SortField>("createdDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const { data: campaigns = [], isLoading, error } = useCampaigns(session?.user?.id || "", statusFilter);
  const updateCampaign = useUpdateCampaign();
  const deleteCampaign = useDeleteCampaign();

  const filteredAndSortedCampaigns = useMemo(() => {
    let filtered = campaigns.filter(campaign => {
      const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (campaign.description && campaign.description.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = statusFilter === "all" || campaign.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      if (sortField === "createdDate") {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (sortDirection === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [campaigns, searchTerm, statusFilter, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-4 w-4 text-muted-foreground" />;
    }
    return sortDirection === "asc" ? 
      <ChevronUp className="h-4 w-4" /> : 
      <ChevronDown className="h-4 w-4" />;
  };

  const uniqueStatuses = Array.from(new Set(campaigns.map(campaign => campaign.status)));

  const handleCampaignAction = async (action: string, campaignId: string) => {
    try {
      switch (action) {
        case "pause":
          await updateCampaign.mutateAsync({ id: campaignId, data: { status: "Paused" } });
          break;
        case "resume":
          await updateCampaign.mutateAsync({ id: campaignId, data: { status: "Active" } });
          break;
        case "delete":
          if (confirm("Are you sure you want to delete this campaign?")) {
            await deleteCampaign.mutateAsync(campaignId);
          }
          break;
        default:
          console.log(`${action} campaign ${campaignId}`);
      }
    } catch (error) {
      console.error(`Error ${action} campaign:`, error);
    }
  };

  if (isLoading) {
    return (
      <Card className="w-full max-w-8xl mx-auto rounded-lg">
        <CardContent className="p-8">
          <div className="text-center">Loading campaigns...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full max-w-8xl mx-auto rounded-lg">
        <CardContent className="p-8">
          <div className="text-center text-red-600">Error loading campaigns: {error.message}</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-8xl mx-auto rounded-lg">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Campaigns</CardTitle>
        <div className="flex items-center space-x-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2"
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
            <ChevronDown className={cn("h-4 w-4 transition-transform", showFilters && "rotate-180")} />
          </Button>
        </div>
        
        {showFilters && (
          <div className="flex items-center space-x-4 mt-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium">Status:</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1 border rounded-md text-sm"
              >
                <option value="all">All</option>
                {uniqueStatuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStatusFilter("all");
                setSearchTerm("");
              }}
              className="text-muted-foreground"
            >
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          </div>
        )}
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th 
                  className="text-left p-4 font-medium cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={() => handleSort("name")}
                >
                  <div className="flex items-center space-x-2">
                    <span>Campaign Name</span>
                    {getSortIcon("name")}
                  </div>
                </th>
                <th 
                  className="text-left p-4 font-medium cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={() => handleSort("status")}
                >
                  <div className="flex items-center space-x-2">
                    <span>Status</span>
                    {getSortIcon("status")}
                  </div>
                </th>
                <th 
                  className="text-left p-4 font-medium cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={() => handleSort("totalLeads")}
                >
                  <div className="flex items-center space-x-2">
                    <span>Total Leads</span>
                    {getSortIcon("totalLeads")}
                  </div>
                </th>
                <th 
                  className="text-left p-4 font-medium cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={() => handleSort("successfulLeads")}
                >
                  <div className="flex items-center space-x-2">
                    <span>Successful Leads</span>
                    {getSortIcon("successfulLeads")}
                  </div>
                </th>
                <th 
                  className="text-left p-4 font-medium cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={() => handleSort("responseRate")}
                >
                  <div className="flex items-center space-x-2">
                    <span>Response Rate</span>
                    {getSortIcon("responseRate")}
                  </div>
                </th>
                <th className="text-left p-4 font-medium">Progress</th>
                <th 
                  className="text-left p-4 font-medium cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={() => handleSort("createdDate")}
                >
                  <div className="flex items-center space-x-2">
                    <span>Created Date</span>
                    {getSortIcon("createdDate")}
                  </div>
                </th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedCampaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b hover:bg-muted/50 transition-colors">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{campaign.name}</div>
                      <div className="text-sm text-muted-foreground">{campaign.description}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge className={cn("border hover:bg-transparent hover:text-current", statusColors[campaign.status])}>
                      {campaign.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{campaign.totalLeads.toLocaleString()}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{campaign.successfulLeads.toLocaleString()}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{campaign.responseRate.toFixed(1)}%</div>
                  </td>
                  <td className="p-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((campaign.spent / campaign.budget) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      ${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      {new Date(campaign.createdDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCampaignAction("view", campaign.id)}
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCampaignAction("edit", campaign.id)}
                        title="Edit Campaign"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {campaign.status === "Active" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCampaignAction("pause", campaign.id)}
                          title="Pause Campaign"
                        >
                          <Pause className="h-4 w-4" />
                        </Button>
                      ) : campaign.status === "Paused" || campaign.status === "Draft" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCampaignAction("resume", campaign.id)}
                          title="Resume Campaign"
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      ) : null}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCampaignAction("delete", campaign.id)}
                        title="Delete Campaign"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredAndSortedCampaigns.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No campaigns found matching your criteria
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
