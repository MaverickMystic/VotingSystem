import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsService, type UpdateVotingSettings, type VotingSettings,  } from '../api/settings';

export const useSettings = () => {
  const queryClient = useQueryClient();

  const { data: settings, isLoading, error,refetch } = useQuery<VotingSettings, Error>({
    queryKey: ['settings'],
    queryFn: settingsService.getSettings,
  });

  const updateWeightMutation =useMutation({
    mutationFn:settingsService.updateTotalweight,
    onSuccess:(data)=>{
      queryClient.setQueryData(['settings'],data);
    }
   
  })
  const updateMutation = useMutation<VotingSettings, Error, UpdateVotingSettings>({
    mutationFn: settingsService.updateSettings,
    onSuccess: (data) => {
      queryClient.setQueryData(['settings'], data);
    },
  });

  return {
    settings,
    isLoading,
    error,
    refetch,
    startVoting: () => 
      updateMutation.mutate({ is_active: true, has_ended: false, voting_locked: false }),
    stopVoting: () => 
      updateMutation.mutate({ is_active: false, has_ended: true }),
    toggleLock: (currentStatus: boolean) => 
      updateMutation.mutate({ voting_locked: !currentStatus }),
    isUpdating: updateMutation.isPending,
    updateWeights: (tWeight: number) => updateWeightMutation.mutate(tWeight),
  };
};