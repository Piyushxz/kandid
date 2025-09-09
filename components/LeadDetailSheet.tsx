"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { 
  Mail, 
  Phone, 
  Building, 
  Calendar, 
  MessageSquare, 
  CheckCircle, 
  Clock,
  User,
  MapPin,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/stores/ui-store";

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  campaignName: string;
  status: "Pending" | "Contacted" | "Responded" | "Converted";
  lastContactDate: string;
  phone?: string;
  position?: string;
  source?: string;
}

interface LeadDetailSheetProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: (open: boolean) => void;
}

interface Interaction {
  id: string;
  type: "email" | "call" | "meeting" | "note";
  date: string;
  description: string;
  outcome?: string;
}

const mockInteractions: Interaction[] = [
  {
    id: "1",
    type: "email",
    date: "2024-01-15T10:30:00Z",
    description: "Initial outreach email sent",
    outcome: "No response"
  },
  {
    id: "2",
    type: "call",
    date: "2024-01-12T14:15:00Z",
    description: "Follow-up call made",
    outcome: "Left voicemail"
  },
  {
    id: "3",
    type: "meeting",
    date: "2024-01-10T09:00:00Z",
    description: "Discovery call scheduled",
    outcome: "Meeting completed"
  }
];

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Contacted: "bg-blue-100 text-blue-800 border-blue-200",
  Responded: "bg-green-100 text-green-800 border-green-200",
  Converted: "bg-purple-100 text-purple-800 border-purple-200",
};

const interactionIcons = {
  email: Mail,
  call: Phone,
  meeting: Calendar,
  note: MessageSquare,
};

export function LeadDetailSheet({ lead, isOpen, onClose }: LeadDetailSheetProps) {
  const { closeLeadSheet } = useUIStore();
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [newNote, setNewNote] = useState("");
  const [isAddingNote, setIsAddingNote] = useState(false);

  useEffect(() => {
    if (lead) {
      setInteractions(mockInteractions);
    }
  }, [lead]);

  const handleAddNote = () => {
    if (newNote.trim()) {
      const note: Interaction = {
        id: Date.now().toString(),
        type: "note",
        date: new Date().toISOString(),
        description: newNote.trim(),
      };
      setInteractions(prev => [note, ...prev]);
      setNewNote("");
      setIsAddingNote(false);
    }
  };

  const updateLeadStatus = (newStatus: Lead["status"]) => {
    // In a real app, this would update the lead status via API
    console.log(`Updating lead status to: ${newStatus}`);
  };

  return (
    <Sheet open={isOpen } onOpenChange={closeLeadSheet}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        {lead && (
          <>
            <SheetHeader>
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary text-lg">
                    {lead.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <SheetTitle className="text-xl">{lead.name}</SheetTitle>
                  <p className="text-muted-foreground">{lead.position || "Position not specified"}</p>
                </div>
              </div>
            </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-sm font-medium">Email</Label>
                  <p className="text-sm text-muted-foreground">{lead.email}</p>
                </div>
              </div>
              {lead.phone && (
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <Label className="text-sm font-medium">Phone</Label>
                    <p className="text-sm text-muted-foreground">{lead.phone}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center space-x-3">
                <Building className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-sm font-medium">Company</Label>
                  <p className="text-sm text-muted-foreground">{lead.company}</p>
                </div>
              </div>
              {lead.source && (
                <div className="flex items-center space-x-3">
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <Label className="text-sm font-medium">Source</Label>
                    <p className="text-sm text-muted-foreground">{lead.source}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Campaign Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Campaign Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Campaign</Label>
                  <p className="text-sm text-muted-foreground">{lead.campaignName}</p>
                </div>
                <Badge className={cn("border", statusColors[lead.status])}>
                  {lead.status}
                </Badge>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label className="text-sm font-medium">Last Contact</Label>
                  <p className="text-sm text-muted-foreground">
                    {new Date(lead.lastContactDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={lead.status === "Contacted" ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateLeadStatus("Contacted")}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Contact
                </Button>
                <Button
                  variant={lead.status === "Responded" ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateLeadStatus("Responded")}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Update Status
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Interaction History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Interaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {interactions.map((interaction) => {
                  const Icon = interactionIcons[interaction.type];
                  return (
                    <div key={interaction.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium capitalize">{interaction.type}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(interaction.date).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {interaction.description}
                        </p>
                        {interaction.outcome && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Outcome: {interaction.outcome}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
                
                {/* Add Note Section */}
                {isAddingNote ? (
                  <div className="space-y-3 p-3 border rounded-lg">
                    <Label htmlFor="new-note">Add Note</Label>
                    <Input
                      id="new-note"
                      placeholder="Enter your note..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddNote();
                        } else if (e.key === "Escape") {
                          setIsAddingNote(false);
                          setNewNote("");
                        }
                      }}
                      autoFocus
                    />
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={handleAddNote}>
                        Add Note
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setIsAddingNote(false);
                          setNewNote("");
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddingNote(true)}
                    className="w-full"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Add Note
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
