import { useQuery } from "@tanstack/react-query";
import { useSettings } from "./useSettings";
import { supabase } from "../supabaseClient";

export const useTabulation = () => {
  const { settings } = useSettings();

  return useQuery({
    queryKey: ["final-tabulation"],
    queryFn: async () => {
      const [studentRes, teacherRes] = await Promise.all([
        supabase.from("student_results_summary").select("*"),
        supabase.from("teacher_results_summary").select("*")
      ]);

      const sWeight = Number(settings?.student_weight || 30) / 100;
      const tWeight = Number(settings?.teacher_weight || 70) / 100;

      return studentRes.data?.map(s => {
        const t = teacherRes.data?.find(res => res.candidate_id === s.candidate_id);
        const sScore = s.student_score_percentage || 0;
        const tScore = t?.final_weighted_score || 0;

        return {
          ...s,
          teacher_score: tScore,
          combined_total: (sScore * sWeight) + (tScore * tWeight),
          gender: s.gender.toLowerCase().trim()
        };
      });
    },
    refetchInterval: 5000, 
  });
};