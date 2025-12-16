import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCandidate } from "../api/candidate_service";
import type { CandidateData } from "../schema/CandidateSchema";

export const useAddCandidate = () => {

  const queryClient = useQueryClient();
   return useMutation( 
  {
    mutationFn: (data: CandidateData) => addCandidate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["candidates"] });
    },
     onError: (error) => {
      console.error("Mutation Error:", error);
    }
  }
    );

}