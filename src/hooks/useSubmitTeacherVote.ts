import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../supabaseClient";


export const useSubmitTeacherVotes = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (votes: any[]) => {
      const { data, error } = await supabase
        .from("teacher_votes")
        .insert(votes);

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teacher_votes_status"] });
    }
  });
};