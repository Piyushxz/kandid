import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

interface Campaign {
  id: string;
  name: string;
  description: string | null;
  status: "Draft" | "Active" | "Paused" | "Completed";
  budget: number;
  spent: number;
  totalLeads: number;
  successfulLeads: number;
  responseRate: number;
  createdDate: string;
  updatedAt: string;
  userId: string;
}

interface CreateCampaignData {
  name: string;
  description?: string;
  budget?: number;
  userId: string;
}

interface UpdateCampaignData {
  name?: string;
  description?: string;
  status?: "Draft" | "Active" | "Paused" | "Completed";
  budget?: number;
  spent?: number;
}

export function useCampaigns(userId: string, status?: string) {
  return useQuery({
    queryKey: ['campaigns', userId, status],
    queryFn: async (): Promise<Campaign[]> => {
      const params: any = { userId };
      if (status && status !== 'all') {
        params.status = status;
      }
      
      const response = await axios.get('/api/campaigns', { params });
      return response.data;
    },
    enabled: !!userId,
  });
}

export function useCampaign(id: string) {
  return useQuery({
    queryKey: ['campaign', id],
    queryFn: async (): Promise<Campaign> => {
      const response = await axios.get(`/api/campaigns/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCampaignData): Promise<Campaign> => {
      const response = await axios.post('/api/campaigns', data);
      return response.data;
    },
    onSuccess: (newCampaign) => {
      queryClient.invalidateQueries({ queryKey: ['campaigns', newCampaign.userId] });
    },
  });
}

export function useUpdateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateCampaignData }): Promise<Campaign> => {
      const response = await axios.put(`/api/campaigns/${id}`, data);
      return response.data;
    },
    onSuccess: (updatedCampaign) => {
      queryClient.invalidateQueries({ queryKey: ['campaigns', updatedCampaign.userId] });
      queryClient.invalidateQueries({ queryKey: ['campaign', updatedCampaign.id] });
    },
  });
}

export function useDeleteCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await axios.delete(`/api/campaigns/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] });
      queryClient.removeQueries({ queryKey: ['campaign', id] });
    },
  });
}
