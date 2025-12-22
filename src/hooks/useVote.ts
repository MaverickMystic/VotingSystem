import { useMutation, useQueryClient } from "@tanstack/react-query";
import { castStudentVote } from "../api/voting_service";


export const useVoteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: castStudentVote,
    onSuccess: (_, variables) => {

      const storageKey = `voted_${variables.gender}_${variables.studentId}`;
      localStorage.setItem(storageKey, "true");
      queryClient.invalidateQueries({ queryKey: ["profiles"] });
    },
  });
};