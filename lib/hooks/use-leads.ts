import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string;
  position: string | null;
  source: string | null;
  status: "Pending" | "Contacted" | "Responded" | "Converted";
  lastContactDate: string | null;
  campaignId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

interface LeadInteraction {
  id: string;
  leadId: string;
  type: "email" | "call" | "meeting" | "note";
  description: string;
  outcome: string | null;
  date: string;
  userId: string;
  createdAt: string;
}

interface CreateLeadData {
  name: string;
  email: string;
  phone?: string;
  company: string;
  position?: string;
  source?: string;
  campaignId: string;
  userId: string;
}

interface UpdateLeadData {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  position?: string;
  source?: string;
  status?: "Pending" | "Contacted" | "Responded" | "Converted";
  lastContactDate?: string;
}

interface CreateInteractionData {
  type: "email" | "call" | "meeting" | "note";
  description: string;
  outcome?: string;
  userId: string;
}

export function useLeads(userId: string, options?: {
  campaignId?: string;
  status?: string;
  search?: string;
  limit?: number;
  offset?: number;
}) {
  return useQuery({
    queryKey: ['leads', userId, options],
    queryFn: async (): Promise<Lead[]> => {
      const params: any = { userId };
      
      if (options?.campaignId) params.campaignId = options.campaignId;
      if (options?.status && options.status !== 'all') params.status = options.status;
      if (options?.search) params.search = options.search;
      if (options?.limit) params.limit = options.limit;
      if (options?.offset) params.offset = options.offset;
      
      const response = await axios.get('/api/leads', { params });
      return response.data;
    },
    enabled: !!userId,
  });
}

export function useLead(id: string) {
  return useQuery({
    queryKey: ['lead', id],
    queryFn: async (): Promise<Lead> => {
      const response = await axios.get(`/api/leads/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useLeadInteractions(leadId: string) {
  return useQuery({
    queryKey: ['lead-interactions', leadId],
    queryFn: async (): Promise<LeadInteraction[]> => {
      const response = await axios.get(`/api/leads/${leadId}/interactions`);
      return response.data;
    },
    enabled: !!leadId,
  });
}

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateLeadData): Promise<Lead> => {
      const response = await axios.post('/api/leads', data);
      return response.data;
    },
    onSuccess: (newLead) => {
      queryClient.invalidateQueries({ queryKey: ['leads', newLead.userId] });
    },
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateLeadData }): Promise<Lead> => {
      const response = await axios.put(`/api/leads/${id}`, data);
      return response.data;
    },
    onSuccess: (updatedLead) => {
      queryClient.invalidateQueries({ queryKey: ['leads', updatedLead.userId] });
      queryClient.invalidateQueries({ queryKey: ['lead', updatedLead.id] });
    },
  });
}

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/leads/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      queryClient.removeQueries({ queryKey: ['lead', id] });
    },
  });
}

export function useCreateInteraction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ leadId, data }: { leadId: string; data: CreateInteractionData }): Promise<LeadInteraction> => {
      const response = await axios.post(`/api/leads/${leadId}/interactions`, data);
      return response.data;
    },
    onSuccess: (newInteraction) => {
      queryClient.invalidateQueries({ queryKey: ['lead-interactions', newInteraction.leadId] });
    },
  });
}
