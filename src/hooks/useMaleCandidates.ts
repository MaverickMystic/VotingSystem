import { useQuery } from "@tanstack/react-query";
import { getMaleCandidates } from "../api/candidate_service";

export const useMaleCandidates = () => {
  return useQuery({
    queryKey: ["malecandidates"],
    queryFn: getMaleCandidates,
  });
};
