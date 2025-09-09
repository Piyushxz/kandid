"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Filter, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLeads } from "@/lib/hooks/use-leads";
import { useSession } from "@/lib/auth-client";

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  campaignId: string;
  status: "Pending" | "Contacted" | "Responded" | "Converted";
  lastContactDate: string | null;
  phone?: string | null;
  position?: string | null;
  source?: string | null;
}

interface LeadsTableProps {
  onLeadClick: (lead: Lead) => void;
}


const statusColors = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Contacted: "bg-blue-100 text-blue-800 border-blue-200",
  Responded: "bg-green-100 text-green-800 border-green-200",
  Converted: "bg-purple-100 text-purple-800 border-purple-200",
};

const SkeletonRow = () => (
  <div className="flex items-center space-x-4 p-4 border-b">
    <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4" />
      <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3" />
    </div>
    <div className="w-32 h-4 bg-gray-200 rounded animate-pulse" />
    <div className="w-24 h-4 bg-gray-200 rounded animate-pulse" />
    <div className="w-20 h-6 bg-gray-200 rounded animate-pulse" />
    <div className="w-16 h-4 bg-gray-200 rounded animate-pulse" />
  </div>
);

export function LeadsTable({ onLeadClick }: LeadsTableProps) {
  const { data: session } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [offset, setOffset] = useState(0);
  const limit = 20;

  const { data: leads = [], isLoading, error } = useLeads(session?.user?.id || "", {
    status: statusFilter,
    search: searchTerm,
    limit,
    offset,
  });
  
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastLeadElementRef = useRef<HTMLTableRowElement>(null);

  const filteredLeads = leads;

  if (isLoading) {
    return (
      <Card className="w-full max-w-6xl mx-auto rounded-lg">
        <CardContent className="p-8">
          <div className="text-center">Loading leads...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full max-w-6xl mx-auto rounded-lg">
        <CardContent className="p-8">
          <div className="text-center text-red-600">Error loading leads: {error.message}</div>
        </CardContent>
      </Card>
    );
  }


  return (
    <Card className="w-full max-w-8xl mx-auto rounded-lg">
      <CardHeader>
        <div className="flex items-center space-x-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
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
                <option value="Pending">Pending</option>
                <option value="Contacted">Contacted</option>
                <option value="Responded">Responded</option>
                <option value="Converted">Converted</option>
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
                <th className="text-left p-4 font-medium">Lead</th>
                <th className="text-left p-4 font-medium">Company</th>
                <th className="text-left p-4 font-medium">Campaign</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Last Contact</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead, index) => (
                <tr
                  key={lead.id}
                  ref={index === filteredLeads.length - 1 ? lastLeadElementRef : null}
                  className="border-b hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => onLeadClick(lead)}
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{lead.name}</div>
                        <div className="text-sm text-muted-foreground">{lead.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{lead.company}</div>
                    {lead.position && (
                      <div className="text-sm text-muted-foreground">{lead.position}</div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{lead.campaignId}</div>
                    {lead.source && (
                      <div className="text-sm text-muted-foreground">{lead.source}</div>
                    )}
                  </td>
                  <td className="p-4">
                    <Badge className={cn("border", statusColors[lead.status])}>
                      {lead.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      {lead.lastContactDate ? new Date(lead.lastContactDate).toLocaleDateString() : 'Never'}
                    </div>
                  </td>
                  <td className="p-4">
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {isLoading && (
            <div className="space-y-0">
              {Array.from({ length: 5 }).map((_, i) => (
                <SkeletonRow key={i} />
              ))}
            </div>
          )}
          
          {filteredLeads.length === 0 && !isLoading && (
            <div className="text-center py-12 text-muted-foreground">
              No leads found matching your criteria
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
