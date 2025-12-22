import { useQuery } from "@tanstack/react-query";
import { getCandidateBaseOnGender } from "../api/candidate_service";


export const useCandidateWithGender = (gender: string) => {
  return useQuery({
    queryKey: ["candidates", gender],
    queryFn: () => getCandidateBaseOnGender(gender), 
    enabled: !!gender, 
  });
};
