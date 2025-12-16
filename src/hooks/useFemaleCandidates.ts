import { useQuery } from "@tanstack/react-query";
import { getFemaleCandidates } from "../api/candidate_service";

export const useFemaleCandidates = () => {
  return useQuery({
    queryKey: ["femalecandidates"],
    queryFn: getFemaleCandidates,
  });
};
