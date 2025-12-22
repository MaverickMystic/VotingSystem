import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchGroups, voteForGroup } from "../api/group_service"; // Adjust path

export const useGroups = () => {
  const queryClient = useQueryClient();

  // Fetch groups
  const groupsQuery = useQuery({
    queryKey: ["groups"],
    queryFn: fetchGroups,
    staleTime: 1000 ,
    refetchInterval:5000
  });

  // Vote mutation
  const voteMutation = useMutation({
    mutationFn: ({ gId, uId }: { gId: string; uId: string }) =>
      voteForGroup(gId, uId),
    onSuccess: () => {
      // Invalidate and refetch groups to update vote counts
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });

  return {
    groups: groupsQuery.data ?? [],
    isLoading: groupsQuery.isLoading,
    isError: groupsQuery.isError,
    castVote: (gId: string, uId: string) =>
      voteMutation.mutateAsync({ gId, uId }),
    isVoting: voteMutation.isPending,
  };
};
