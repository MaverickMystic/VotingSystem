import { useQuery } from "@tanstack/react-query"
import { getCandidatesbyGroup } from "../api/candidate_service";

export const useGetCandidateByGroup= ()=>{
    return useQuery({
        queryKey:["candidate with group number"],
        queryFn:getCandidatesbyGroup
    });
}